/* =========================================================
   WEB TYPES — 20 Colecciones curadas (Animaciones + UX/UI)
   Agrupa IDs exactos + reglas automáticas para tandas base
   ========================================================= */
const WEB_TYPES = [
  {
    id: "negocios",
    label: "Negocios",
    emoji: "💼",
    color: "#3b82f6",
    idea: "Estructura corporativa limpia, jerarquía clara y micro-transiciones discretas que transmitan confianza.",
    combo: "Hero: Mask Reveal · Servicios: Bento Grid · FAQ: Acordeón · Cierre: Modal Zoom",
    recommendedIds: ["ux-blk-bento", "ux-blk-reveal", "ux-modal-zoom", "ux-blk-accordion", "ux-blk-stepper", "ux-tr-blur", "ux-toast-stack", "ux-popover-card"],
    matchCategories: ["Botones", "Layout", "Inputs", "Feedback"],
    matchKeywords: /card|btn|hover|focus|pricing|stat|hero|menu|faq|cta/i
  },
  {
    id: "eventos",
    label: "Eventos",
    emoji: "🎟️",
    color: "#f43f5e",
    idea: "Impacto inmediato para festivales, conciertos y congresos: luces neón, cambios de escena con energía y validación tipo QR.",
    combo: "Portada: Neon Flicker · Escena: Diagonal Slash · Acceso: Laser Scanner · Móvil: Bottom Sheet",
    recommendedIds: ["neon-flicker", "neon-equalizer", "ux-tr-diagonal", "ux-tr-iris", "ux-tr-tiles", "neon-laser-scan", "ux-sheet-bottom", "ux-toast-stack"],
    matchCategories: ["Texto", "Pro FX", "Fondos"],
    matchKeywords: /ticket|count|timer|pulse|glow|neon|party|confetti|laser|spotlight|date/i
  },
  {
    id: "org-eventos",
    label: "Organización de eventos",
    emoji: "📋",
    color: "#ec4899",
    idea: "Enfoque operativo para agencias y planners: flujos de tareas, agenda por pestañas, confirmaciones RSVP y paneles ágiles.",
    combo: "Logística: Kanban Move · Alta: Stepper · Menú: Drawer Lateral · Atajos: ⌘K",
    recommendedIds: ["ux-blk-kanban", "ux-blk-stepper", "ux-drawer-left", "ux-cmd-palette", "ux-modal-zoom", "ux-blk-accordion", "ux-tr-tabs", "ux-toast-stack"],
    matchCategories: ["Navegación", "Layout", "Feedback", "Inputs"],
    matchKeywords: /calendar|schedule|step|task|check|form|rsvp|modal|drawer|tab|list/i
  },
  {
    id: "inventarios",
    label: "Inventarios",
    emoji: "📦",
    color: "#14b8a6",
    idea: "Velocidad y legibilidad para stock, almacenes y ERP: escaneo visual, skeletons mientras cargan tablas y alertas instantáneas.",
    combo: "Escaneo: Laser Scanner · Búsqueda: ⌘K · Estados: Kanban / Tabs · Avisos: Toasts",
    recommendedIds: ["neon-laser-scan", "ux-cmd-palette", "ux-drawer-left", "ux-blk-skeleton", "ux-blk-kanban", "ux-toast-stack", "ux-tr-tabs", "ux-popover-card"],
    matchCategories: ["Inputs", "Loaders", "Feedback", "Navegación"],
    matchKeywords: /scan|load|bar|search|filter|table|status|badge|progress|sync|edge/i
  },
  {
    id: "ecommerce",
    label: "Tienda online",
    emoji: "🛍️",
    color: "#f59e0b",
    idea: "Experiencia de compra rápida: catálogo en mosaico, carrito en drawer lateral y checkout guiado sin distracciones.",
    combo: "Catálogo: Masonry · Carrito: Drawer / Bottom Sheet · Checkout: Stepper · Confirmación: Toast",
    recommendedIds: ["ux-drawer-left", "ux-sheet-bottom", "ux-blk-bento", "ux-blk-masonry", "ux-tr-zoom", "ux-tr-tabs", "ux-toast-stack", "ux-blk-stepper"],
    matchCategories: ["Botones", "Layout", "Feedback", "Navegación"],
    matchKeywords: /cart|shop|buy|price|badge|slider|gallery|zoom|toast|heart|like/i
  },
  {
    id: "portafolios",
    label: "Portafolios y agencias",
    emoji: "🎨",
    color: "#a855f7",
    idea: "Narrativa visual con carácter: transiciones de pantalla completas y proyectos mostrados en bloques escalonados o ventanas.",
    combo: "Cambios: Cortina / Split Doors · Obras: Masonry + Mask Reveal · Detalle: Ventana OS",
    recommendedIds: ["ux-tr-curtain", "ux-tr-split", "ux-tr-diagonal", "ux-tr-corner", "ux-blk-reveal", "ux-blk-masonry", "ux-blk-stack", "ux-win-mac"],
    matchCategories: ["Pro FX", "Texto", "Fondos"],
    matchKeywords: /reveal|mask|clip|curtain|text|scroll|tilt|glass|morph|parallax|fun/i
  },
  {
    id: "saas",
    label: "SaaS y Dashboards",
    emoji: "⚡",
    color: "#6366f1",
    idea: "Interfaz estilo aplicación de escritorio: navegación sin recargas bruscas, paleta de comandos y estados de carga pulidos.",
    combo: "Navegación: ⌘K + Slide Push · Métricas: Bento Grid · Espera: Skeleton · UI: Ventana Minimizar",
    recommendedIds: ["ux-cmd-palette", "ux-win-mac", "ux-window-min", "ux-blk-skeleton", "ux-blk-bento", "ux-blk-kanban", "ux-tr-push", "ux-blk-spotlight"],
    matchCategories: ["Layout", "Navegación", "Inputs", "Loaders"],
    matchKeywords: /skeleton|modal|tab|toggle|switch|cmd|search|input|dropdown|menu/i
  },
  {
    id: "restaurantes",
    label: "Restaurantes y cafeterías",
    emoji: "🍽️",
    color: "#fb923c",
    idea: "Estética cálida y táctil: tarjetas apiladas para platillos del día, menú móvil deslizable y transiciones suaves.",
    combo: "Especiales: Stack 3D / Flip · Menú móvil: Bottom Sheet · Reservas: Modal · Detalle: Campfire",
    recommendedIds: ["ux-blk-stack", "ux-tr-flip3d", "ux-sheet-bottom", "ux-blk-masonry", "ux-tr-blur", "ux-modal-zoom", "px-apple", "px-campfire"],
    matchCategories: ["Texto", "Botones", "Layout"],
    matchKeywords: /card|menu|flip|slide|fade|float|warm|steam|fire|food|book/i
  },
  {
    id: "salud",
    label: "Salud y clínicas",
    emoji: "🩺",
    color: "#22c55e",
    idea: "Movimientos calmados y predecibles (sin flashes). Ideal para agendar citas, consultar especialidades y transmitir seguridad.",
    combo: "Citas: Stepper · Dudas: Acordeón · Transición: Cross-Dissolve Blur · Ícono: Heart / Cross",
    recommendedIds: ["ux-blk-stepper", "ux-blk-accordion", "ux-tr-blur", "ux-blk-skeleton", "ux-popover-card", "ux-toast-stack", "px-heart-beat", "px-retro-cross"],
    matchCategories: ["Feedback", "Inputs", "Loaders"],
    matchKeywords: /pulse|breath|heart|cross|check|step|calm|fade|soft|form|bar/i
  },
  {
    id: "educacion",
    label: "Educación y cursos",
    emoji: "🎓",
    color: "#0ea5e9",
    idea: "Sensación constante de avance: temario plegable, tarjetas de repaso 3D y pequeños premios visuales al completar módulos.",
    combo: "Lecciones: Acordeón + Tabs · Repaso: Flip 3D · Progreso: Stepper / Loading Bar · Logro: Trophy",
    recommendedIds: ["ux-blk-stepper", "ux-blk-accordion", "ux-tr-tabs", "ux-tr-flip3d", "ux-blk-kanban", "px-trophy", "px-retro-star", "px-loading-bar"],
    matchCategories: ["Navegación", "Feedback", "Layout"],
    matchKeywords: /step|progress|bar|flip|quiz|card|accordion|check|star|badge|load/i
  },
  {
    id: "inmobiliaria",
    label: "Inmobiliaria y arquitectura",
    emoji: "🏛️",
    color: "#94a3b8",
    idea: "Minimalismo geométrico para lucir fotografía arquitectónica: cortinas, persianas elegantes y galerías de gran respiro.",
    combo: "Galería: Persianas + Cortina Wipe · Catálogo: Masonry · Ficha: Zoom Depth + Modal",
    recommendedIds: ["ux-tr-blinds", "ux-tr-curtain", "ux-tr-split", "ux-tr-zoom", "ux-blk-masonry", "ux-blk-reveal", "ux-modal-zoom", "ux-blk-spotlight"],
    matchCategories: ["Layout", "Fondos", "Texto"],
    matchKeywords: /zoom|curtain|split|reveal|gallery|photo|slide|grid|map|fade/i
  },
  {
    id: "gaming",
    label: "Gaming y retro",
    emoji: "🎮",
    color: "#facc15",
    idea: "Estética arcade e indie moderna: sprites pixel art con sombreado real, estética CRT/glitch y barras de carga por bloques.",
    combo: "Fondo: Synthwave Grid / CRT · Títulos: Glitch · UI: Pixel Loader + Loot Chest · Iconos: Sprites HD",
    recommendedIds: ["px-heart-beat", "px-coin-spin", "px-invader", "px-sword", "px-potion", "px-chest", "px-loading-bar", "px-gamepad", "cp-glitch", "cp-crt", "neon-synthwave-grid"],
    matchCategories: ["Pixel Art", "Cyberpunk", "Pro FX"],
    matchKeywords: /pixel|pix|retro|dvd|glitch|crt|neon|game|level|score|rpg|cyber/i
  },
  {
    id: "musica",
    label: "Música y streaming",
    emoji: "🎧",
    color: "#8b5cf6",
    idea: "Visuales que siguen el pulso del sonido: barras ecualizadoras, ondas expansivas y paneles persistentes tipo reproductor.",
    combo: "Reproductor: Ventana Minimizar / Bottom Sheet · FX: Ecualizador + Sonar · Ritmo: Flip Ola",
    recommendedIds: ["neon-equalizer", "neon-sonar", "neon-border-run", "ux-blk-wave", "ux-sheet-bottom", "ux-window-min", "ux-tr-blur", "neon-synthwave-grid"],
    matchCategories: ["Fondos", "Pro FX", "Iconos"],
    matchKeywords: /eq|wave|audio|music|beat|pulse|ring|sonar|play|spin|glow/i
  },
  {
    id: "editorial",
    label: "Noticias y editorial",
    emoji: "📰",
    color: "#e2e8f0",
    idea: "Ritmo ágil de lectura: portada bento para destacadas, carga sin saltos y menús laterales rápidos entre secciones.",
    combo: "Portada: Bento + Masonry · Carga: Skeleton · Secciones: Drawer + Tabs · Extras: Popover",
    recommendedIds: ["ux-blk-skeleton", "ux-tr-tabs", "ux-blk-bento", "ux-blk-masonry", "ux-blk-reveal", "ux-tr-push", "ux-drawer-left", "ux-popover-card"],
    matchCategories: ["Texto", "Layout", "Navegación"],
    matchKeywords: /text|type|read|scroll|fade|line|skeleton|tab|menu|article/i
  },
  {
    id: "turismo",
    label: "Turismo y hoteles",
    emoji: "✈️",
    color: "#06b6d4",
    idea: "Transiciones cinematográficas para destinos: apertura circular tipo lente, tarjetas apiladas y reserva en pocos pasos.",
    combo: "Destinos: Iris Reveal + Zoom Depth · Tours: Stack 3D · Reserva: Stepper / Bottom Sheet",
    recommendedIds: ["ux-tr-iris", "ux-tr-zoom", "ux-blk-stack", "ux-blk-stepper", "ux-tr-curtain", "ux-sheet-bottom", "px-sun", "px-moon"],
    matchCategories: ["Fondos", "Layout", "Botones"],
    matchKeywords: /parallax|slide|zoom|flip|map|pin|sun|plane|wave|book|step/i
  },
  {
    id: "fitness",
    label: "Fitness y deportes",
    emoji: "🔥",
    color: "#ef4444",
    idea: "Cortes rápidos y contraste alto para transmitir intensidad, metas diarias y cronómetros activos.",
    combo: "Transición: Diagonal Slash · Rutinas: Stepper · Timer: Dual Ring · CTA: Neon Pulse",
    recommendedIds: ["ux-tr-diagonal", "ux-blk-wave", "neon-dual-ring", "neon-btn-pulse", "ux-blk-stepper", "px-bolt", "px-trophy", "ux-blk-reveal"],
    matchCategories: ["Pro FX", "Botones", "Loaders"],
    matchKeywords: /pulse|speed|ring|bar|timer|bounce|shake|flash|power|bold/i
  },
  {
    id: "fintech",
    label: "Finanzas y fintech",
    emoji: "💳",
    color: "#10b981",
    idea: "Control y precisión: bloques numéricos que se revelan con barrido limpio, accesos rápidos seguros y feedback inmediato.",
    combo: "Métricas: Bento + Mask Reveal · Control: ⌘K · Seguridad: Laser Scan · Confirmación: Toast",
    recommendedIds: ["ux-blk-bento", "ux-blk-reveal", "ux-blk-spotlight", "ux-cmd-palette", "ux-modal-zoom", "ux-blk-skeleton", "neon-laser-scan", "ux-toast-stack"],
    matchCategories: ["Inputs", "Layout", "Feedback", "Botones"],
    matchKeywords: /chart|graph|num|count|coin|lock|check|card|scan|shield|focus/i
  },
  {
    id: "app-tech",
    label: "App / Producto tech",
    emoji: "🚀",
    color: "#22d3ee",
    idea: "Presentación moderna de producto digital: mockups flotantes tipo sistema operativo, bordes luminosos y transiciones en mosaico.",
    combo: "Demo: Ventana OS + Minimizar · Hero: Border Glow / HUD · Cambio: Grid Wipe + Slide Push",
    recommendedIds: ["ux-win-mac", "ux-window-min", "ux-tr-push", "ux-tr-tiles", "neon-border-run", "cp-hud", "cp-input", "ux-blk-spotlight"],
    matchCategories: ["Pro FX", "Cyberpunk", "Loaders"],
    matchKeywords: /3d|glass|blur|hud|border|glow|morph|scale|swap|ring|radar/i
  },
  {
    id: "ongs",
    label: "ONGs e institucional",
    emoji: "🌱",
    color: "#34d399",
    idea: "Transparencia, empatía y accesibilidad: navegación predecible, respuestas desplegables y donaciones en pasos claros.",
    combo: "Impacto: Mask Reveal · Donar: Stepper · Transparencia: Acordeón · Ayuda: Drawer + Toast",
    recommendedIds: ["ux-blk-stepper", "ux-blk-accordion", "ux-blk-reveal", "ux-drawer-left", "ux-modal-zoom", "ux-toast-stack", "ux-tr-blur", "px-heart-beat"],
    matchCategories: ["Navegación", "Feedback", "Layout", "Inputs"],
    matchKeywords: /help|faq|form|step|check|heart|info|focus|menu|alert|banner/i
  },
  {
    id: "moda-belleza",
    label: "Moda y belleza",
    emoji: "💄",
    color: "#ec4899",
    idea: "Una experiencia editorial y aspiracional: fotografía protagonista, fichas de producto limpias y compras sencillas desde cualquier dispositivo.",
    combo: "Catálogo: Bento / Masonry · Producto: Tarjeta de producto · Colección: Reveal · Compra móvil: Bottom Sheet · Confirmación: Toast",
    recommendedIds: ["ui-producto", "ux-blk-masonry", "ux-blk-reveal", "glassmorphism-modal", "ux-tr-tiles", "ux-modal-zoom", "ux-sheet-bottom", "t4-bookmark"],
    matchCategories: ["UI · Recuadros", "Layout", "Botones", "Texto"],
    matchKeywords: /fashion|beauty|makeup|product|skin|perfume|dress|jewelry|clothes|moda|belleza|style|look|shop|cart|collection|cosmetic|ropa|joya|maquillaje/i
  }
];

