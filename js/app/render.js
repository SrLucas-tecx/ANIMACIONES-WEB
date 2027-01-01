/* Renderizado del catálogo, el escenario y las vistas. */

const GROUP_COLORS = {
  "Texto": "#f472b6",
  "Botones": "#3b82f6",
  "Loaders": "#22d3ee",
  "Pro FX": "#a855f7",
  "Feedback": "#22c55e",
  "Navegación": "#f59e0b",
  "Layout": "#6366f1",
  "Inputs": "#14b8a6",
  "Iconos": "#fb7185",
  "Fondos": "#c084fc",
  "Divertidas": "#f97316",
  "Easter Eggs": "#e879f9",
  "Mouse": "#10b981",
  "Pixel Art": "#fbbf24",
  "Tablas": "#06b6d4",
  "Recuadros": "#f97316",
  "Formularios": "#14b8a6",
  "Ventanas": "#e879f9",
  "UI · Tablas": "#06b6d4",
  "UI · Recuadros": "#f97316",
  "UI · Formularios": "#14b8a6",
  "UI · Navegación": "#f59e0b",
  "UI · Ventanas": "#e879f9",
  "Cyberpunk": "#fcee0a",
  "Ventanas UX": "#818cf8",
  "Transiciones": "#22d3ee",
  "Bloques UI": "#34d399",
  "Cards": "#f472b6",
  "Checkboxes": "#34d399",
  "Forms": "#14b8a6",
  "Notifications": "#f97316",
  "Patterns": "#c084fc",
  "Radio-buttons": "#3b82f6",
  "Toggle-switches": "#22d3ee",
  "Tooltips": "#f59e0b",
  "Cards": "#f472b6",
  "Checkboxes": "#34d399",
  "Forms": "#14b8a6",
  "Notifications": "#f97316",
  "Patterns": "#c084fc",
  "Radio-buttons": "#3b82f6",
  "Toggle-switches": "#22d3ee",
  "Tooltips": "#f59e0b",
  "loaders": "#22d3ee",
};

const EXPANDED_KEY = "mv_expanded_groups";
const GROUP_PAGE_SIZE = 20;
const storedExpandedGroups = loadJson(EXPANDED_KEY, null);
const expandedGroups = new Set(
  Array.isArray(storedExpandedGroups)
    ? storedExpandedGroups.filter((groupName) => typeof groupName === "string")
    : []
);
const groupPages = new Map();

function resetGroupPages() {
  groupPages.clear();
}

function toggleGroup(groupName, groupEl, headerBtn) {
  const isCollapsed = groupEl.classList.toggle("is-collapsed");
  headerBtn.setAttribute("aria-expanded", String(!isCollapsed));

  if (isCollapsed) expandedGroups.delete(groupName);
  else expandedGroups.add(groupName);

  saveJson(EXPANDED_KEY, Array.from(expandedGroups));
}

/* Poblar categorías dinámicamente */
function populateCategories() {
  const cats = Array.from(new Set(
    getAllAnimations().filter((a) => belongsToSection(a)).map((a) => a.category)
  )).sort();
  const current = state.category;
  els.categorySelect.innerHTML = '<option value="all">Categorías</option>' +
    cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
  els.categorySelect.value = cats.includes(current) ? current : "all";
}

