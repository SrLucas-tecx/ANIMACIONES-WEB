/* =========================================================
   TANDA 16 — 30 Componentes UX/UI (Ventanas, Transiciones, Bloques)
   ========================================================= */
const TANDA_16_UIUX = [
  /* --- A. VENTANAS & SUPERFICIES UX (8) --- */
  {
    id: "ux-win-mac", title: "Ventana OS Glassmorphism", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-win-mac"><div class="t16-win-bar"><i></i><i></i><i></i><span>App.tsx</span></div><div class="t16-win-body"><div class="t16-line w60"></div><div class="t16-line w85"></div><div class="t16-line w45"></div></div></div></div>`
  },
  {
    id: "ux-modal-zoom", title: "Modal Pop Zoom", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-backdrop"><div class="t16-modal"><h4>Confirmar cambio</h4><p>Se guardarán los ajustes actuales.</p><div class="t16-modal-acts"><span>Cancelar</span><span class="ok">Guardar</span></div></div></div></div>`
  },
  {
    id: "ux-drawer-left", title: "Drawer Lateral Slide", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-drawer-bg">CONTENIDO</div><div class="t16-drawer"><strong>MENÚ</strong><span class="on">Inicio</span><span>Proyectos</span><span>Ajustes</span></div></div>`
  },
  {
    id: "ux-sheet-bottom", title: "Bottom Sheet Móvil", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-sheet"><span class="t16-handle"></span><strong>Compartir archivo</strong><div class="t16-sheet-row"><i></i><i></i><i></i></div></div></div>`
  },
  {
    id: "ux-cmd-palette", title: "Command Palette (⌘K)", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-cmd"><div class="t16-cmd-in"><span>Buscar comando...</span><kbd>⌘K</kbd></div><div class="t16-cmd-list"><span class="sel">Nuevo archivo <b>↵</b></span><span>Cambiar tema</span><span>Exportar CSS</span></div></div></div>`
  },
  {
    id: "ux-popover-card", title: "Popover Contextual", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-pop-wrap"><div class="t16-pop-btn">Opciones ▾</div><div class="t16-popover"><span>Duplicar</span><span>Copiar código</span><span>Eliminar</span></div></div></div>`
  },
  {
    id: "ux-toast-stack", title: "Stack de Toasts", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-toasts"><div class="t16-toast">✓ Código copiado</div><div class="t16-toast info">↻ Guardado local</div></div></div>`
  },
  {
    id: "ux-window-min", title: "Ventana Minimizar / Dock", category: "Ventanas UX", theme: "uiux", section: "ui", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-win-min"><div class="t16-win-bar"><i></i><i></i><i></i></div><div class="t16-win-body"><div class="t16-line w60"></div><div class="t16-line w85"></div></div></div><div class="t16-dock"><i></i><i class="app"></i><i></i></div></div>`
  },

  /* --- B. ANIMACIONES DE TRANSICIÓN (12) --- */
  {
    id: "ux-tr-curtain", title: "Cortina Wipe Horizontal", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-scene t16-a">VISTA A</div><div class="t16-scene t16-b t16-tr-curtain">VISTA B</div></div>`
  },
  {
    id: "ux-tr-split", title: "Split Doors", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-scene t16-a">VISTA A</div><div class="t16-scene t16-b t16-split-b">VISTA B</div><div class="t16-door-t"></div><div class="t16-door-b"></div></div>`
  },
  {
    id: "ux-tr-iris", title: "Iris Circle Reveal", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-scene t16-a">ORIGEN</div><div class="t16-scene t16-b t16-tr-iris">DESTINO</div></div>`
  },
  {
    id: "ux-tr-diagonal", title: "Barrido Diagonal Slash", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-scene t16-a">ESCENA 1</div><div class="t16-scene t16-b t16-tr-diag">ESCENA 2</div></div>`
  },
  {
    id: "ux-tr-blinds", title: "Persianas Venecianas", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-scene t16-a">CAMBIO</div><div class="t16-blinds"><i></i><i></i><i></i><i></i><i></i></div></div>`
  },
  {
    id: "ux-tr-flip3d", title: "Flip 3D Página", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-flip-stage"><div class="t16-flip-inner"><div class="t16-flip-face t16-a">FRENTE</div><div class="t16-flip-face t16-b back">REVERSO</div></div></div></div>`
  },
  {
    id: "ux-tr-push", title: "Slide Push (App Router)", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-scene t16-a t16-push-a">RUTA /1</div><div class="t16-scene t16-b t16-push-b">RUTA /2</div></div>`
  },
  {
    id: "ux-tr-zoom", title: "Zoom Depth Transition", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-scene t16-a t16-zoom-a">CAPA 1</div><div class="t16-scene t16-b t16-zoom-b">CAPA 2</div></div>`
  },
  {
    id: "ux-tr-tabs", title: "Indicador Tabs Deslizante", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-tabs-wrap"><div class="t16-tabs-head"><div class="t16-tab-pill"></div><span>UI</span><span>FX</span><span>CSS</span></div><div class="t16-tabs-body"><div class="t16-tab-pane">Componentes UI</div><div class="t16-tab-pane p2">Transiciones FX</div><div class="t16-tab-pane p3">Código limpio</div></div></div></div>`
  },
  {
    id: "ux-tr-tiles", title: "Transición Mosaico (Grid Wipe)", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-tiles"><i style="--d:0"></i><i style="--d:1"></i><i style="--d:2"></i><i style="--d:3"></i><i style="--d:1"></i><i style="--d:2"></i><i style="--d:3"></i><i style="--d:4"></i><i style="--d:2"></i><i style="--d:3"></i><i style="--d:4"></i><i style="--d:5"></i></div></div>`
  },
  {
    id: "ux-tr-blur", title: "Cross-Dissolve Blur", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-scene t16-a t16-blur-a">ALPHA</div><div class="t16-scene t16-b t16-blur-b">BETA</div></div>`
  },
  {
    id: "ux-tr-corner", title: "Corner Polygon Reveal", category: "Transiciones", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-scene t16-a">BASE</div><div class="t16-scene t16-b t16-tr-corner">REVEAL</div></div>`
  },

  /* --- C. ANIMACIONES Y COMPONENTES DE BLOQUES (10) --- */
  {
    id: "ux-blk-bento", title: "Bento Grid Stagger", category: "Bloques UI", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-bento"><i></i><i></i><i></i><i></i></div></div>`
  },
  {
    id: "ux-blk-skeleton", title: "Skeleton Shimmer Block", category: "Bloques UI", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-skel"><div class="t16-skel-row"><div class="t16-sk av"></div><div style="flex:1;display:grid;gap:6px"><div class="t16-sk ln"></div><div class="t16-sk ln sm"></div></div></div><div class="t16-sk card"></div></div></div>`
  },
  {
    id: "ux-blk-accordion", title: "Bloque Acordeón Fluido", category: "Bloques UI", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-acc"><div class="t16-acc-head"><span>¿Qué incluye?</span><i>▾</i></div><div class="t16-acc-body">Animaciones GPU limpias listas para copiar y pegar.</div></div></div>`
  },
  {
    id: "ux-blk-masonry", title: "Masonry Cascade Blocks", category: "Bloques UI", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-masonry"><div><i class="tall"></i><i></i></div><div><i></i><i class="cyan"></i></div><div><i class="tall"></i><i></i></div></div></div>`
  },
  {
    id: "ux-blk-kanban", title: "Bloque Kanban Move", category: "Bloques UI", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-kanban"><div class="t16-kcol">TO DO</div><div class="t16-kcol">DONE</div><div class="t16-ktask">Diseñar UI</div></div></div>`
  },
  {
    id: "ux-blk-reveal", title: "Bloque Mask Reveal", category: "Bloques UI", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-reveal"><small>MÓDULO 01</small><h4>+148%</h4></div></div>`
  },
  {
    id: "ux-blk-stack", title: "Stack de Bloques 3D", category: "Bloques UI", theme: "uiux", section: "anim", tech: "CSS", pro: true,
    html: `<div class="t16-box"><div class="t16-stack"><i>BLOQUE 1</i><i>BLOQUE 2</i><i>BLOQUE 3</i></div></div>`
  },
  {
    id: "ux-blk-stepper", title: "Bloque Pasos (Stepper)", category: "Bloques UI", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-stepper"><b>1</b><b>2</b><b>3</b></div></div>`
  },
  {
    id: "ux-blk-wave", title: "Bloques Flip Ola", category: "Bloques UI", theme: "uiux", section: "anim", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-wave"><i></i><i></i><i></i><i></i><i></i></div></div>`
  },
  {
    id: "ux-blk-spotlight", title: "Bloque Spotlight Grid", category: "Bloques UI", theme: "uiux", section: "ui", tech: "CSS", pro: false,
    html: `<div class="t16-box"><div class="t16-spot"><b>API</b><b>UI</b><b>FX</b><b>DOCS</b></div></div>`
  }
];