function getWebTypeById(id) {
  return WEB_TYPES.find((w) => w.id === id) || null;
}

/**
 * Clasifica automáticamente cualquier animación (nuevas o tandas base)
 * sin tener que editar manualmente los archivos tanda-2..12.js
 */
function itemMatchesWebType(item, webTypeId) {
  if (!webTypeId || webTypeId === "all") return true;
  const wt = getWebTypeById(webTypeId);
  if (!wt) return true;

  if (Array.isArray(item.webTypes) && item.webTypes.includes(webTypeId)) return true;
  if (wt.recommendedIds.includes(item.id)) return true;
  if (wt.matchCategories.includes(item.category)) return true;

  const text = `${item.id || ""} ${item.title || ""} ${item.description || ""}`;
  return wt.matchKeywords ? wt.matchKeywords.test(text) : false;
}

/** Llena #webTypeSelect con los tipos disponibles y su contador real */
function syncWebTypeSelect(allItems) {
  const select = document.getElementById("webTypeSelect");
  if (!select) return;

  const current = state.webType || select.value || "all";
  select.innerHTML = `<option value="all">Todos los tipos de web (${WEB_TYPES.length})</option>`;

  WEB_TYPES.forEach((wt) => {
    const count = allItems.filter((it) => itemMatchesWebType(it, wt.id)).length;
    const opt = document.createElement("option");
    opt.value = wt.id;
    opt.textContent = `${wt.emoji} ${wt.label} (${count})`;
    select.appendChild(opt);
  });

  select.value = current;
}

