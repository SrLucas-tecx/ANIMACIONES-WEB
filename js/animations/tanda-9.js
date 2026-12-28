/* Tanda 9: botones, loaders, texto, pixel art y mouse */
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
  const btn = (id, t, d, css) => add(id, t, "Botones", d, `<button>${t}</button>`, "& button{position:relative;padding:14px 28px;border:0;border-radius:12px;background:#27272a;color:#fff;font-weight:700;cursor:pointer;transition:.3s}" + css);
  btn("glass", "Frosted Glass", "Cristal que se aclara al pasar el cursor.", "&{background:linear-gradient(135deg,#f472b6,#22d3ee)}& button{background:#fff2;backdrop-filter:blur(8px)}& button:hover{background:#fff5;translate:0 -4px}");
  btn("arrowout", "Arrow Launch", "Una flecha sale disparada y regresa.", "& button::after{content:' →';display:inline-block}& button:hover::after{animation:t9-a .6s}@keyframes t9-a{40%{translate:30px;opacity:0}41%{translate:-30px}}");
  btn("underglow", "Underglow", "Luz de color bajo el botón.", "& button:hover{box-shadow:0 14px 30px -6px #22d3ee;translate:0 -3px}");
  btn("corners", "Corner Expand", "El fondo cambia de forma.", "& button:hover{border-radius:40px 6px;background:#7c3aed}");
  btn("striped", "Striped Progress Button", "Franjas que corren al pasar el cursor.", "& button:hover{background:repeating-linear-gradient(45deg,#2563eb 0 10px,#1d4ed8 10px 20px) 0 0/28.28px 28.28px;animation:t9-s .7s linear infinite}@keyframes t9-s{to{background-position:28.28px 0}}");
  const load = (id, t, d, n, css) => add(id, t, "Loaders", d, "<div>" + Array.from({ length: n }, (_, i) => `<i style="--n:${i}"></i>`).join("") + "</div>", css);
  load("ladder", "Ladder Loader", "Peldaños que se iluminan.", 5, "& div{display:grid;gap:6px}& i{width:70px;height:8px;background:#22d3ee;border-radius:9px;animation:t9-l 1s calc(var(--n)*-.2s) infinite}@keyframes t9-l{50%{opacity:.1;scale:.4 1}}");
  load("swap", "Swapping Dots", "Dos puntos que intercambian lugar.", 2, "& div{position:relative;width:60px;height:20px}& i{position:absolute;width:20px;height:20px;border-radius:50%;background:#f472b6;animation:t9-w 1s calc(var(--n)*-1s) infinite alternate ease-in-out}& i+i{background:#818cf8}@keyframes t9-w{to{left:40px}}");
  load("clock", "Clock Loader", "Manecillas a dos velocidades.", 2, "& div{width:70px;height:70px;border:3px solid #fff;border-radius:50%;position:relative}& i{position:absolute;left:31px;bottom:32px;width:3px;height:26px;background:#22d3ee;transform-origin:bottom;animation:t9-c 1s linear infinite}& i+i{height:18px;animation-duration:8s}@keyframes t9-c{to{rotate:360deg}}");
  load("morph", "Shape Shifter", "Cuadro que pasa a círculo girando.", 1, "& i{display:block;width:50px;height:50px;background:#a855f7;animation:t9-m 2s infinite}@keyframes t9-m{50%{border-radius:50%;rotate:180deg;background:#06b6d4;scale:.7}}");
  const text = (id, t, d, css, word = "MOTION") => add(id, t, "Texto", d, `<h2 data-t="${word}">${word}</h2>`, "& h2{font-size:42px;position:relative;margin:0}" + css);
  text("sliceg", "Sliced Glitch", "Dos copias recortadas que se desfasan.", "& h2::before,& h2::after{content:attr(data-t);position:absolute;inset:0;color:#f43f5e;clip-path:inset(0 0 55% 0);animation:t9-g .4s steps(2) infinite}& h2::after{color:#22d3ee;clip-path:inset(55% 0 0 0);animation-direction:reverse}@keyframes t9-g{50%{translate:5px}}");
  text("reflect", "Mirror Reflection", "Reflejo que se balancea.", "& h2::after{content:attr(data-t);position:absolute;left:0;top:90%;scale:1 -1;opacity:.3;animation:t9-r 2s infinite alternate}@keyframes t9-r{to{transform:skewX(15deg)}}");
  text("fire", "Text on Fire", "Sombras cálidas que tiemblan.", "& h2{animation:t9-f .3s infinite alternate}@keyframes t9-f{from{text-shadow:0 -3px 4px #fde047,0 -10px 10px #f97316,0 -18px 20px #dc2626}to{text-shadow:2px -5px 6px #fde047,-2px -14px 14px #f97316,2px -24px 24px #dc2626}}", "FUEGO");
  text("spacing", "Cinematic Tracking", "Las letras se separan lentamente.", "& h2{animation:t9-t 3s cubic-bezier(.2,.8,.2,1) both}@keyframes t9-t{from{letter-spacing:-18px;opacity:0;filter:blur(8px)}to{letter-spacing:8px}}", "CINE");
  const art = (id, t, d, map, colors, css) => { const s = map.flatMap((row, y) => [...row].map((c, x) => colors[c] && `${x * 8}px ${y * 8}px ${colors[c]}`)).filter(Boolean).join(","); add(id, t, "Pixel Art", d, "<i></i>", `& i{width:8px;height:8px;margin:0 56px 56px 0;box-shadow:${s};${css}`); };
  art("sword", "Pixel Sword", "Espada que se balancea.", [".....ww", "....ww.", "...ww..", "y.ww...", ".yy....", ".by....", "b..y..."], { w: "#e2e8f0", y: "#facc15", b: "#92400e" }, "animation:t9-sw .8s steps(3) infinite alternate}@keyframes t9-sw{to{rotate:-35deg}}");
  art("potion", "Pixel Potion", "Frasco que brinca y brilla.", ["..bbb..", "...w...", "..www..", ".wpppw.", "wpppppw", "wpppppw", ".wwwww."], { b: "#92400e", w: "#cbd5e1", p: "#d946ef" }, "animation:t9-po 1s steps(4) infinite alternate}@keyframes t9-po{to{translate:0 -20px;filter:brightness(1.6)}}");
  art("mush", "Pixel Mushroom", "Honguito que crece a saltos.", ["..rrr..", ".rwrrr.", "rrrrwrr", "rwrrrrr", ".ttttt.", ".tktkt.", ".ttttt."], { r: "#ef4444", w: "#fff", t: "#fde3c4", k: "#111" }, "animation:t9-mu 1.6s steps(4) infinite alternate}@keyframes t9-mu{from{scale:.5}to{scale:1.3}}");
  const move = (id, t, d, inner, css, body) => add(id, t, "Mouse", d, inner, css, new Function("r", `const a = r.firstElementChild; a.addEventListener("pointermove", (e) => { const b = a.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; ${body} });`));
  move("tilt", "Mouse Tilt Card", "La tarjeta se inclina hacia el cursor.", "<b>Inclíname</b>", "& b{width:170px;height:110px;display:grid;place-items:center;border-radius:14px;background:#4f46e5;transition:transform .1s}", `a.firstChild.style.transform = "perspective(500px) rotateX(" + (100 - y) / 4 + "deg) rotateY(" + (x - 150) / 5 + "deg)";`);
  move("cross", "Crosshair", "Líneas guía que siguen al puntero.", "<i></i><b></b>", "&{cursor:none}& i,& b{position:absolute;background:#22d3ee;pointer-events:none}& i{left:0;right:0;top:50%;height:1px}& b{top:0;bottom:0;left:50%;width:1px}", `a.children[0].style.top = y + "px"; a.children[1].style.left = x + "px";`);
  move("glow", "Glow Follow", "Un halo acompaña al cursor.", "Mueve el cursor", "&{background:radial-gradient(120px at var(--x,50%) var(--y,50%),#7c3aed,#111114)}", `a.style.setProperty("--x", x + "px"); a.style.setProperty("--y", y + "px");`);
  move("layers", "Mouse Parallax Layers", "Capas que se mueven a distinta profundidad.", "<i>☁️</i><i>🌙</i><i>✨</i>", "& i{position:absolute;font-style:normal;font-size:50px}& i:first-child{left:40px}& i:last-child{right:50px;bottom:30px}", `[...a.children].forEach((o, i) => (o.style.translate = (x - 150) * (i + 1) / 12 + "px " + (y - 100) * (i + 1) / 12 + "px"));`);
})();
