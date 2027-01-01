const pendingUiverseCode = new Map();

function getLoadedUiverseCode(component) {
  const category = component.sourceCategory || component.category;
  return window.UIVERSE_CODE_BY_CATEGORY?.[category]?.[component.id];
}

function loadUiverseCode(component) {
  const cached = getLoadedUiverseCode(component);
  if (cached) return Promise.resolve(cached);

  const category = component.sourceCategory || component.category;
  let pending = pendingUiverseCode.get(category);
  if (!pending) {
    pending = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `js/uiverse-code/${encodeURIComponent(category)}.js`;
      script.onload = () => {
        const bundle = window.UIVERSE_CODE_BY_CATEGORY?.[category];
        if (!bundle) {
          reject(new Error(`No se cargó el código de la categoría ${category}.`));
          return;
        }
        resolve(bundle);
      };
      script.onerror = () => reject(new Error(`No se pudo cargar el código de la categoría ${category}.`));
      document.head.appendChild(script);
    });
    pendingUiverseCode.set(category, pending);
    pending.catch(() => pendingUiverseCode.delete(category));
  }

  return pending.then((bundle) => {
    const code = bundle[component.id];
    if (!code) throw new Error(`No se encontró el código para ${component.id}.`);
    return code;
  });
}