const TANDA_16_STYLESHEET = Array.from(document.styleSheets).find(
  (sheet) => sheet.href && sheet.href.endsWith("/css/animations/tanda-16.css")
);

if (!TANDA_16_STYLESHEET) {
  throw new Error("No se pudo cargar css/animations/tanda-16.css");
}

function getTanda16Css(html) {
  const classNames = new Set();
  for (const classAttribute of html.matchAll(/\bclass="([^"]+)"/g)) {
    classAttribute[1].split(/\s+/).forEach((className) => classNames.add(className));
  }

  const matchedRules = [];
  const keyframeRules = [];

  function collectRules(rules) {
    const selected = [];

    for (const rule of rules) {
      if (rule.type === CSSRule.KEYFRAMES_RULE) {
        keyframeRules.push(rule);
      } else if (rule.type === CSSRule.STYLE_RULE) {
        const selectorClasses = rule.selectorText.match(/\.([\w-]+)/g) || [];
        if (selectorClasses.some((className) => classNames.has(className.slice(1)))) {
          matchedRules.push(rule);
          selected.push(rule.cssText);
        }
      } else if (rule.type === CSSRule.MEDIA_RULE) {
        const nestedRules = collectRules(rule.cssRules);
        if (nestedRules) {
          selected.push(`@media ${rule.conditionText} {\n${nestedRules}\n}`);
        }
      }
    }

    return selected.join("\n");
  }

  const styles = collectRules(TANDA_16_STYLESHEET.cssRules);
  const animations = matchedRules
    .map((rule) => `${rule.style.getPropertyValue("animation")} ${rule.style.getPropertyValue("animation-name")}`)
    .join(" ");
  const keyframes = keyframeRules
    .filter((rule) => new RegExp(`\\b${rule.name}\\b`).test(animations))
    .map((rule) => rule.cssText);

  return [styles, ...keyframes].filter(Boolean).join("\n\n");
}

BUILTIN_ANIMATIONS.push(
  ...TANDA_16_UIUX.map((item) => ({
    ...item,
    preview: item.html,
    css: getTanda16Css(item.html),
    hook: "none",
  }))
);
