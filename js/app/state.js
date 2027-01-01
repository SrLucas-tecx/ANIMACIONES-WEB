/* =========================================================
   MotionVault — app/state.js
   Estado, persistencia, filtros y referencias DOM
   ========================================================= */

const STORAGE_CUSTOM = "mv_custom_animations_v1";
const STORAGE_FAVS = "mv_favorite_ids_v1";
const STORAGE_THEME = "mv_preview_theme_v1";

const DEFAULT_THEME = {
  background: "#0b0b0d",
};

const state = {
  custom: loadJson(STORAGE_CUSTOM, []),
  favs: new Set(loadJson(STORAGE_FAVS, ["organic-shimmer", "pro-gradient-text", "stepper-progress"])),
  activeId: "organic-shimmer",
  filter: "all",
  section: "all",
  category: "all",
  webType: "all",
  search: "",
  codeLang: "css",
  view: "studio",
  editingId: null,
  theme: { ...loadJson(STORAGE_THEME, DEFAULT_THEME) },
  codeEdits: new Map(),
  codeDrafts: new Map(),
  codeEditing: false,
};

const UI_CATEGORIES = new Set([
  "Botones",
  "Inputs",
  "Navegación",
  "Layout",
  "Feedback",
  "Formularios",
  "Modales",
  "Tablas",
  "Componentes",
]);

function getItemSection(item) {
  if (item.section === "ui" || item.section === "anim") return item.section;
  if (item.kind === "ui" || item.kind === "anim") return item.kind;
  return item.category?.startsWith("UI ·") || UI_CATEGORIES.has(item.category) ? "ui" : "anim";
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    showToast("No se pudo guardar en localStorage (espacio lleno o bloqueado).");
  }
}

function getAllAnimations() {
  return [
    ...state.custom.map((c) => ({ ...c, isCustom: true })),
    ...BUILTIN_ANIMATIONS,
    ...UIVERSE_COMPONENTS,
  ];
}

function belongsToSection(anim, section = state.section) {
  if (section === "all") return true;
  if (section === "galaxy") return Boolean(anim.isUiverse);
  if (section === "ui" && anim.isUiverse) return false;
  return getItemSection(anim) === section;
}

