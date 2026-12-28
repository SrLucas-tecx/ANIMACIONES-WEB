/* Tanda 11: ocho familias de ocho */
(() => {
  const BASE = ".t7-box{position:relative;overflow:hidden;width:300px;height:200px;border-radius:14px;background:#111114;color:#fff;display:grid;place-items:center;user-select:none}";
  function add(id, title, category, description, inner, css, setup) {
    id = "t7-" + id;
    const html = `<div class="t7-box ${id}">${inner}</div>`;
    const full = BASE + "\n" + css.replaceAll("&", "." + id);
    if (setup) HOOKS[id] = setup;
    const react = `import { useEffect, useRef } from "react";

export function Demo() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.innerHTML = ${JSON.stringify(html)};${setup ? `\n    (${setup})(ref.current);` : ""}
  }, []);
  return (<><style>{${JSON.stringify(full)}}</style><div ref={ref} /></>);
}`;
    BUILTIN_ANIMATIONS.push({ id, title, category, tech: setup ? "CSS + React" : "CSS", pro: true, description, howTo: description, hook: setup ? id : "none", preview: html, html, css: full, react });
  }
  /* En cada familia, ~ es el valor de la variante y $ el nombre único */
  const fam = (p, cat, desc, inner, css, list) => list.split(";;").forEach((row, i) => {
    const [title, value] = row.split("|"), id = p + i;
    add(id, title, cat, desc, inner, css.replaceAll("~", value).replaceAll("$", "t11-" + id));
  });
  fam("clip", "Layout", "Revelado con clip-path; usa Repetir.", "<b></b>", "& b{width:180px;height:120px;background:linear-gradient(135deg,#f43f5e,#6366f1);animation:$ 1.2s both}@keyframes ${from{clip-path:~}}",
    "Wipe Right|inset(0 100% 0 0);;Wipe Left|inset(0 0 0 100%);;Wipe Down|inset(0 0 100% 0);;Wipe Up|inset(100% 0 0 0);;Barn Doors|inset(0 50%);;Shutter|inset(50% 0);;Ellipse Open|ellipse(0 50%);;Box Grow|inset(50% round 50%)");
  fam("hov", "Layout", "Pasa el cursor sobre la tarjeta.", "<b>Hover</b>", "& b{width:150px;height:100px;border-radius:14px;display:grid;place-items:center;background:#4338ca;transition:.4s}& b:hover{~}",
    "Card Grow|scale:1.15;;Card Shrink|scale:.85;;Card Twist|rotate:8deg;;Card Skew|transform:skewX(-10deg);;Card Turn|transform:perspective(400px) rotateY(30deg);;Card Round|border-radius:50px;;Card Outline|outline:3px solid #22d3ee;outline-offset:8px;;Card Long Shadow|box-shadow:14px 14px 0 #000;translate:-7px -7px");
  fam("dot", "Loaders", "Tres puntos animados.", "<div><i></i><i></i><i></i></div>", "& div{display:flex;gap:10px}& i{width:14px;height:14px;border-radius:50%;background:#22d3ee;animation:$ 1s infinite alternate}& i:nth-child(2){animation-delay:.2s}& i:nth-child(3){animation-delay:.4s}@keyframes ${to{~}}",
    "Dots Fade|opacity:.1;;Dots Rise|translate:0 -24px;;Dots Grow|scale:2;;Dots Stretch|scale:1 3;;Dots Square|border-radius:0;rotate:90deg;;Dots Rainbow|background:#f43f5e;;Dots Blur|filter:blur(6px);;Dots Glow|box-shadow:0 0 18px 6px #22d3ee");
  fam("ease", "Pro FX", "Compara curvas de aceleración.", "<i></i>", "& i{position:absolute;left:20px;width:36px;height:36px;border-radius:50%;background:#facc15;animation:$ 1.6s ~ infinite alternate}@keyframes ${to{translate:224px}}",
    "Easing Linear|linear;;Easing In|ease-in;;Easing Out|ease-out;;Easing In-Out|ease-in-out;;Easing Back|cubic-bezier(.34,1.56,.64,1);;Easing Anticipate|cubic-bezier(.36,-.6,.7,1);;Easing Steps|steps(6);;Easing Expo|cubic-bezier(.9,0,.1,1)");
  fam("img", "Layout", "Filtro de imagen al pasar el cursor.", "<span>🏝️</span>", "& span{font-size:90px;transition:.5s}&:hover span{~}",
    "Grayscale Hover|filter:grayscale(1);;Sepia Hover|filter:sepia(1);;Invert Hover|filter:invert(1);;Blur Hover|filter:blur(6px);;Hue Shift Hover|filter:hue-rotate(180deg);;Brightness Hover|filter:brightness(2);;Saturate Hover|filter:saturate(4);;Drop Shadow Hover|filter:drop-shadow(12px 12px 4px #6366f1)");
  fam("link", "Navegación", "Efecto de enlace al pasar el cursor.", "<a>Explorar</a>", "& a{font-size:28px;cursor:pointer;transition:.35s;padding:4px 8px}& a:hover{~}",
    "Link Overline|box-shadow:inset 0 3px #22d3ee;;Link Thick Underline|box-shadow:inset 0 -14px #7c3aed;;Link Block Fill|box-shadow:inset 0 -48px #be123c;;Link Side Bar|box-shadow:inset 5px 0 #facc15;padding-left:18px;;Link Wavy|text-decoration:underline wavy #f472b6;;Link Dotted|text-decoration:underline dotted #4ade80;text-underline-offset:10px;;Link Tracking|letter-spacing:6px;;Link Glow|text-shadow:0 0 14px #22d3ee");
  fam("ico", "Iconos", "Icono con movimiento continuo.", "<span>🔔</span>", "& span{font-size:70px;animation:$ 1.2s ease-in-out infinite alternate}@keyframes ${~}",
    "Icon Ring|from{rotate:-25deg}to{rotate:25deg};;Icon Hop|to{translate:0 -30px};;Icon Zoom|to{scale:1.4};;Icon Spin|to{rotate:360deg};;Icon Flip|to{transform:rotateY(180deg)};;Icon Shiver|25%{translate:-6px}75%{translate:6px};;Icon Blink|50%{opacity:0};;Icon Tada|30%{scale:.8;rotate:-12deg}60%{scale:1.3;rotate:12deg}");
  fam("edge", "Pro FX", "Borde o sombra en bucle.", "<b></b>", "& b{width:150px;height:90px;border-radius:14px;background:#18181b;border:3px solid #6366f1;animation:$ 1.8s ease-in-out infinite alternate}@keyframes ${to{~}}",
    "Border Color Cycle|border-color:#f43f5e;;Border Thicken|border-width:14px;;Border Morph|border-radius:50%;;Shadow Bloom|box-shadow:0 0 50px #6366f1;;Inner Glow|box-shadow:inset 0 0 40px #22d3ee;;Double Halo|box-shadow:0 0 0 8px #18181b,0 0 0 12px #db2777;;Outline Expand|outline:2px solid #4ade80;outline-offset:20px;;Corner Swap|border-radius:50px 0");
})();
