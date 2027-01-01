/* Eventos de la interfaz y arranque de MotionVault. */

/* Mobile sidebar */
function openMobileSidebar() {
  els.sidebar.classList.add("open");
  els.sidebarBackdrop.hidden = false;
}
function closeMobileSidebar() {
  els.sidebar.classList.remove("open");
  els.sidebarBackdrop.hidden = true;
}

function selectAnimation(id) {
  const animation = getAllAnimations().find((item) => item.id === id);
  if (!animation) {
    showToast("No se encontró la animación recomendada.");
    return;
  }

  state.activeId = animation.id;
  setView("studio");
  renderAll();
  closeMobileSidebar();
}

/* Eventos */
const webTypeSelect = document.getElementById("webTypeSelect");
webTypeSelect.addEventListener("change", () => {
  state.webType = webTypeSelect.value;
  resetGroupPages();
  const visibleItems = getFilteredAnimations();
  if (visibleItems.length && !visibleItems.some((item) => item.id === state.activeId)) {
    state.activeId = visibleItems[0].id;
  }
  renderAll();
});

els.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  resetGroupPages();
  renderSidebar();
  if (state.view === "gallery") renderGallery();
});

els.categorySelect.addEventListener("change", (e) => {
  state.category = e.target.value;
  resetGroupPages();
  renderSidebar();
  if (state.view === "gallery") renderGallery();
});

document.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    state.filter = pill.dataset.filter;
    resetGroupPages();
    renderSidebar();
    if (state.view === "gallery") renderGallery();
  });
});

const sectionTabs = Array.from(document.querySelectorAll(".section-btn"));
sectionTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    if (state.section !== tab.dataset.section) state.category = "all";
    state.section = tab.dataset.section;
    resetGroupPages();

    sectionTabs.forEach((sectionTab) => {
      const isActive = sectionTab === tab;
      sectionTab.classList.toggle("active", isActive);
      sectionTab.setAttribute("aria-selected", String(isActive));
      sectionTab.tabIndex = isActive ? 0 : -1;
    });

    const visibleItems = getFilteredAnimations();
    if (visibleItems.length && !visibleItems.some((item) => item.id === state.activeId)) {
      state.activeId = visibleItems[0].id;
    }

    renderAll();
  });

  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % sectionTabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + sectionTabs.length) % sectionTabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = sectionTabs.length - 1;
    else return;

    event.preventDefault();
    sectionTabs[nextIndex].focus();
    sectionTabs[nextIndex].click();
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

els.editCodeBtn.addEventListener("click", () => {
  const anim = getAllAnimations().find((item) => item.id === state.activeId);
  if (!anim) return;
  if (state.codeEditing) {
    state.codeDrafts.delete(anim.id);
    state.codeEditing = false;
  } else {
    state.codeEditing = true;
  }
  renderCodePanel(anim);
});

els.saveCodeBtn.addEventListener("click", () => {
  const anim = getAllAnimations().find((item) => item.id === state.activeId);
  if (!anim) return;
  const previous = state.codeEdits.get(anim.id) || {};
  const drafts = state.codeDrafts.get(anim.id) || {};
  state.codeEdits.set(anim.id, { ...previous, ...drafts });
  state.codeDrafts.delete(anim.id);
  state.codeEditing = false;
  renderCodePanel(anim);
  showToast("Código guardado en esta sesión");
});

els.restoreCodeBtn.addEventListener("click", () => {
  const anim = getAllAnimations().find((item) => item.id === state.activeId);
  if (!anim || !state.codeEditing) return;

  const originalCode = formatCode(anim[state.codeLang] || "", state.codeLang);
  const drafts = state.codeDrafts.get(anim.id) || {};
  state.codeDrafts.set(anim.id, { ...drafts, [state.codeLang]: originalCode });
  els.codeEditor.value = originalCode;
  resizeCodeEditor(originalCode, state.codeLang);
  const lineCount = originalCode ? originalCode.split("\n").length : 0;
  els.codeLineCount.textContent = `${lineCount} línea${lineCount === 1 ? "" : "s"}`;
  showToast(state.codeLang === "css"
    ? "Código original restaurado. Pulsa Ejecutar CSS para aplicarlo."
    : "Código original restaurado.");
});

