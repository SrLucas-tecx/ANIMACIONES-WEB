/* Tanda 14: paquete Cyberpunk */
(() => {
  const BASE = `.t14-box {
  position: relative;
  overflow: hidden;
  width: 300px;
  height: 200px;
  border-radius: 12px;
  background: #08080c;
  color: #f4f4f5;
  display: grid;
  place-items: center;
  font-family: var(--font-mono, monospace);
}`;

  const items = [
    {
      id: "cp-glitch",
      title: "Glitch Slice",
      category: "Cyberpunk",
      theme: "cyberpunk",
      section: "anim",
      description: "Texto cyberpunk con cortes RGB que se desplazan a golpes.",
      howTo: "Duplica el texto con pseudo-elementos y anima sus recortes y transformaciones.",
      html: `<div class="t14-box t14-glitch"><h2 data-t="CYBER">CYBER</h2></div>`,
      css: `.t14-glitch h2 {
  position: relative;
  margin: 0;
  font-size: 38px;
  letter-spacing: 0.1em;
}
.t14-glitch h2::before,
.t14-glitch h2::after {
  content: attr(data-t);
  position: absolute;
  inset: 0;
}
.t14-glitch h2::before {
  color: #00f0ff;
  clip-path: inset(0 0 58% 0);
  animation: t14Glitch 1.6s steps(2) infinite;
}
.t14-glitch h2::after {
  color: #ff0055;
  clip-path: inset(60% 0 0 0);
  animation: t14Glitch 1.6s steps(2) infinite reverse;
}
@keyframes t14Glitch {
  0%, 82%, 100% { transform: translate(0); }
  85% { transform: translate(-4px, 1px); }
  92% { transform: translate(4px, -1px); }
}`,
    },
    {
      id: "cp-crt",
      title: "CRT Scanlines",
      category: "Cyberpunk",
      theme: "cyberpunk",
      section: "anim",
      description: "Monitor retro con scanlines y parpadeo sutil.",
      howTo: "Un pseudo-elemento dibuja líneas repetidas sobre el fondo mientras el texto titila.",
      html: `<div class="t14-box t14-crt"><span>SYSTEM_OK</span></div>`,
      css: `.t14-crt {
  background: #0a1418;
  color: #00f0ff;
  font-size: 16px;
  letter-spacing: 0.14em;
}
.t14-crt::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(0deg, #0000 0 3px, #00000066 3px 5px);
  pointer-events: none;
}
.t14-crt span { animation: t14Flicker 2.4s steps(3) infinite; }
@keyframes t14Flicker {
  50% { opacity: 0.72; }
  52% { opacity: 1; }
}`,
    },
    {
      id: "cp-hud",
      title: "HUD Radar",
      category: "Cyberpunk",
      theme: "cyberpunk",
      section: "anim",
      description: "Radar HUD de doble anillo giratorio.",
      howTo: "Gira el anillo exterior y rota en sentido opuesto el anillo interior.",
      html: `<div class="t14-box"><div class="t14-hud"></div></div>`,
      css: `.t14-hud {
  position: relative;
  width: 92px;
  height: 92px;
  border: 2px dashed #fcee0a88;
  border-radius: 50%;
  animation: t14Spin 4s linear infinite;
}
.t14-hud::before {
  content: "";
  position: absolute;
  inset: 10px;
  border: 3px solid transparent;
  border-top-color: #00f0ff;
  border-right-color: #ff0055;
  border-radius: 50%;
  animation: t14Spin 1.4s linear infinite reverse;
}
@keyframes t14Spin {
  to { transform: rotate(360deg); }
}`,
    },
    {
      id: "cp-btn",
      title: "Cyber Button",
      category: "Cyberpunk",
      theme: "cyberpunk",
      section: "ui",
      description: "Botón amarillo de terminal con una esquina cortada.",
      howTo: "Usa clip-path para el bisel y transiciona color y transformaciones al interactuar.",
      html: `<div class="t14-box"><button class="t14-btn">EJECUTAR</button></div>`,
      css: `.t14-btn {
  padding: 12px 28px;
  border: 0;
  background: #fcee0a;
  color: #09090d;
  font: 700 13px var(--font-mono, monospace);
  letter-spacing: 0.1em;
  cursor: pointer;
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%);
  transition: transform var(--dur-fast) var(--ease-out-expo), background 0.18s ease, box-shadow 0.18s ease;
}
.t14-btn:hover {
  background: #00f0ff;
  transform: translate(-2px, -2px);
}
.t14-btn:active { transform: scale(0.96); }`,
    },
    {
      id: "cp-card",
      title: "HUD Card",
      category: "Cyberpunk",
      theme: "cyberpunk",
      section: "ui",
      description: "Tarjeta de estado HUD con borde rosa y esquinas biseladas.",
      howTo: "Combina un borde lateral de acento con un clip-path poligonal.",
      html: `<div class="t14-box"><div class="t14-card"><small>MOD_04</small><p>Acceso activo</p></div></div>`,
      css: `.t14-card {
  width: 220px;
  padding: 16px;
  background: #12121a;
  border-left: 3px solid #ff0055;
  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
}
.t14-card small {
  color: #fcee0a;
  font-size: 10px;
  letter-spacing: 0.12em;
}
.t14-card p {
  margin: 6px 0 0;
  font-size: 13px;
  color: #d4d4d8;
}`,
    },
    {
      id: "cp-input",
      title: "Terminal Input",
      category: "Cyberpunk",
      theme: "cyberpunk",
      section: "ui",
      description: "Campo de terminal con borde cian y foco amarillo.",
      howTo: "Cambia el color del borde en :focus y añade un resplandor con box-shadow.",
      html: `<div class="t14-box"><input class="t14-input" placeholder="cmd://..." /></div>`,
      css: `.t14-input {
  width: 220px;
  padding: 10px 12px;
  background: #0e0e14;
  border: 1px solid #00f0ff55;
  border-bottom: 2px solid #00f0ff;
  color: #a5f3fc;
  font: 13px var(--font-mono, monospace);
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.t14-input:focus {
  border-color: #fcee0a;
  box-shadow: 0 6px 18px -6px #fcee0a66;
}`,
    },
  ];

  items.forEach((item) => {
    const css = `${BASE}\n${item.css}`;
    const react = `export function Demo() {
  return (<><style>{${JSON.stringify(css)}}</style><div dangerouslySetInnerHTML={{ __html: ${JSON.stringify(item.html)} }} /></>);
}`;

    BUILTIN_ANIMATIONS.push({
      id: item.id,
      title: item.title,
      category: item.category,
      theme: item.theme,
      section: item.section,
      tech: "CSS",
      pro: false,
      description: item.description,
      howTo: item.howTo,
      hook: "none",
      preview: item.html,
      html: item.html,
      css,
      react,
    });
  });
})();
