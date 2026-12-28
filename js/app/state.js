/* =========================================================
   MotionVault — app/state.js
   Estado, persistencia, filtros y referencias DOM
   ========================================================= */

const STORAGE_CUSTOM = "mv_custom_animations_v1";
const STORAGE_FAVS = "mv_favorite_ids_v1";

const state = {
  custom: loadJson(STORAGE_CUSTOM, []),
  favs: new Set(loadJson(STORAGE_FAVS, ["organic-shimmer", "pro-gradient-text", "stepper-progress"])),
  activeId: "organic-shimmer",
  filter: "all",
  category: "all",
  search: "",
  codeLang: "css",
  view: "studio",
  editingId: null,
};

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
  return [...state.custom.map((c) => ({ ...c, isCustom: true })), ...BUILTIN_ANIMATIONS];
}

function getFilteredAnimations() {
  const q = state.search.trim().toLowerCase();
  return getAllAnimations().filter((a) => {
    if (state.filter === "pro" && !a.pro) return false;
    if (state.filter === "css" && !a.tech.toLowerCase().includes("css")) return false;
    if (state.filter === "react" && !a.tech.toLowerCase().includes("react")) return false;
    if (state.filter === "fav" && !state.favs.has(a.id)) return false;
    if (state.filter === "custom" && !a.isCustom) return false;
    if (state.category !== "all" && a.category !== state.category) return false;
    if (q) {
      const hay = `${a.title} ${a.category} ${a.description || ""} ${a.howTo || ""} ${a.tech}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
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
    const re = /(\/\*[\s\S]*?\*\/)|(@[a-zA-Z-]+)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*')|([a-zA-Z-]+)(?=\s*:)|\b(\d+(?:\.\d+)?(?:px|rem|em|%|s|ms|deg|fr|ch|vh|vw)?)\b/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += `<span class="tk-cmt">${esc(m[1])}</span>`;
      else if (m[2]) out += `<span class="tk-kw">${esc(m[2])}</span>`;
      else if (m[3]) out += `<span class="tk-str">${esc(m[3])}</span>`;
      else if (m[4]) out += `<span class="tk-prop">${esc(m[4])}</span>`;
      else if (m[5]) out += `<span class="tk-num">${esc(m[5])}</span>`;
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
  stageCustomBadge: $("#stageCustomBadge"),
  stageDescription: $("#stageDescription"),
  stageHowTo: $("#stageHowTo"),
  previewStage: $("#previewStage"),
  customActionsBar: $("#customActionsBar"),
  editCustomBtn: $("#editCustomBtn"),
  deleteCustomBtn: $("#deleteCustomBtn"),
  codeDisplay: $("#codeDisplay"),
  codeLineCount: $("#codeLineCount"),
  copyCodeBtn: $("#copyCodeBtn"),
  copyCodeLabel: $("#copyCodeLabel"),
  favToggleBtn: $("#favToggleBtn"),
  favIcon: $("#favIcon"),
  replayBtn: $("#replayBtn"),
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