els.copyCodeBtn.addEventListener("click", async () => {
  const anim = getAllAnimations().find((a) => a.id === state.activeId);
  if (!anim) return;
  const uiverseCode = anim.isUiverse ? getLoadedUiverseCode(anim) : null;
  if (anim.isUiverse && !uiverseCode) {
    showToast("Espera a que termine de cargar el código original.");
    return;
  }
  try {
    const code = formatCode(
      anim.isUiverse
        ? uiverseCode[state.codeLang] || ""
        : state.codeDrafts.get(anim.id)?.[state.codeLang]
          ?? state.codeEdits.get(anim.id)?.[state.codeLang]
          ?? anim[state.codeLang]
          ?? "",
      state.codeLang
    );
    await navigator.clipboard.writeText(code);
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

let liveCodeStyle = null;

function applyEditedCss(cssText) {
  if (!liveCodeStyle) {
    liveCodeStyle = document.createElement("style");
    liveCodeStyle.id = "liveCodeStyle";
    document.head.appendChild(liveCodeStyle);
  }
  liveCodeStyle.textContent = cssText;

  const activeAnim = getAllAnimations().find((anim) => anim.id === state.activeId);
  if (activeAnim?.isCustom) {
    const frame = els.previewStage.querySelector(".custom-iframe-stage");
    if (frame) frame.srcdoc = buildSandboxDoc(activeAnim.html, cssText, {
      background: activeAnim.background || state.theme.background || DEFAULT_THEME.background,
    });
  }
}

function validateEditableCss(cssText) {
  const blockedPatterns = [
    /@import/i,
    /\burl\s*\(/i,
    /\bexpression\s*\(/i,
    /-moz-binding/i,
    /javascript\s*:/i,
    /behavior\s*:/i,
  ];
  return !blockedPatterns.some((pattern) => pattern.test(cssText));
}

function formatPickedColor(originalColor, hexColor) {
  const red = parseInt(hexColor.slice(1, 3), 16);
  const green = parseInt(hexColor.slice(3, 5), 16);
  const blue = parseInt(hexColor.slice(5, 7), 16);
  const rgbaAlpha = originalColor.match(/^rgba\(\s*[^,]+,\s*[^,]+,\s*[^,]+,\s*([^,)]+)\s*\)$/i)?.[1];
  if (rgbaAlpha) return `rgba(${red}, ${green}, ${blue}, ${rgbaAlpha.trim()})`;
  if (/^rgb\(/i.test(originalColor)) return `rgb(${red}, ${green}, ${blue})`;
  const hexAlpha = originalColor.match(/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i);
  if (hexAlpha && (originalColor.length === 5 || originalColor.length === 9)) {
    const alpha = originalColor.length === 5
      ? originalColor[4].repeat(2)
      : originalColor.slice(7, 9);
    return `${hexColor}${alpha}`;
  }
  return hexColor;
}

els.codeEditorHighlight.addEventListener("change", (event) => {
  const picker = event.target;
  if (!state.codeEditing || !(picker instanceof HTMLInputElement) || !picker.classList.contains("tk-color-picker")) return;

  const start = Number(picker.dataset.codeStart);
  const originalColor = picker.dataset.codeColor;
  const currentCode = els.codeEditor.value;
  if (!Number.isInteger(start) || !originalColor || currentCode.slice(start, start + originalColor.length) !== originalColor) return;

  const replacement = formatPickedColor(originalColor, picker.value);
  els.codeEditor.value = `${currentCode.slice(0, start)}${replacement}${currentCode.slice(start + originalColor.length)}`;
  els.codeEditor.dispatchEvent(new Event("input", { bubbles: true }));
});

function resizeCodeEditor(codeText, lang) {
  const charsPerLine = Math.max(40, Math.floor((els.codeEditor.clientWidth - 40) / 8));
  const lineCount = Math.max(
    1,
    codeText.split("\n").reduce((total, line) => total + Math.max(1, Math.ceil(line.length / charsPerLine)), 0)
  );
  const lineHeight = parseFloat(getComputedStyle(els.codeEditor).lineHeight) || 22;
  const height = Math.max(120, 20 + lineCount * lineHeight);
  els.codeEditorShell.style.height = `${height}px`;
  els.codeEditor.style.height = `${height}px`;
  els.codeEditorHighlight.style.height = `${height}px`;
  els.codeEditorHighlight.innerHTML = highlightCode(codeText, lang);
}

els.codeEditor.addEventListener("input", () => {
  if (!state.codeEditing) return;
  const activeAnim = getAllAnimations().find((anim) => anim.id === state.activeId);
  if (!activeAnim) return;
  const codeText = els.codeEditor.value;
  const draft = state.codeDrafts.get(activeAnim.id) || {};
  state.codeDrafts.set(activeAnim.id, { ...draft, [state.codeLang]: codeText });
  resizeCodeEditor(codeText, state.codeLang);
  els.codeLineCount.textContent = `${codeText ? codeText.split("\n").length : 0} línea${codeText && codeText.split("\n").length === 1 ? "" : "s"}`;
});

els.runCodeBtn.addEventListener("click", () => {
  const activeAnim = getAllAnimations().find((anim) => anim.id === state.activeId);
  if (!activeAnim) return;

  const cssText = state.codeEditing
    ? els.codeEditor.value
    : state.codeDrafts.get(activeAnim.id)?.css
      ?? state.codeEdits.get(activeAnim.id)?.css
      ?? activeAnim.css
      ?? "";
  if (!validateEditableCss(cssText)) {
    showToast("CSS bloqueado: no se permiten imports, URLs externas ni expresiones.");
    return;
  }

  const previous = state.codeEdits.get(activeAnim.id) || {};
  state.codeEdits.set(activeAnim.id, { ...previous, css: cssText });
  const draft = state.codeDrafts.get(activeAnim.id) || {};
  delete draft.css;
  if (Object.keys(draft).length) state.codeDrafts.set(activeAnim.id, draft);
  else state.codeDrafts.delete(activeAnim.id);
  applyEditedCss(cssText);
  state.codeEditing = false;
  renderCodePanel(activeAnim);
  showToast("CSS aplicado a la vista previa");
});

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

function rgbAlpha(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function readableTextColor(hex) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (r * 299 + g * 587 + b * 114) / 1000;
  return luminance > 150 ? "#09090b" : "#f4f4f5";
}

function getEmojiEffectVariant(root, emoji, position) {
  const animationId = state.activeId || root.firstElementChild?.className || "";
  const seed = `${animationId}:${emoji}:${position}`;
  const hash = Array.from(seed).reduce((value, char) => (value * 31 + char.codePointAt(0)) >>> 0, 7);
  return hash % 10;
}

function replacePreviewEmojis(root = els.previewStage) {
  if (!root) return;
  const emojiPattern = /[\p{Extended_Pictographic}\u2600-\u27BF][\uFE0E\uFE0F]?/gu;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    if (!emojiPattern.test(node.nodeValue)) {
      emojiPattern.lastIndex = 0;
      return;
    }
    emojiPattern.lastIndex = 0;
    const fragment = document.createDocumentFragment();
    let lastIndex = 0;
    let position = 0;
    for (const match of node.nodeValue.matchAll(emojiPattern)) {
      fragment.append(document.createTextNode(node.nodeValue.slice(lastIndex, match.index)));
      const wrapper = document.createElement("span");
      wrapper.className = `mv-art-mark mv-art-mark-${getEmojiEffectVariant(root, match[0], position++)}`;
      wrapper.setAttribute("aria-hidden", "true");
      fragment.append(wrapper);
      lastIndex = match.index + match[0].length;
    }
    fragment.append(document.createTextNode(node.nodeValue.slice(lastIndex)));
    node.replaceWith(fragment);
  });
  emojiPattern.lastIndex = 0;
}

let previewEmojiObserver = null;
function observePreviewEmojis() {
  if (!els.previewStage) return;
  replacePreviewEmojis();
  if (previewEmojiObserver) previewEmojiObserver.disconnect();
  previewEmojiObserver = new MutationObserver(() => replacePreviewEmojis());
  previewEmojiObserver.observe(els.previewStage, {
    childList: true,
    characterData: true,
    subtree: true,
  });
}

function hasCompatibleAccentButton(activeAnim) {
  if (!activeAnim) return false;

  if (activeAnim.isCustom) {
    return /<(?:button)\b|<input[^>]+type=["'](?:submit|button)["']/i.test(activeAnim.html || "");
  }

  return Boolean(
    els.previewStage.querySelector(
      'button, [role="button"], input[type="button"], input[type="submit"], .mv-btn, .mv-toggle, .mv-checkbox-box, .mv-morph-btn, .mv-page-btn, .mv-mini-btn'
    )
  );
}

function applyPreviewTheme() {
  const activeAnim = getAllAnimations().find((anim) => anim.id === state.activeId);
  const background = activeAnim?.isCustom
    ? (activeAnim.background || state.theme.background || DEFAULT_THEME.background)
    : (state.theme.background || DEFAULT_THEME.background);
  const text = readableTextColor(background);

  document.documentElement.style.setProperty("--mv-preview-bg", background);
  document.documentElement.style.setProperty("--mv-preview-text", text);

  els.previewBgInput.value = background;
  els.previewStage.style.setProperty("--mv-preview-bg", background);
  els.previewStage.style.setProperty("--mv-preview-text", text);
  els.previewStage.style.color = text;

  const customFrame = els.previewStage.querySelector(".custom-iframe-stage");
  if (customFrame) {
    const customAnim = getAllAnimations().find((a) => a.id === state.activeId);
    customFrame.srcdoc = buildSandboxDoc(customAnim?.html || "", customAnim?.css || "", {
      background,
    });
  }
}

els.previewBgInput.addEventListener("input", (event) => {
  const activeAnim = getAllAnimations().find((anim) => anim.id === state.activeId);
  if (activeAnim?.isCustom) {
    state.custom = state.custom.map((anim) =>
      anim.id === activeAnim.id ? { ...anim, background: event.target.value } : anim
    );
    saveJson(STORAGE_CUSTOM, state.custom);
  } else {
    state.theme.background = event.target.value;
    saveJson(STORAGE_THEME, state.theme);
  }
  applyPreviewTheme();
});

els.resetThemeBtn.addEventListener("click", () => {
  const activeAnim = getAllAnimations().find((anim) => anim.id === state.activeId);
  if (activeAnim?.isCustom) {
    state.custom = state.custom.map((anim) =>
      anim.id === activeAnim.id
        ? { ...anim, background: DEFAULT_THEME.background }
        : anim
    );
    saveJson(STORAGE_CUSTOM, state.custom);
  } else {
    state.theme = { ...DEFAULT_THEME };
    saveJson(STORAGE_THEME, state.theme);
  }
  applyPreviewTheme();
  showToast("Fondo restablecido");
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
    background: els.formBackgroundColor.value,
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
          background: String(item.background || state.theme.background || DEFAULT_THEME.background),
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
applyPreviewTheme();
renderAll();
observePreviewEmojis();