/* Renderizar lista lateral */
function renderSidebar() {
  const all = getAllAnimations();
  els.totalBadge.textContent = all.length;
  els.list.setAttribute(
    "aria-label",
    state.section === "ui"
      ? "Catálogo de componentes UI/UX"
      : state.section === "anim"
        ? "Catálogo de animaciones"
        : state.section === "galaxy"
          ? "Componentes de Uiverse Galaxy"
          : "Catálogo de animaciones y componentes UI/UX"
  );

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

  const groupElements = Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b, "es"))
    .map(([groupName, animations], index) => {
      const color = Object.hasOwn(GROUP_COLORS, groupName) ? GROUP_COLORS[groupName] : "#3b82f6";
      const isCollapsed = !expandedGroups.has(groupName) && !state.search.trim();
      const groupEl = document.createElement("section");
      groupEl.className = `animation-group${isCollapsed ? " is-collapsed" : ""}`;
      groupEl.dataset.group = groupName;
      groupEl.style.setProperty("--group-color", color);

      const heading = document.createElement("h2");
      heading.className = "animation-group-heading";

      const headerBtn = document.createElement("button");
      headerBtn.type = "button";
      headerBtn.className = "animation-group-title";
      headerBtn.setAttribute("aria-expanded", String(!isCollapsed));

      const itemsWrap = document.createElement("div");
      itemsWrap.className = "animation-group-items";
      itemsWrap.id = `animation-group-items-${index}`;
      headerBtn.setAttribute("aria-controls", itemsWrap.id);

      const titleLeft = document.createElement("span");
      titleLeft.className = "group-title-left";
      const dot = document.createElement("span");
      dot.className = "group-dot";
      dot.setAttribute("aria-hidden", "true");
      const title = document.createElement("span");
      title.textContent = groupName;
      titleLeft.append(dot, title);

      const titleRight = document.createElement("span");
      titleRight.className = "group-title-right";
      const count = document.createElement("span");
      count.className = "animation-group-count";
      count.textContent = String(animations.length);
      const chevron = document.createElement("span");
      chevron.className = "group-chevron";
      chevron.setAttribute("aria-hidden", "true");
      chevron.textContent = "▾";
      titleRight.append(count, chevron);

      headerBtn.append(titleLeft, titleRight);
      headerBtn.addEventListener("click", () => toggleGroup(groupName, groupEl, headerBtn));
      heading.append(headerBtn);

      const pageCount = Math.ceil(animations.length / GROUP_PAGE_SIZE);
      const pageIndex = Math.min(groupPages.get(groupName) || 0, pageCount - 1);
      groupPages.set(groupName, pageIndex);
      const pageStart = pageIndex * GROUP_PAGE_SIZE;
      animations.slice(pageStart, pageStart + GROUP_PAGE_SIZE).forEach((anim) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `anim-item${anim.id === state.activeId ? " active" : ""}`;
        button.dataset.id = anim.id;

        const label = document.createElement("span");
        label.className = "anim-item-label";
        if (anim.isCustom) {
          const customDot = document.createElement("span");
          customDot.className = "custom-dot";
          customDot.title = "Guardada";
          label.append(customDot);
        }
        const itemTitle = document.createElement("span");
        itemTitle.textContent = anim.title;
        label.append(itemTitle);

        const right = document.createElement("span");
        right.className = "anim-item-right";
        if (state.favs.has(anim.id)) {
          const star = document.createElement("span");
          star.className = "star-mini";
          star.title = "Favorita";
          star.textContent = "★";
          right.append(star);
        }
        if (anim.pro) {
          const pro = document.createElement("span");
          pro.className = "badge-pro";
          pro.textContent = "Pro";
          right.append(pro);
        }
        if (anim.isUiverse) {
          const sourceBadge = document.createElement("span");
          sourceBadge.className = "badge-uiverse-mini";
          sourceBadge.textContent = "U";
          sourceBadge.title = `Diseño comunitario de Uiverse.io por ${anim.creator}`;
          right.append(sourceBadge);
        }

        button.append(label, right);
        button.addEventListener("click", () => {
          state.activeId = anim.id;
          setView("studio");
          renderAll();
          closeMobileSidebar();
        });
        itemsWrap.append(button);
      });

      if (pageCount > 1) {
        const pagination = document.createElement("div");
        pagination.className = "group-pagination";
        pagination.setAttribute("aria-label", `Paginación de ${groupName}`);

        const previousButton = document.createElement("button");
        previousButton.type = "button";
        previousButton.className = "group-page-btn";
        previousButton.textContent = "‹";
        previousButton.setAttribute("aria-label", `Página anterior de ${groupName}`);
        previousButton.disabled = pageIndex === 0;
        previousButton.addEventListener("click", () => {
          groupPages.set(groupName, pageIndex - 1);
          renderSidebar();
        });

        const pageLabel = document.createElement("span");
        pageLabel.className = "group-page-label";
        pageLabel.textContent = `${pageIndex + 1} / ${pageCount}`;

        const nextButton = document.createElement("button");
        nextButton.type = "button";
        nextButton.className = "group-page-btn";
        nextButton.textContent = "›";
        nextButton.setAttribute("aria-label", `Página siguiente de ${groupName}`);
        nextButton.disabled = pageIndex === pageCount - 1;
        nextButton.addEventListener("click", () => {
          groupPages.set(groupName, pageIndex + 1);
          renderSidebar();
        });

        pagination.append(previousButton, pageLabel, nextButton);
        itemsWrap.append(pagination);
      }

      groupEl.append(heading, itemsWrap);
      return groupEl;
    });

  els.list.replaceChildren(...groupElements);
}

