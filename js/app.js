/* =========================================================
   MotionVault — app.js
   54 animaciones precargadas + CRUD localStorage + Sandbox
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

/* Poblar categorías dinámicamente */
function populateCategories() {
  const cats = Array.from(new Set(getAllAnimations().map((a) => a.category))).sort();
  const current = state.category;
  els.categorySelect.innerHTML = '<option value="all">Todas las categorías</option>' +
    cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  els.categorySelect.value = cats.includes(current) ? current : "all";
}

/* Renderizar lista lateral */
function renderSidebar() {
  const all = getAllAnimations();
  els.totalBadge.textContent = all.length;

  const filtered = getFilteredAnimations();
  if (!filtered.length) {
    els.list.innerHTML = '<div class="empty-list">Sin resultados. Prueba otro filtro o crea una nueva animación.</div>';
    return;
  }

  const grouped = new Map();
  filtered.forEach((anim) => {
    const category = anim.category || "Sin categoría";
    if (!grouped.has(category)) grouped.set(category, []);
    grouped.get(category).push(anim);
  });

  els.list.innerHTML = Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b, "es"))
    .map(([category, animations]) => `
      <section class="animation-group">
        <h2 class="animation-group-title">
          <span>${escapeHtml(category)}</span>
          <span class="animation-group-count">${animations.length}</span>
        </h2>
        ${animations.map((a) => {
          const active = a.id === state.activeId ? " active" : "";
          const star = state.favs.has(a.id) ? '<span class="star-mini" title="Favorita">★</span>' : "";
          const pro = a.pro ? '<span class="badge-pro">Pro</span>' : "";
          const customDot = a.isCustom ? '<span class="custom-dot" title="Guardada"></span>' : "";
          return `
            <button class="anim-item${active}" data-id="${escapeHtml(a.id)}">
              <span class="anim-item-label">${customDot}<span>${escapeHtml(a.title)}</span></span>
              <span class="anim-item-right">${star}${pro}</span>
            </button>`;
        }).join("")}
      </section>
    `).join("");

  els.list.querySelectorAll(".anim-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeId = btn.dataset.id;
      setView("studio");
      renderAll();
      closeMobileSidebar();
    });
  });
}

/* Renderizar galería */
function renderGallery() {
  const filtered = getFilteredAnimations();
  if (!filtered.length) {
    els.galleryGrid.innerHTML = '<div class="empty-list">No hay animaciones que coincidan con tu filtro.</div>';
    return;
  }
  els.galleryGrid.innerHTML = filtered.map((a) => `
    <article class="gallery-card" data-id="${escapeHtml(a.id)}">
      <div class="gallery-card-head">
        <h3 class="gallery-card-title">${escapeHtml(a.title)}</h3>
        ${a.pro ? '<span class="badge-pro">Pro</span>' : ""}
      </div>
      <p class="gallery-card-desc">${escapeHtml(a.description || "Animación interactiva lista para copiar.")}</p>
      <div class="gallery-card-foot">
        <span>${escapeHtml(a.category)}</span>
        <span>${a.isCustom ? "Guardada · " : ""}${escapeHtml(a.tech)}</span>
      </div>
    </article>
  `).join("");

  els.galleryGrid.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.activeId = card.dataset.id;
      setView("studio");
      renderAll();
    });
  });
}

function buildSandboxDoc(htmlCode, cssCode) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<style>
  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0b0b0d;
    color: #f4f4f5;
    font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    padding: 18px;
  }
  ${cssCode || ""}
