/* Tanda 10: cinco familias de ocho */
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
  const fam = (prefix, category, description, inner, shared, list) => list.forEach(([title, css], i) => add(prefix + i, title, category, description, typeof inner === "function" ? inner(title) : inner, (shared + css).replaceAll("$", "t10-" + prefix + i)));

  fam("b", "Botones", "Variante de hover; pasa el cursor.", (t) => `<button>${t}</button>`, "& button{padding:14px 28px;border:2px solid #818cf8;background:transparent;color:#fff;border-radius:10px;cursor:pointer;transition:.35s}", [
    ["Fill Up", "& button:hover{box-shadow:inset 0 -60px #6366f1}"],
    ["Fill Down", "& button:hover{box-shadow:inset 0 60px #db2777}"],
    ["Fill Right", "& button:hover{box-shadow:inset 180px 0 #0891b2}"],
    ["Fill Center", "& button:hover{box-shadow:inset 0 0 0 40px #16a34a}"],
    ["Offset Shadow", "& button:hover{translate:-5px -5px;box-shadow:5px 5px #818cf8}"],
    ["Neon Hover", "& button:hover{box-shadow:0 0 10px #22d3ee,0 0 40px #22d3ee;border-color:#22d3ee}"],
    ["Tilt Hover", "& button:hover{rotate:-6deg;scale:1.1}"],
    ["Flip Hover", "& button:hover{transform:rotateX(360deg);background:#7c3aed}"],
  ]);
  fam("l", "Loaders", "Indicador de carga en bucle.", "<i></i>", "& i{display:block;width:60px;height:60px;box-sizing:border-box;border-radius:50%;animation:$ 1.2s linear infinite}", [
    ["Dashed Spinner", "& i{border:5px dashed #22d3ee;animation-duration:3s}@keyframes ${to{rotate:360deg}}"],
    ["Double Border Spin", "& i{border:8px double #f472b6}& i{border-top-color:#fff}@keyframes ${to{rotate:360deg}}"],
    ["Coin Flip Loader", "& i{background:#facc15}@keyframes ${50%{transform:rotateY(180deg)}to{transform:rotateY(360deg)}}"],
    ["Ripple Loader", "& i{border:4px solid #818cf8}@keyframes ${from{scale:0}to{scale:1.6;opacity:0}}"],
    ["Comet Ring", "& i{border:4px solid #333;border-top:4px solid #fff}@keyframes ${to{rotate:360deg}}"],
    ["Eclipse Loader", "@keyframes ${0%{box-shadow:inset 0 0 0 #a855f7}50%{box-shadow:inset 60px 0 #a855f7}to{box-shadow:inset 0 -60px #a855f7}}"],
    ["Square Roll", "& i{border-radius:8px;background:#34d399}@keyframes ${50%{transform:rotateX(180deg)}to{transform:rotateX(180deg) rotateY(180deg)}}"],
    ["Elastic Bar", "& i{width:120px;height:12px;border-radius:9px;background:#fb7185}@keyframes ${50%{scale:.2 1}}"],
  ]);
  fam("t", "Texto", "Efecto de texto animado.", "<h2>Vault</h2>", "& h2{font-size:48px;animation:$ 2s ease-in-out infinite alternate}", [
    ["Rainbow Hue", "& h2{color:#f43f5e;animation-timing-function:linear}@keyframes ${to{filter:hue-rotate(360deg)}}"],
    ["Text Heartbeat", "@keyframes ${25%,75%{scale:1.2}50%{scale:1}}"],
    ["Text Swing", "& h2{transform-origin:top}@keyframes ${from{rotate:12deg}to{rotate:-12deg}}"],
    ["Text Wobble", "@keyframes ${25%{transform:skewX(20deg)}75%{transform:skewX(-20deg)}}"],
    ["Shadow Orbit", "@keyframes ${0%{text-shadow:6px 0 #6366f1}33%{text-shadow:0 6px #db2777}66%{text-shadow:-6px 0 #06b6d4}to{text-shadow:0 -6px #6366f1}}"],
    ["Text Levitate", "@keyframes ${to{translate:0 -18px;text-shadow:0 28px 8px #6366f188}}"],
    ["Focus Pulse", "@keyframes ${from{filter:blur(7px)}60%,to{filter:blur(0)}}"],
    ["Text 3D Spin", "@keyframes ${from{transform:rotateY(-60deg)}to{transform:rotateY(60deg)}}"],
  ]);
  fam("f", "Fondos", "Fondo animado hecho con degradados.", "", "&{animation:$ 6s linear infinite}", [
    ["Checker Drift", "&{background:repeating-conic-gradient(#27272a 0 25%,#111 0 50%) 0 0/40px 40px}@keyframes ${to{background-position:40px 40px}}"],
    ["Blueprint Grid", "&{background:linear-gradient(#fff2 1px,transparent 1px) 0 0/25px 25px,linear-gradient(90deg,#fff2 1px,#1e3a8a 1px) 0 0/25px 25px}@keyframes ${to{background-position:25px 50px,50px 25px}}"],
    ["Ripple Circles", "&{background:repeating-radial-gradient(circle,#312e81 0 10px,#111 10px 20px)}@keyframes ${50%{scale:1.4}}"],
    ["Sunburst Rays", "&{animation:none}&::before{content:'';position:absolute;width:420px;height:420px;background:repeating-conic-gradient(#f59e0b 0 10deg,#b45309 0 20deg);animation:$ 12s linear infinite}@keyframes ${to{rotate:360deg}}"],
    ["Zigzag Flow", "&{background:linear-gradient(135deg,#0f766e 25%,transparent 25%) -20px 0/40px 40px,linear-gradient(225deg,#0f766e 25%,#111 25%) -20px 0/40px 40px}@keyframes ${to{background-position:20px 0,20px 0}}"],
    ["Color Breathing", "@keyframes ${0%,to{background:#1e1b4b}33%{background:#831843}66%{background:#064e3b}}"],
    ["Scanlines CRT", "&{background:repeating-linear-gradient(#0f2e1a 0 3px,#06140b 3px 6px);animation-duration:.4s}@keyframes ${to{background-position:0 6px}}"],
    ["Plasma Blend", "&{background:radial-gradient(circle at 20% 30%,#f43f5e,transparent 50%),radial-gradient(circle at 80% 70%,#22d3ee,transparent 50%),#312e81}@keyframes ${to{filter:hue-rotate(360deg)}}"],
  ]);
  fam("e", "Layout", "Entrada de tarjeta; usa Repetir.", "<b>Card</b>", "& b{width:150px;height:100px;border-radius:14px;display:grid;place-items:center;background:#4f46e5;animation:$ 1s cubic-bezier(.22,1,.36,1) both}", [
    ["Corner Fly In", "@keyframes ${from{translate:-200px -150px;rotate:-90deg}}"],
    ["Diagonal Rise", "@keyframes ${from{translate:180px 150px;opacity:0}}"],
    ["Stretch In", "@keyframes ${from{scale:3 .1;opacity:0}}"],
    ["Tornado In", "@keyframes ${from{scale:0;rotate:1440deg}}"],
    ["Fold Left", "@keyframes ${from{transform:perspective(500px) rotateY(100deg);opacity:0}}"],
    ["Glow Materialize", "@keyframes ${from{filter:brightness(5) blur(20px);opacity:0}}"],
    ["Pixelate Steps", "& b{animation-timing-function:steps(6)}@keyframes ${from{scale:0;opacity:0}}"],
    ["Diamond Reveal", "@keyframes ${from{clip-path:polygon(50% 50%,50% 50%,50% 50%,50% 50%)}to{clip-path:polygon(50% -100%,200% 50%,50% 200%,-100% 50%)}}"],
  ]);
})();