function getFilteredAnimations() {
  const q = state.search.trim().toLowerCase();
  const filtered = getAllAnimations().filter((a) => {
    if (!itemMatchesWebType(a, state.webType)) return false;
    if (!belongsToSection(a)) return false;
    if (state.filter === "pro" && !a.pro) return false;
    if (state.filter === "css" && !a.tech.toLowerCase().includes("css")) return false;
    if (state.filter === "react" && !a.tech.toLowerCase().includes("react")) return false;
    if (state.filter === "fav" && !state.favs.has(a.id)) return false;
    if (state.filter === "custom" && !a.isCustom) return false;
    if (state.category !== "all" && a.category !== state.category) return false;
    if (q) {
      const hay = `${a.title} ${a.category} ${a.description || ""} ${a.howTo || ""} ${a.tech} ${a.creator || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.webType === "all") return filtered;

  const recommendedIds = new Set(getWebTypeById(state.webType)?.recommendedIds || []);
  return filtered.sort(
    (a, b) => Number(recommendedIds.has(b.id)) - Number(recommendedIds.has(a.id))
  );
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function safeCssColorValue(value) {
  const color = value.trim();
  if (/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(color)) return color;
  if (!/^(?:rgba?|hsla?)\([\d\s.,%+\/-]*(?:deg|rad|turn|grad)?[\d\s.,%+\/-]*\)$/i.test(color)) return "";
  return typeof CSS !== "undefined" && CSS.supports("color", color) ? color : "";
}

function cssColorToPickerHex(value) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return "#000000";
  context.fillStyle = "#000000";
  context.fillStyle = value;
  const rgb = context.fillStyle.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (rgb) {
    return `#${rgb.slice(1, 4).map((channel) => Number(channel).toString(16).padStart(2, "0")).join("")}`;
  }
  const hex = context.fillStyle.match(/^#([\da-f]{6})/i);
  return hex ? `#${hex[1]}` : "#000000";
}

/* Highlight ligero de una sola pasada (sin corrupción de spans) */
function highlightCode(code, lang) {
  const src = String(code || "// Sin código disponible para esta pestaña.");
  const esc = escapeHtml;

  if (lang === "html") {
    const re = /(<!--[\s\S]*?-->)|(<\/?[a-zA-Z0-9-]+)|([a-zA-Z-:]+)(?==)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += `<span class="tk-cmt">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="tk-tag">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="tk-attr">${esc(m[3])}</span>`;
      else if (m[4]) out += `<span class="tk-str">${esc(m[4])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  if (lang === "css") {
    const re = /(\/\*[\s\S]*?\*\/)|(#[0-9a-fA-F]{3,8}\b|(?:rgba?|hsla?)\(\s*[^)]*\))|("(?:\\.|[^"])*"|'(?:\\.|[^'])*')|(@[a-zA-Z-]+)|(--[a-zA-Z0-9_-]+)|([a-zA-Z-]+)(?=\s*:)|([.#]?[a-zA-Z][a-zA-Z0-9_-]*)(?=\s*\{)|\b(\d+(?:\.\d+)?(?:px|rem|em|%|s|ms|deg|fr|ch|vh|vw|vh|dvh)?|0)\b/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += `<span class="tk-cmt">${esc(m[1])}</span>`;
      else if (m[2]) {
        const color = m[2];
        const swatchColor = safeCssColorValue(color);
        const swatchClass = swatchColor ? "" : " tk-color-no-swatch";
        const swatchStyle = swatchColor ? ` style="--code-color-swatch:${esc(swatchColor)}"` : "";
        const picker = swatchColor && state.codeEditing
          ? `<input class="tk-color-picker" type="color" value="${cssColorToPickerHex(swatchColor)}" data-code-start="${m.index}" data-code-color="${esc(color)}" aria-label="Cambiar color ${esc(color)}" title="Cambiar color" />`
          : "";
        out += `<span class="tk-color${swatchClass}"${swatchStyle}><span class="tk-color-dot" aria-hidden="true"></span>${picker}${esc(color)}</span>`;
      }
      else if (m[3]) out += `<span class="tk-str">${esc(m[3])}</span>`;
      else if (m[4]) out += `<span class="tk-kw">${esc(m[4])}</span>`;
      else if (m[5]) out += `<span class="tk-var">${esc(m[5])}</span>`;
      else if (m[6]) out += `<span class="tk-prop">${esc(m[6])}</span>`;
      else if (m[7]) out += `<span class="tk-selector">${esc(m[7])}</span>`;
      else if (m[8]) out += `<span class="tk-num">${esc(m[8])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  // React / JS
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`)|\b(import|export|from|const|let|var|function|return|if|else|true|false|null|default|new|async|await|try|catch|finally|throw)\b|\b([A-Z][a-zA-Z0-9]*)\b|\b(\d+(?:\.\d+)?)\b/g;
  let out = "";
  let last = 0;
  let m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    if (m[1]) out += `<span class="tk-cmt">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="tk-str">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="tk-kw">${esc(m[3])}</span>`;
    else if (m[4]) out += `<span class="tk-fn">${esc(m[4])}</span>`;
    else if (m[5]) out += `<span class="tk-num">${esc(m[5])}</span>`;
    last = re.lastIndex;
  }
  return out + esc(src.slice(last));
}

function formatCssCode(code) {
  const source = String(code || "");
  const lines = [];
  let line = "";
  let indent = 0;
  let parentheses = 0;
  let quote = "";

  const flush = (suffix = "") => {
    const text = line.trim();
    if (text) lines.push(`${"  ".repeat(indent)}${text}${suffix}`);
    line = "";
  };

  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    const next = source[i + 1];

    if (quote) {
      line += char;
      if (char === "\\" && i + 1 < source.length) line += source[++i];
      else if (char === quote) quote = "";
      continue;
    }

    if (char === "'" || char === '"') {
      quote = char;
      line += char;
    } else if (char === "/" && next === "*") {
      const end = source.indexOf("*/", i + 2);
      const commentEnd = end < 0 ? source.length : end + 2;
      line += source.slice(i, commentEnd);
      i = commentEnd - 1;
    } else if (char === "(") {
      parentheses++;
      line += char;
    } else if (char === ")") {
      parentheses = Math.max(0, parentheses - 1);
      line += char;
    } else if (char === "{" && parentheses === 0) {
      line = `${line.trimEnd()} {`;
      flush();
      indent++;
    } else if (char === "}" && parentheses === 0) {
      flush();
      indent = Math.max(0, indent - 1);
      lines.push(`${"  ".repeat(indent)}}`);
    } else if (char === ";" && parentheses === 0) {
      flush(";");
    } else if (/\s/.test(char)) {
      if (line && !line.endsWith(" ")) line += " ";
    } else {
      line += char;
    }
  }

  flush();
  return lines.join("\n");
}

function formatHtmlCode(code) {
  const voidTags = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  const tokens = String(code || "").replace(/>\s*</g, ">\n<").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  let indent = 0;
  return tokens.map((token) => {
    const isClosing = /^<\//.test(token);
    const tag = token.match(/^<\/?([a-zA-Z][\w:-]*)/);
    if (isClosing) indent = Math.max(0, indent - 1);
    const formatted = `${"  ".repeat(indent)}${token}`;
    if (tag && !isClosing && !voidTags.has(tag[1].toLowerCase()) && !/\/>$/.test(token) && !new RegExp(`<\\/\\s*${tag[1]}\\s*>$`, "i").test(token)) {
      indent++;
    }
    return formatted;
  }).join("\n");
}

function formatCode(code, lang) {
  if (lang === "css") return formatCssCode(code);
  if (lang === "html") return formatHtmlCode(code);
  return String(code || "");
}

/* DOM refs */
const $ = (sel) => document.querySelector(sel);
const els = {
  totalBadge: $("#totalBadge"),
  searchInput: $("#searchInput"),
  categorySelect: $("#categorySelect"),
  list: $("#animationList"),
  sidebar: $("#sidebar"),
  sidebarBackdrop: $("#sidebarBackdrop"),
  openSidebarBtn: $("#openSidebarBtn"),
  closeSidebarBtn: $("#closeSidebarBtn"),
  stageTitle: $("#stageTitle"),
  stageProBadge: $("#stageProBadge"),
  stageCategoryBadge: $("#stageCategoryBadge"),
  stageTechBadge: $("#stageTechBadge"),
  stageUiverseBadge: $("#stageUiverseBadge"),
  stageCustomBadge: $("#stageCustomBadge"),
  stageDescription: $("#stageDescription"),
  stageHowTo: $("#stageHowTo"),
  previewStage: $("#previewStage"),
  customActionsBar: $("#customActionsBar"),
  editCustomBtn: $("#editCustomBtn"),
  deleteCustomBtn: $("#deleteCustomBtn"),
  codeDisplay: $("#codeDisplay"),
  editCodeBtn: $("#editCodeBtn"),
  saveCodeBtn: $("#saveCodeBtn"),
  restoreCodeBtn: $("#restoreCodeBtn"),
  runCodeBtn: $("#runCodeBtn"),
  codeEditor: $("#codeEditor"),
  codeEditorShell: $("#codeEditorShell"),
  codeEditorHighlight: $("#codeEditorHighlight"),
  codeLineCount: $("#codeLineCount"),
  copyCodeBtn: $("#copyCodeBtn"),
  copyCodeLabel: $("#copyCodeLabel"),
  favToggleBtn: $("#favToggleBtn"),
  favIcon: $("#favIcon"),
  replayBtn: $("#replayBtn"),
  previewBgInput: $("#previewBgInput"),
  resetThemeBtn: $("#resetThemeBtn"),
  viewStudioBtn: $("#viewStudioBtn"),
  viewGalleryBtn: $("#viewGalleryBtn"),
  studioView: $("#studioView"),
  galleryView: $("#galleryView"),
  galleryGrid: $("#galleryGrid"),
  openNewModalBtn: $("#openNewModalBtn"),
  exportJsonBtn: $("#exportJsonBtn"),
  importJsonInput: $("#importJsonInput"),
  modal: $("#animationModal"),
  modalHeading: $("#modalHeading"),
  closeModalBtn: $("#closeModalBtn"),
  cancelModalBtn: $("#cancelModalBtn"),
  form: $("#animationForm"),
  formTitle: $("#formTitle"),
  formCategory: $("#formCategory"),
  formTech: $("#formTech"),
  formPro: $("#formPro"),
  formDesc: $("#formDesc"),
  formHowTo: $("#formHowTo"),
  formHtml: $("#formHtml"),
  formCss: $("#formCss"),
  formReact: $("#formReact"),
  sandboxFrame: $("#sandboxFrame"),
  refreshSandboxBtn: $("#refreshSandboxBtn"),
  formBackgroundColor: $("#formBackgroundColor"),
  globalToast: $("#globalToast"),
};

let toastTimer = null;
function showToast(msg) {
  els.globalToast.textContent = msg;
  els.globalToast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.globalToast.hidden = true;
  }, 2400);
}