/**
 * Pinta la tarjeta de "Receta de ideas" arriba de la galería o preview
 * cuando el usuario elige un tipo de web.
 */
function renderWebTypeBanner(webTypeId, allItems, onSelectItem) {
  const box = document.getElementById("webTypeBanner");
  if (!box) return;

  const wt = getWebTypeById(webTypeId);
  if (!wt) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }

  const featured = wt.recommendedIds
    .map((id) => allItems.find((it) => it.id === id))
    .filter(Boolean);

  const animCount = featured.filter((it) => (it.section || "anim") === "anim").length;
  const uiCount = featured.filter((it) => it.section === "ui").length;

  box.hidden = false;
  box.style.setProperty("--wt-color", wt.color);
  box.innerHTML = `
    <div class="wt-head">
      <div class="wt-title-wrap">
        <span class="wt-emoji">${wt.emoji}</span>
        <div>
          <h4>${wt.label}</h4>
          <p>${wt.idea}</p>
        </div>
      </div>
      <div class="wt-meta">
        <span>${animCount} Anim · ${uiCount} UI/UX</span>
        <button type="button" class="wt-clear" id="wtClearBtn">Ver todo</button>
      </div>
    </div>
    <div class="wt-combo"><strong>Receta sugerida:</strong> ${wt.combo}</div>
    <div class="wt-chips">
      ${featured.map((it) => `
        <button type="button" class="wt-chip ${it.section === "ui" ? "is-ui" : "is-anim"}" data-id="${it.id}">
          <span class="wt-dot"></span>${it.title}
        </button>
      `).join("")}
    </div>
  `;

  box.querySelector("#wtClearBtn")?.addEventListener("click", () => {
    const sel = document.getElementById("webTypeSelect");
    if (sel) {
      sel.value = "all";
      sel.dispatchEvent(new Event("change"));
    }
  });

  box.querySelectorAll(".wt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (typeof onSelectItem === "function") onSelectItem(chip.dataset.id);
    });
  });
}
