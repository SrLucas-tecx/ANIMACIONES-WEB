/* Temas de MotionVault. Una animación puede estar en varios.
   byCategory asigna categorías completas, match busca en el título
   e ids suma animaciones sueltas. */
const THEMES = {
  finanzas: { match: /chart|bar |donut|pie|gauge|counter|progress|success|otp|password|thermo|table/i, byCategory: ["UI · Tablas"], name: "Finanzas", ids: "animated-counter-roll table-sort-reorder ax-bars ax-line ax-donut success-check t2-otp progress-ring-circular" },
  ecommerce: { match: /card|button|rating|bookmark|cart|confetti/i, name: "E-commerce", byCategory: ["UI · Recuadros","Botones"], ids: "heart-like-burst rating-stars carousel copy-to-clipboard t4-bookmark t2-compare toast-open-close success-check" },
  salud: { match: /heart|breath|pulse|thermo|sonar|battery/i, name: "Salud", ids: "ax-breath progress-ring-circular pulse-radar-badge ax-line toggle date-picker" },
  educacion: { match: /step|letter|highlight|marker|progress|success/i, name: "Educación", ids: "stepper-progress accordion checkbox-check flip-card-3d t2-highlight scroll-progress-bar" },
  gaming: { match: /neon|glitch|3d|cube|confetti|arcade|retro|pixel|firework/i, name: "Gaming", ids: "3d-tilt-card border-beam-glow t3-neon t7-konami t7-invader t7-sword" },
  social: { match: /heart|like|trail|typing|bubble|tap /i, name: "Redes sociales", byCategory: ["Iconos"], ids: "heart-like-burst notification-bell-ring skeleton-loader-reveal ax-typing carousel floating-action-menu" },
  comida: { match: /taco|pizza|avocado|aguacate|cereza|dulce|apple|liquid|bubble|jelly|gooey|wave/i, name: "Comida", ids: "t7-potion rating-stars carousel toast-open-close list-row-enter-exit" },
  viajes: { match: /rocket|cohete|parallax|ocean|sunset|snow|rain|forest|galaxy|wave|cloud|stars/i, name: "Viajes", ids: "date-picker parallax-depth-stack ax-kenburns carousel t2-parallax" },
  multimedia: { match: /equalizer|overlay|hover$|reveal|carousel|range|filtro|grayscale|sepia|saturate|brightness/i, name: "Música y video", ids: "t3-eq icon-swap magnetic-slider t2-range carousel" },
  dashboards: { match: /focus|bar |spinner|chart|table|sidebar|menu|tabs|loader/i, name: "Dashboards y SaaS", byCategory: ["UI · Tablas","UI · Recuadros","UI · Navegación","UI · Ventanas","Navegación", "Feedback"], ids: "sidebar-collapse table-sort-reorder command-palette-reveal tabs-sliding ax-bars ax-donut ax-heat skeleton-loader-reveal" },
  productividad: { match: /focus|drag|list|task|strike|check|toggle|switch|search|sheet/i, name: "Productividad", ids: "to-do-reorder command-palette-reveal checkbox-check dropdown-menu-morph t2-chips t4-strike" },
  portafolios: { match: /letters|text|card|overlay|tilt|reveal|cursor|mouse/i, name: "Portafolios", byCategory: ["Layout", "Pro FX"], ids: "text-split-reveal spotlight-hover-card 3d-tilt-card magnetic-button t2-cursor ax-marquee" },
  landing: { match: /enter |entry| in$|flow|gradient|text|scroll|shine|meteor|aurora|border|glow|shadow/i, name: "Landing pages", byCategory: ["UI · Navegación","Layout", "Pro FX", "Texto"], ids: "pro-gradient-text glowing-cta-shimmer text-split-reveal ax-marquee ax-aurora t2-sscale" },
  movil: { match: /tap |swipe|sheet|spinner|dots|toggle|switch|icon|burger/i, name: "Apps móviles", byCategory: ["UI · Ventanas","Iconos", "Navegación"], ids: "t7-sheet floating-action-menu t7-swipe toggle segmented-theme-pill toast-open-close" },
  formularios: { name: "Formularios y registro", byCategory: ["UI · Formularios","Inputs"] },
  cargas: { name: "Cargas y estados", byCategory: ["Loaders"], ids: "error-state-shake success-check" },
  fondos: { name: "Fondos", byCategory: ["Fondos"] },
  mouse: { name: "Mouse", byCategory: ["Mouse"] },
  divertidas: { name: "Divertidas y Easter eggs", byCategory: ["Divertidas", "Easter Eggs"] },
  pixel: { name: "Pixel art", byCategory: ["Pixel Art"] },
  cyberpunk: { name: "Cyberpunk", byCategory: ["Cyberpunk"] },
  uiux: { name: "UX / UI Pack", byCategory: ["Ventanas UX", "Transiciones", "Bloques UI"] },
};
for (const t of Object.values(THEMES)) t.set = new Set((t.ids || "").split(" ").filter(Boolean));

const inTheme = (a, t, themeId) =>
  a.theme === themeId ||
  Boolean(Array.isArray(a.themes) && a.themes.includes(themeId)) ||
  t.set.has(a.id) ||
  Boolean(t.byCategory?.includes(a.category)) ||
  Boolean(t.match?.test(a.title));

(() => {
  const requested = new URLSearchParams(location.search).get("tema");
  state.theme = Object.hasOwn(THEMES, requested) ? requested : "all";

  const baseFilter = getFilteredAnimations;
  getFilteredAnimations = () =>
    baseFilter().filter((a) => state.theme === "all" || inTheme(a, THEMES[state.theme], state.theme));

  const select = document.querySelector("#themeSelect");
  const all = getAllAnimations();
  for (const [key, t] of Object.entries(THEMES)) {
    select.add(new Option(`${t.name} (${all.filter((a) => inTheme(a, t, key)).length})`, key));
  }
  select.value = state.theme;
  select.addEventListener("change", () => {
    state.theme = select.value;
    renderSidebar();
    if (state.view === "gallery") renderGallery();
  });

  if (state.theme !== "all") {
    state.activeId = getFilteredAnimations()[0]?.id || state.activeId;
    setView("gallery");
    renderAll();
  }
})();
