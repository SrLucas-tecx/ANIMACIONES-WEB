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