/* Renderizar galería */
function renderGallery() {
  const filtered = getFilteredAnimations();
  if (!filtered.length) {
    els.galleryGrid.innerHTML = '<div class="empty-list">No hay elementos que coincidan con tu filtro.</div>';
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
        <span>${a.isUiverse ? `Uiverse.io · ${escapeHtml(a.creator)}` : `${a.isCustom ? "Guardada · " : ""}${escapeHtml(a.tech)}`}</span>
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

function buildSandboxDoc(htmlCode, cssCode, themeOverride = null) {
  const background = themeOverride?.background || state.theme.background;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<style>
  :root {
    --mv-preview-bg: ${background};
  }
  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--mv-preview-bg);
    color: #f4f4f5;
    font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
    padding: 18px;
  }
  ${cssCode || ""}
  ${themeOverride?.lockBackground ? "html, body { background: var(--mv-preview-bg) !important; }" : ""}
</style>
</head>
<body>${htmlCode || '<span style="color:#71717a;font-size:13px;">Añade código HTML y CSS para ver la vista previa</span>'}</body>
</html>`;
}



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
  els.stageUiverseBadge.hidden = !anim.isUiverse;
  els.previewBgInput.disabled = Boolean(anim.isUiverse);
  els.resetThemeBtn.disabled = Boolean(anim.isUiverse);
  if (anim.isUiverse) {
    els.stageUiverseBadge.textContent = `Uiverse.io · por ${anim.creator}`;
    els.stageUiverseBadge.href = anim.sourceUrl;
    els.stageUiverseBadge.title = "Ver el componente original en Uiverse Galaxy";
    state.codeEditing = false;
  }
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
  } else if (anim.isUiverse) {
    els.previewStage.innerHTML = "";
    const frame = document.createElement("iframe");
    frame.className = "uiverse-iframe-stage";
    frame.setAttribute("sandbox", "");
    frame.setAttribute("title", `Vista previa de ${anim.title} por ${anim.creator}`);
    const code = getLoadedUiverseCode(anim);
    frame.srcdoc = buildSandboxDoc(code?.html || '<span style="color:#a1a1aa;font-size:13px;">Cargando componente de Uiverse...</span>', code?.css || "", {
      background: DEFAULT_THEME.background,
      lockBackground: true,
    });
    els.previewStage.appendChild(frame);
  } else {
    els.previewStage.innerHTML = anim.preview;
    const hook = HOOKS[anim.hook] || HOOKS.none;
    hook(els.previewStage);
  }

  renderCodePanel(anim);
  if (typeof applyPreviewTheme === "function") applyPreviewTheme();
}

function renderCodePanel(anim) {
  const isUiverse = Boolean(anim.isUiverse);
  const cssTab = document.querySelector('.code-tab[data-lang="css"]');
  const reactTab = document.querySelector('.code-tab[data-lang="react"]');
  cssTab.disabled = false;
  reactTab.hidden = isUiverse;
  if (isUiverse && state.codeLang === "react") {
    state.codeLang = "html";
    document.querySelectorAll(".code-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.lang === state.codeLang);
    });
  }
  els.editCodeBtn.hidden = isUiverse;
  els.saveCodeBtn.hidden = isUiverse;
  els.restoreCodeBtn.hidden = isUiverse;
  els.runCodeBtn.hidden = isUiverse || state.codeLang !== "css";

  const uiverseCode = isUiverse ? getLoadedUiverseCode(anim) : null;
  if (isUiverse && !uiverseCode) {
    els.codeDisplay.hidden = false;
    els.codeEditorShell.hidden = true;
    els.codeDisplay.textContent = "Cargando código original...";
    els.codeLineCount.textContent = "…";
    loadUiverseCode(anim).then((code) => {
      if (state.activeId !== anim.id) return;
      const frame = els.previewStage.querySelector(".uiverse-iframe-stage");
      if (frame) {
        frame.srcdoc = buildSandboxDoc(code.html, code.css, {
          background: DEFAULT_THEME.background,
          lockBackground: true,
        });
      }
      renderCodePanel(anim);
    }).catch(() => {
      if (state.activeId !== anim.id) return;
      els.codeDisplay.textContent = "No se pudo cargar el código original. Usa el enlace de Uiverse.io para consultar la fuente.";
      els.codeLineCount.textContent = "Error";
      const frame = els.previewStage.querySelector(".uiverse-iframe-stage");
      if (frame) {
        frame.srcdoc = buildSandboxDoc(
          '<span style="color:#fca5a5;font-size:13px;">No se pudo cargar el componente.</span>',
          "",
          { background: DEFAULT_THEME.background, lockBackground: true }
        );
      }
    });
    return;
  }
  if (isUiverse && !uiverseCode.css.trim()) {
    cssTab.disabled = true;
    if (state.codeLang === "css") {
      state.codeLang = "html";
      document.querySelectorAll(".code-tab").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.lang === state.codeLang);
      });
      renderCodePanel(anim);
      return;
    }
  }

  const savedCode = state.codeEdits.get(anim.id)?.[state.codeLang];
  const draftCode = state.codeDrafts.get(anim.id)?.[state.codeLang];
  const sourceCode = isUiverse
    ? uiverseCode[state.codeLang] || ""
    : draftCode ?? savedCode ?? anim[state.codeLang] ?? "";
  const code = formatCode(sourceCode, state.codeLang);
  const lines = code ? code.split("\n").length : 0;
  const isEditing = !isUiverse && state.codeEditing;
  els.codeLineCount.textContent = `${lines} línea${lines === 1 ? "" : "s"}`;
  els.codeDisplay.hidden = isEditing;
  els.codeEditorShell.hidden = !isEditing;
  els.editCodeBtn.textContent = isEditing ? "Cancelar" : "Editar";
  els.saveCodeBtn.hidden = !isEditing;
  els.restoreCodeBtn.hidden = !isEditing;
  els.codeEditorShell.dataset.language = state.codeLang;
  els.codeEditor.dataset.language = state.codeLang;
  els.codeEditorHighlight.dataset.language = state.codeLang;
  els.codeDisplay.dataset.language = state.codeLang;
  els.codeEditor.readOnly = !isEditing;
  els.codeEditor.setAttribute("aria-label", `Editar código ${state.codeLang.toUpperCase()}`);
  if (isEditing) {
    els.codeEditor.value = code;
    if (typeof resizeCodeEditor === "function") resizeCodeEditor(code, state.codeLang);
    else els.codeEditorHighlight.innerHTML = highlightCode(code, state.codeLang);
  } else {
    els.codeDisplay.innerHTML = highlightCode(code, state.codeLang);
    els.codeEditorHighlight.innerHTML = "";
  }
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
  const allItems = getAllAnimations();
  syncWebTypeSelect(allItems);
  renderWebTypeBanner(state.webType, allItems, selectAnimation);
  populateCategories();
  renderSidebar();
  renderStage();
  if (state.view === "gallery") renderGallery();
}
