/* Temas de MotionVault. Una animación puede estar en varios.
   byCategory asigna categorías completas; ids suma animaciones sueltas. */
const THEMES = {
  finanzas: { name: "Finanzas", ids: "animated-counter-roll table-sort-reorder ax-bars ax-line ax-donut success-check t2-otp progress-ring-circular" },
  ecommerce: { name: "E-commerce", ids: "heart-like-burst rating-stars carousel copy-to-clipboard t4-bookmark t2-compare toast-open-close success-check" },
  salud: { name: "Salud", ids: "ax-breath progress-ring-circular pulse-radar-badge ax-line toggle date-picker" },
  educacion: { name: "Educación", ids: "stepper-progress accordion checkbox-check flip-card-3d t2-highlight scroll-progress-bar" },
  gaming: { name: "Gaming", ids: "3d-tilt-card border-beam-glow t3-neon t7-konami t7-invader t7-sword" },
  social: { name: "Redes sociales", ids: "heart-like-burst notification-bell-ring skeleton-loader-reveal ax-typing carousel floating-action-menu" },
  comida: { name: "Comida", ids: "t7-potion rating-stars carousel toast-open-close list-row-enter-exit" },
  viajes: { name: "Viajes", ids: "date-picker parallax-depth-stack ax-kenburns carousel t2-parallax" },
  multimedia: { name: "Música y video", ids: "t3-eq icon-swap magnetic-slider t2-range carousel" },
  dashboards: { name: "Dashboards y SaaS", ids: "sidebar-collapse table-sort-reorder command-palette-reveal tabs-sliding ax-bars ax-donut ax-heat skeleton-loader-reveal" },
  productividad: { name: "Productividad", ids: "to-do-reorder command-palette-reveal checkbox-check dropdown-menu-morph t2-chips t4-strike" },
  portafolios: { name: "Portafolios", ids: "text-split-reveal spotlight-hover-card 3d-tilt-card magnetic-button t2-cursor ax-marquee" },
  landing: { name: "Landing pages", ids: "pro-gradient-text glowing-cta-shimmer text-split-reveal ax-marquee ax-aurora t2-sscale" },
  movil: { name: "Apps móviles", ids: "t7-sheet floating-action-menu t7-swipe toggle segmented-theme-pill toast-open-close" },
  formularios: { name: "Formularios y registro", byCategory: ["Inputs"] },
  cargas: { name: "Cargas y estados", byCategory: ["Loaders"], ids: "error-state-shake success-check" },
  fondos: { name: "Fondos", byCategory: ["Fondos"] },
  mouse: { name: "Mouse", byCategory: ["Mouse"] },
  divertidas: { name: "Divertidas y Easter eggs", byCategory: ["Divertidas", "Easter Eggs"] },
  pixel: { name: "Pixel art", byCategory: ["Pixel Art"] },
};
for (const t of Object.values(THEMES)) t.set = new Set((t.ids || "").split(" ").filter(Boolean));

const inTheme = (a, t) => t.set.has(a.id) || Boolean(t.byCategory?.includes(a.category));

(() => {
  const requested = new URLSearchParams(location.search).get("tema");
  state.theme = Object.hasOwn(THEMES, requested) ? requested : "all";

  const baseFilter = getFilteredAnimations;
  getFilteredAnimations = () =>
    baseFilter().filter((a) => state.theme === "all" || inTheme(a, THEMES[state.theme]));

  const select = document.querySelector("#themeSelect");
  const all = getAllAnimations();
  for (const [key, t] of Object.entries(THEMES)) {
    select.add(new Option(`${t.name} (${all.filter((a) => inTheme(a, t)).length})`, key));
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
