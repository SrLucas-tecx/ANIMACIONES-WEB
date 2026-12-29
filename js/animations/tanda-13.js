/* Tanda 13: ocho animaciones neón */
(() => {
  const BASE = `.t13-box {
  position: relative;
  overflow: hidden;
  width: 300px;
  height: 200px;
  border-radius: 14px;
  background: #09090d;
  color: #fff;
  display: grid;
  place-items: center;
  user-select: none;
}`;

  const animations = [
    {
      id: "neon-btn-pulse",
      title: "Neon Pulse Button",
      category: "Botones",
      section: "ui",
      pro: true,
      description: "Botón con borde neón cian y pulso luminoso continuo.",
      howTo: "Anima box-shadow en capas y usa transform al pasar el cursor.",
      inner: `<div class="t13-btn-pulse"><button>NEÓN</button></div>`,
      css: `.t13-btn-pulse button {
  padding: 13px 28px;
  border: 2px solid #22d3ee;
  border-radius: 10px;
  background: transparent;
  color: #67e8f9;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 0 12px #22d3ee66, inset 0 0 10px #22d3ee33;
  animation: t13Pulse 2s ease-in-out infinite alternate;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
}
.t13-btn-pulse button:hover {
  background: #22d3ee;
  color: #09090d;
  transform: translateY(-2px) scale(1.03);
}
@keyframes t13Pulse {
  to { box-shadow: 0 0 26px #22d3eecc, 0 0 54px #22d3ee55, inset 0 0 16px #22d3ee66; }
}`,
    },
    {
      id: "neon-flicker",
      title: "Neon Sign Flicker",
      category: "Texto",
      section: "anim",
      pro: false,
      description: "Letrero de neón rosa con parpadeo realista.",
      howTo: "Alterna opacity y text-shadow en keyframes irregulares para simular el gas neón.",
      inner: `<div class="t13-flicker"><h2>OPEN</h2></div>`,
      css: `.t13-flicker h2 {
  margin: 0;
  font-size: 46px;
  font-weight: 800;
  letter-spacing: 0.12em;
  color: #fdf2f8;
  text-shadow: 0 0 8px #f472b6, 0 0 22px #ec4899, 0 0 42px #db2777;
  animation: t13Flicker 3.2s infinite;
}
@keyframes t13Flicker {
  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% {
    opacity: 1;
    text-shadow: 0 0 8px #f472b6, 0 0 22px #ec4899, 0 0 42px #db2777;
  }
  20%, 24%, 55% {
    opacity: 0.35;
    text-shadow: none;
  }
}`,
    },
    {
      id: "neon-border-run",
      title: "Cyber Border Glow",
      category: "Pro FX",
      section: "anim",
      pro: true,
      description: "Tarjeta con borde neón giratorio en degradado cónico.",
      howTo: "Rota un pseudo-elemento con conic-gradient detrás de una tarjeta oscura.",
      inner: `<div class="t13-border-run"><div class="t13-border-card">CYBER</div></div>`,
      css: `.t13-border-run {
  background: #050508;
}
.t13-border-card {
  position: relative;
  z-index: 0;
  width: 210px;
  height: 120px;
  border-radius: 16px;
  background: #0f1016;
  display: grid;
  place-items: center;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: #a5f3fc;
  overflow: hidden;
}
.t13-border-card::before {
  content: "";
  position: absolute;
  inset: -40%;
  z-index: -2;
  background: conic-gradient(from 0deg, transparent 0 65%, #22d3ee 78%, #a855f7 88%, #f472b6 100%);
  animation: t13Spin 2.6s linear infinite;
}
.t13-border-card::after {
  content: "";
  position: absolute;
  inset: 2.5px;
  z-index: -1;
  border-radius: 13.5px;
  background: #0f1016;
}
@keyframes t13Spin {
  to { transform: rotate(360deg); }
}`,
    },
    {
      id: "neon-laser-scan",
      title: "Neon Laser Scanner",
      category: "Pro FX",
      section: "anim",
      pro: false,
      description: "Línea láser verde esmeralda escaneando un recuadro.",
      howTo: "Mueve el pseudo-elemento con transform para evitar cambios de layout.",
      inner: `<div class="t13-laser-wrap">SCANNING...</div>`,
      css: `.t13-laser-wrap {
  position: relative;
  width: 200px;
  height: 110px;
  border: 1px solid #34d39955;
  border-radius: 12px;
  background: linear-gradient(180deg, #064e3b22, #09090d);
  display: grid;
  place-items: center;
  font-family: var(--font-mono, monospace);
  font-size: 14px;
  color: #6ee7b7;
  overflow: hidden;
}
.t13-laser-wrap::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 3px;
  background: #34d399;
  box-shadow: 0 0 12px #34d399, 0 0 28px #10b981;
  animation: t13Scan 2.2s ease-in-out infinite alternate;
  will-change: transform;
}
@keyframes t13Scan {
  from { transform: translateY(0); }
  to { transform: translateY(107px); }
}`,
    },
    {
      id: "neon-dual-ring",
      title: "Neon Dual Ring Loader",
      category: "Loaders",
      section: "ui",
      pro: false,
      description: "Loader de doble anillo neón girando en sentidos opuestos.",
      howTo: "Combina dos bordes circulares con sombras luminosas y giros opuestos.",
      inner: `<div class="t13-dual-ring"><i></i><b></b></div>`,
      css: `.t13-dual-ring {
  position: relative;
  width: 72px;
  height: 72px;
}
.t13-dual-ring i,
.t13-dual-ring b {
  position: absolute;
  inset: 0;
  border: 4px solid transparent;
  border-radius: 50%;
}
.t13-dual-ring i {
  border-top-color: #22d3ee;
  border-bottom-color: #22d3ee;
  filter: drop-shadow(0 0 8px #22d3ee);
  animation: t13Spin 1.4s linear infinite;
}
.t13-dual-ring b {
  inset: 12px;
  border-left-color: #f472b6;
  border-right-color: #f472b6;
  filter: drop-shadow(0 0 8px #f472b6);
  animation: t13Spin 1s linear infinite reverse;
}`,
    },
    {
      id: "neon-sonar",
      title: "Neon Sonar Pulse",
      category: "Feedback",
      section: "anim",
      pro: false,
      description: "Ondas expansivas púrpura desde un núcleo brillante.",
      howTo: "Escala tres círculos y desvanece cada uno con un retraso escalonado.",
      inner: `<div class="t13-sonar"><span></span><i></i><i></i><i></i></div>`,
      css: `.t13-sonar {
  position: relative;
  width: 110px;
  height: 110px;
  display: grid;
  place-items: center;
}
.t13-sonar span {
  position: relative;
  z-index: 2;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #a855f7;
  box-shadow: 0 0 18px #a855f7;
}
.t13-sonar i {
  position: absolute;
  width: 24px;
  height: 24px;
  border: 2px solid #c084fc;
  border-radius: 50%;
  animation: t13Sonar 2s ease-out infinite;
  will-change: transform, opacity;
}
.t13-sonar i:nth-child(2) { animation-delay: 0.66s; }
.t13-sonar i:nth-child(3) { animation-delay: 1.32s; }
@keyframes t13Sonar {
  to { transform: scale(4.5); opacity: 0; }
}`,
    },
    {
      id: "neon-equalizer",
      title: "Neon Equalizer",
      category: "Loaders",
      section: "anim",
      pro: false,
      description: "Ecualizador de cinco barras neón animadas con scaleY.",
      howTo: "Anima scaleY desde el origen inferior y varía el tiempo de cada barra.",
      inner: `<div class="t13-eq"><i></i><i></i><i></i><i></i><i></i></div>`,
      css: `.t13-eq {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 64px;
}
.t13-eq i {
  width: 10px;
  height: 100%;
  border-radius: 999px;
  transform-origin: bottom center;
  background: linear-gradient(180deg, #f472b6, #a855f7, #22d3ee);
  box-shadow: 0 0 12px #a855f788;
  animation: t13Eq 0.9s ease-in-out infinite alternate;
  will-change: transform;
}
.t13-eq i:nth-child(2) { animation-delay: -0.2s; animation-duration: 0.7s; }
.t13-eq i:nth-child(3) { animation-delay: -0.5s; animation-duration: 1.1s; }
.t13-eq i:nth-child(4) { animation-delay: -0.1s; animation-duration: 0.6s; }
.t13-eq i:nth-child(5) { animation-delay: -0.4s; animation-duration: 0.95s; }
@keyframes t13Eq {
  from { transform: scaleY(0.18); }
  to { transform: scaleY(1); }
}`,
    },
    {
      id: "neon-synthwave-grid",
      title: "Synthwave Neon Grid",
      category: "Fondos",
      section: "anim",
      pro: true,
      description: "Cuadrícula retrofuturista en perspectiva 3D infinita.",
      howTo: "Rota la cuadrícula en perspectiva y traslada el patrón en Y.",
      inner: "",
      css: `.t13-grid {
  background: linear-gradient(180deg, #09090d 0%, #2e1065 55%, #831843 100%);
  perspective: 220px;
}
.t13-grid::before {
  content: "";
  position: absolute;
  left: -50%;
  right: -50%;
  bottom: -40%;
  height: 110%;
  background-image:
    linear-gradient(rgba(236, 72, 153, 0.55) 2px, transparent 2px),
    linear-gradient(90deg, rgba(34, 211, 238, 0.55) 2px, transparent 2px);
  background-size: 36px 36px;
  transform: rotateX(68deg);
  animation: t13GridMove 1.2s linear infinite;
}
@keyframes t13GridMove {
  from { transform: rotateX(68deg) translateY(0); }
  to { transform: rotateX(68deg) translateY(36px); }
}`,
    },
  ];

  animations.forEach((animation) => {
    const id = animation.id;
    const gridClass = id === "neon-synthwave-grid" ? " t13-grid" : "";
    const html = `<div class="t13-box${gridClass}">${animation.inner}</div>`;
    const css = `${BASE}\n${animation.css}`;
    const react = `export function Demo() {
  return (<><style>{${JSON.stringify(css)}}</style><div dangerouslySetInnerHTML={{ __html: ${JSON.stringify(html)} }} /></>);
}`;

    BUILTIN_ANIMATIONS.push({
      id,
      title: animation.title,
      category: animation.category,
      section: animation.section,
      tech: "CSS",
      pro: animation.pro,
      description: animation.description,
      howTo: animation.howTo,
      hook: "none",
      preview: html,
      html,
      css,
      react,
    });
  });
})();