</style>
</head>
<body>${htmlCode || '<span style="color:#71717a;font-size:13px;">Añade código HTML y CSS para ver la vista previa</span>'}</body>
</html>`;
}

/* Hooks interactivos para las 54 animaciones */


function renderStage() {
  const all = getAllAnimations();
  let anim = all.find((a) => a.id === state.activeId);
  if (!anim) {
    anim = all[0];
    state.activeId = anim.id;
  }

  els.stageTitle.textContent = anim.title;
  els.stageProBadge.hidden = !anim.pro;
  els.stageCategoryBadge.textContent = anim.category;
  els.stageTechBadge.textContent = anim.tech;
  els.stageCustomBadge.hidden = !anim.isCustom;
  els.customActionsBar.hidden = !anim.isCustom;
  els.stageDescription.textContent = anim.description || "Interactúa con el componente en el escenario.";
  els.stageHowTo.textContent = anim.howTo || "Combina transiciones CSS GPU (transform/opacity) o Motion para React (motion/react) según la complejidad del gesto.";

  const isFav = state.favs.has(anim.id);
  els.favToggleBtn.classList.toggle("fav-active", isFav);
  els.favIcon.setAttribute("fill", isFav ? "currentColor" : "none");

  // Render preview
  if (anim.isCustom) {
    els.previewStage.innerHTML = "";
    const frame = document.createElement("iframe");
    frame.className = "custom-iframe-stage";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("title", anim.title);
    frame.srcdoc = buildSandboxDoc(anim.html, anim.css);
    els.previewStage.appendChild(frame);
  } else {
    els.previewStage.innerHTML = anim.preview;
    const hook = HOOKS[anim.hook] || HOOKS.none;
    hook(els.previewStage);
  }

  renderCodePanel(anim);
}

function renderCodePanel(anim) {
  const code = anim[state.codeLang] || "";
  const lines = code ? code.split("\n").length : 0;
  els.codeLineCount.textContent = `${lines} línea${lines === 1 ? "" : "s"}`;
  els.codeDisplay.innerHTML = highlightCode(code, state.codeLang);
}

function setView(view) {
  state.view = view;
  const isStudio = view === "studio";
  els.studioView.hidden = !isStudio;
  els.galleryView.hidden = isStudio;
  els.viewStudioBtn.classList.toggle("active", isStudio);
  els.viewGalleryBtn.classList.toggle("active", !isStudio);
  if (!isStudio) renderGallery();
}

function renderAll() {
  populateCategories();
  renderSidebar();
  renderStage();
  if (state.view === "gallery") renderGallery();
}

/* Mobile sidebar */
function openMobileSidebar() {
  els.sidebar.classList.add("open");
  els.sidebarBackdrop.hidden = false;
}
function closeMobileSidebar() {
  els.sidebar.classList.remove("open");
  els.sidebarBackdrop.hidden = true;
}

/* Modal CRUD */
function updateSandboxPreview() {
  els.sandboxFrame.srcdoc = buildSandboxDoc(els.formHtml.value, els.formCss.value);
}

function openModal(animToEdit = null) {
  state.editingId = animToEdit ? animToEdit.id : null;
  els.modalHeading.textContent = animToEdit ? "Editar animación guardada" : "Guardar nueva animación";
  els.formTitle.value = animToEdit ? animToEdit.title : "";
  els.formCategory.value = animToEdit ? animToEdit.category : "Botones";
  els.formTech.value = animToEdit ? animToEdit.tech : "CSS + React";
  els.formPro.checked = Boolean(animToEdit?.pro);
  els.formDesc.value = animToEdit ? animToEdit.description || "" : "";
  els.formHowTo.value = animToEdit ? animToEdit.howTo || "" : "";
  els.formHtml.value = animToEdit ? animToEdit.html || "" : '<button class="mi-btn">Pasa el cursor</button>';
  els.formCss.value = animToEdit ? animToEdit.css || "" : `.mi-btn {
  padding: 12px 26px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,.2);
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  transition: transform .25s cubic-bezier(.34,1.56,.64,1);
}
.mi-btn:hover { transform: scale(1.08); }`;
  els.formReact.value = animToEdit ? animToEdit.react || "" : `import { motion } from "motion/react";

