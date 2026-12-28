/* Creación, edición y vista previa de animaciones propias. */

/* Modal CRUD */
function updateSandboxPreview() {
  els.sandboxFrame.srcdoc = buildSandboxDoc(
    els.formHtml.value,
    els.formCss.value,
    {
      background: els.formBackgroundColor.value,
    }
  );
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
  els.formBackgroundColor.value = animToEdit?.background || state.theme.background || DEFAULT_THEME.background;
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

els.formBackgroundColor.addEventListener("input", updateSandboxPreview);