export function MiAnimacion() {
  return <motion.button whileHover={{ scale: 1.08 }}>Pasa el cursor</motion.button>;
}`;
  updateSandboxPreview();
  els.modal.hidden = false;
  setTimeout(() => els.formTitle.focus(), 50);
}

function closeModal() {
  els.modal.hidden = true;
  state.editingId = null;
}

/* Eventos */
els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderSidebar();
  if (state.view === "gallery") renderGallery();
});

els.categorySelect.addEventListener("change", (e) => {
  state.category = e.target.value;
  renderSidebar();
  if (state.view === "gallery") renderGallery();
});

document.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.filter = pill.dataset.filter;
    renderSidebar();
    if (state.view === "gallery") renderGallery();
  });
});

document.querySelectorAll(".code-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".code-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    state.codeLang = tab.dataset.lang;
    const anim = getAllAnimations().find((a) => a.id === state.activeId);
    if (anim) renderCodePanel(anim);
  });
});

els.copyCodeBtn.addEventListener("click", async () => {
  const anim = getAllAnimations().find((a) => a.id === state.activeId);
  if (!anim) return;
  try {
    await navigator.clipboard.writeText(anim[state.codeLang] || "");
    els.copyCodeBtn.classList.add("copied");
    els.copyCodeLabel.textContent = "¡Copiado!";
    showToast(`Código ${state.codeLang.toUpperCase()} copiado`);
    setTimeout(() => {
      els.copyCodeBtn.classList.remove("copied");
      els.copyCodeLabel.textContent = "Copiar código";
    }, 1600);
  } catch {
    showToast("Tu navegador bloqueó el portapapeles. Selecciona el texto manualmente.");
  }
});

els.favToggleBtn.addEventListener("click", () => {
  if (state.favs.has(state.activeId)) {
    state.favs.delete(state.activeId);
    showToast("Quitada de favoritas");
  } else {
    state.favs.add(state.activeId);
    showToast("Añadida a favoritas ★");
  }
  saveJson(STORAGE_FAVS, Array.from(state.favs));
  renderSidebar();
  renderStage();
});

els.replayBtn.addEventListener("click", () => {
  renderStage();
  showToast("Animación reiniciada");
});

els.viewStudioBtn.addEventListener("click", () => setView("studio"));
els.viewGalleryBtn.addEventListener("click", () => setView("gallery"));
els.openSidebarBtn.addEventListener("click", openMobileSidebar);
els.closeSidebarBtn.addEventListener("click", closeMobileSidebar);
els.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

els.openNewModalBtn.addEventListener("click", () => openModal(null));
els.closeModalBtn.addEventListener("click", closeModal);
els.cancelModalBtn.addEventListener("click", closeModal);
els.refreshSandboxBtn.addEventListener("click", updateSandboxPreview);
els.modal.addEventListener("click", (e) => {
  if (e.target === els.modal) closeModal();
});

els.editCustomBtn.addEventListener("click", () => {
  const item = state.custom.find((c) => c.id === state.activeId);
  if (item) openModal(item);
});

els.deleteCustomBtn.addEventListener("click", () => {
  if (!confirm("¿Eliminar esta animación guardada?")) return;
  state.custom = state.custom.filter((c) => c.id !== state.activeId);
  state.favs.delete(state.activeId);
  saveJson(STORAGE_CUSTOM, state.custom);
  saveJson(STORAGE_FAVS, Array.from(state.favs));
  state.activeId = BUILTIN_ANIMATIONS[0].id;
  renderAll();
  showToast("Animación eliminada");
});

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = els.formTitle.value.trim();
  if (!title) return;

  const entry = {
    id: state.editingId || `custom-${Date.now()}`,
    title,
    category: els.formCategory.value,
    tech: els.formTech.value,
    pro: els.formPro.checked,
    description: els.formDesc.value.trim() || "Animación personalizada guardada en tu bóveda.",
    howTo: els.formHowTo.value.trim() || "Animación creada por ti en MotionVault.",
    html: els.formHtml.value,
    css: els.formCss.value,
    react: els.formReact.value,
  };

  if (state.editingId) {
    state.custom = state.custom.map((c) => (c.id === state.editingId ? entry : c));
    showToast("Animación actualizada");
  } else {
    state.custom.unshift(entry);
    showToast("Nueva animación guardada");
  }

  saveJson(STORAGE_CUSTOM, state.custom);
  state.activeId = entry.id;
  closeModal();
  setView("studio");
  renderAll();
});

/* Exportar / Importar JSON */
els.exportJsonBtn.addEventListener("click", () => {
  if (!state.custom.length) {
    showToast("Aún no has guardado animaciones propias para exportar.");
    return;
  }
  const blob = new Blob([JSON.stringify(state.custom, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "motionvault-mis-animaciones.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exportadas ${state.custom.length} animaciones`);
});

els.importJsonInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed)) throw new Error("Formato inválido");
    let added = 0;
    parsed.forEach((item) => {
      if (item && item.title) {
        state.custom.unshift({
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: String(item.title),
          category: String(item.category || "Pro FX"),
          tech: String(item.tech || "CSS + React"),
          pro: Boolean(item.pro),
          description: String(item.description || ""),
          howTo: String(item.howTo || ""),
          html: String(item.html || ""),
          css: String(item.css || ""),
          react: String(item.react || ""),
        });
        added++;
      }
    });
    saveJson(STORAGE_CUSTOM, state.custom);
    renderAll();
    showToast(`Se importaron ${added} animaciones`);
  } catch {
    showToast("El archivo JSON no tiene un formato válido.");
  } finally {
    e.target.value = "";
  }
});

/* Arranque */
renderAll();
