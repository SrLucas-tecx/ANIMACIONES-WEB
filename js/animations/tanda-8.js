/* Tanda 8: pendientes del catálogo y más divertidas, fondos y mouse */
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
  add("gooey", "Gooey Button", "Botones", "Gotas que se separan al pasar el cursor.", "<div><i></i><i></i><i></i></div>", "& div{filter:blur(8px) contrast(20);background:#000;width:200px;height:120px;position:relative}& i{position:absolute;left:75px;top:35px;width:50px;height:50px;border-radius:50%;background:#fff;transition:.6s}&:hover i:first-child{translate:-60px}&:hover i:last-child{translate:60px}");
  add("wipe", "Page Wipe", "Navegación", "Una cortina cruza y cambia la página.", "<button>Página 1</button><i></i>", "& i{position:absolute;inset:0;background:#7c3aed;translate:-100% 0;pointer-events:none}& button{padding:12px 24px}", (r) => { const b = r.querySelector("button"), c = r.querySelector("i"); let n = 1; b.onclick = () => { c.animate({ translate: ["-100% 0", "0 0", "100% 0"] }, 900); setTimeout(() => (b.textContent = "Página " + ++n), 450); }; });
  add("reorder", "Drag Reorder List", "Layout", "Arrastra los elementos para ordenarlos.", "<ul><li draggable='true'>Diseñar</li><li draggable='true'>Programar</li><li draggable='true'>Publicar</li></ul>", "& ul{list-style:none;padding:0;width:200px}& li{padding:10px;margin:6px;border-radius:8px;background:#3730a3;cursor:grab}", (r) => { const u = r.querySelector("ul"); let d; u.ondragstart = (e) => { d = e.target; e.dataTransfer.setData("text", ""); }; u.ondragover = (e) => { e.preventDefault(); const t = e.target.closest("li"); if (t && t !== d) u.insertBefore(d, e.clientY > t.getBoundingClientRect().top + t.offsetHeight / 2 ? t.nextSibling : t); }; });
  add("gravity", "Gravity Drop", "Pro FX", "Haz clic para soltar pelotas que rebotan.", "Haz clic", "& i{position:absolute;width:20px;height:20px;border-radius:50%;background:#f59e0b}", (r) => { const a = r.firstElementChild; a.onclick = (e) => { const b = a.getBoundingClientRect(), o = document.createElement("i"); let y = e.clientY - b.top - 10, v = 0; o.style.left = e.clientX - b.left - 10 + "px"; a.append(o); (function f() { v += 0.5; y += v; if (y > 180) { y = 180; v *= -0.7; } o.style.top = y + "px"; if (o.isConnected && !(y === 180 && Math.abs(v) < 1)) requestAnimationFrame(f); })(); }; });
  add("flap", "Split-Flap Display", "Texto", "Letras que voltean como tablero de aeropuerto.", "<div></div>", "& div{display:flex;gap:4px}& b{width:30px;height:44px;display:grid;place-items:center;background:linear-gradient(#27272a 49%,#000 50%,#27272a 51%);font:700 24px monospace}", (r) => { const d = r.querySelector("div"); [..."VUELO"].forEach((ch, i) => { const b = document.createElement("b"); d.append(b); let n = 0; const t = setInterval(() => { const done = ++n > 8 + i * 4; b.textContent = done ? ch : String.fromCharCode(65 + (n % 26)); b.animate({ transform: ["rotateX(90deg)", "rotateX(0)"] }, 80); if (done || !b.isConnected) clearInterval(t); }, 90); }); });
  add("peel", "Peel Corner", "Layout", "La esquina se despega al pasar el cursor.", "¡Oferta!", "&{background:#4f46e5}&::after{content:'';position:absolute;top:0;right:0;width:0;height:0;background:linear-gradient(225deg,#111114 50%,#c7d2fe 50%);transition:.4s;border-radius:0 0 0 10px}&:hover::after{width:80px;height:80px}");
  add("varfont", "Variable Weight Wave", "Texto", "El grosor de la letra cambia en bucle.", "<h2>Inter</h2>", "& h2{font-size:64px;animation:t8-w 2s ease-in-out infinite alternate}@keyframes t8-w{from{font-weight:400}to{font-weight:700;letter-spacing:4px}}");
  add("tunnel", "Depth Zoom Tunnel", "Fondos", "Anillos que se acercan sin fin.", "<i></i>".repeat(5), "& i{position:absolute;width:300px;height:300px;border:3px solid #22d3ee;border-radius:30px;animation:t8-z 2.5s linear infinite both}& i:nth-child(2){animation-delay:.5s}& i:nth-child(3){animation-delay:1s}& i:nth-child(4){animation-delay:1.5s}& i:nth-child(5){animation-delay:2s}@keyframes t8-z{from{scale:0;rotate:0deg}to{scale:1.4;rotate:45deg;opacity:0}}");
  add("hue", "Color Palette Wave", "Fondos", "Franjas que rotan de tono en cadena.", "<div>" + "<i></i>".repeat(10) + "</div>", "& div{display:flex;position:absolute;inset:0}& i{flex:1;background:#f43f5e;animation:t8-h 3s linear infinite}& i:nth-child(odd){animation-delay:-.4s}& i:nth-child(3n){animation-delay:-1.2s}@keyframes t8-h{to{filter:hue-rotate(360deg)}}");
  add("dvd", "Logo rebotón", "Divertidas", "¿Tocará la esquina? Cambia de color al rebotar.", "<b>MV</b>", "& b{position:absolute;left:0;top:0;padding:6px 14px;font-size:22px;color:#111;background:#22d3ee;border-radius:8px;animation:t8-x 3.1s linear infinite alternate,t8-y 2.3s linear infinite alternate,t8-h 4s steps(6) infinite}@keyframes t8-x{to{left:240px}}@keyframes t8-y{to{top:160px}}@keyframes t8-h{to{filter:hue-rotate(360deg)}}");
  const popCount = 24;
  const popButtons = Array.from({ length: popCount }, (_, i) =>
    `<button type="button" aria-label="Burbuja ${i + 1}" aria-pressed="false"></button>`
  ).join("");
  add(
    "pop",
    "Plástico de burbujas",
    "Divertidas",
    "Revienta las 24 burbujas con el cursor o el teclado.",
    `<div class="pop-grid">${popButtons}</div><output class="pop-status" aria-live="polite">0 / ${popCount} reventadas</output>`,
    `
      & .pop-grid{display:grid;grid-template-columns:repeat(6,34px);gap:8px}
      & .pop-grid button{width:34px;height:34px;padding:0;border:1px solid #ffffff55;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 8%,#e2e8f0 18%,#94a3b8 68%,#64748b);box-shadow:inset 0 1px 4px #fff9,0 3px 8px #0006;cursor:pointer;transition:transform .16s cubic-bezier(.22,1,.36,1),filter .16s ease,box-shadow .16s ease}
      & .pop-grid button:hover:not(.x){transform:translateY(-2px) scale(1.08);filter:brightness(1.12);box-shadow:inset 0 1px 4px #fff9,0 7px 14px #0008}
      & .pop-grid button:active:not(.x){transform:scale(.88)}
      & .pop-grid button:focus-visible{outline:2px solid #93c5fd;outline-offset:3px}
      & .pop-grid button.x{pointer-events:none;animation:t8-bubble-pop .28s cubic-bezier(.22,1,.36,1) forwards}
      & .pop-status{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);color:#a1a1aa;font-size:11px;font-variant-numeric:tabular-nums;white-space:nowrap}
      @keyframes t8-bubble-pop{0%{transform:scale(1);opacity:1;filter:brightness(1)}35%{transform:scale(1.28);opacity:1;filter:brightness(1.35)}100%{transform:scale(.08);opacity:0;filter:brightness(1.5)}}
    `,
    (r) => {
      const bubbles = Array.from(r.querySelectorAll(".pop-grid button"));
      const status = r.querySelector(".pop-status");
      bubbles.forEach((bubble) => {
        bubble.addEventListener("click", () => {
          bubble.disabled = true;
          bubble.classList.add("x");
          bubble.setAttribute("aria-pressed", "true");
          const popped = bubbles.filter((item) => item.disabled).length;
          status.textContent = popped === bubbles.length
            ? "¡Todas reventadas! Pulsa Repetir."
            : `${popped} / ${bubbles.length} reventadas`;
        });
      });
    }
  );
  add("nope", "Botón que dice no", "Divertidas", "Cambia de excusa en cada clic.", "<button>No me presiones</button>", "& button{padding:14px 26px}", (r) => { const b = r.querySelector("button"), t = ["¡Oye!", "En serio, no", "Ya basta ★", "Está bien, tú ganas ▲"]; let n = 0; b.onclick = () => { b.textContent = t[n++ % t.length]; b.animate({ translate: ["-12px", "12px", "-6px", "0"] }, 300); }; });
  add("gravflip", "Modo de cabeza", "Easter Eggs", "Doble clic para voltear el mundo.", "<span>◉ Doble clic</span>", "&{transition:rotate .8s}&.on{rotate:180deg}", (r) => { const a = r.firstElementChild; a.ondblclick = () => a.classList.toggle("on"); });
  add("longpress", "Secreto paciente", "Easter Eggs", "Mantén presionado dos segundos.", "<button>✦</button>", "& button{font-size:70px;background:none;border:0;touch-action:none}", (r) => { const b = r.querySelector("button"); let t; b.onpointerdown = () => (t = setTimeout(() => (b.textContent = "✚"), 2000)); b.onpointerup = b.onpointerleave = () => clearTimeout(t); });
  add("invader", "Pixel Invader", "Pixel Art", "Invader con contorno oscuro, ojos rojos y marcha arcade por cuadros.", "<i></i>", "& i{position:relative;width:10px;height:10px;margin:0 70px 60px 0;image-rendering:pixelated;filter:drop-shadow(0 5px 0 rgba(0,0,0,.45));box-shadow:20px 0 #173b2b,30px 0 #173b2b,40px 0 #173b2b,50px 0 #173b2b,10px 10px #173b2b,20px 10px #4ade80,30px 10px #86efac,40px 10px #86efac,50px 10px #4ade80,60px 10px #173b2b,0 20px #173b2b,10px 20px #4ade80,20px 20px #86efac,30px 20px #86efac,40px 20px #86efac,50px 20px #86efac,60px 20px #4ade80,70px 20px #173b2b,0 30px #173b2b,10px 30px #4ade80,20px 30px #ef4444,30px 30px #86efac,40px 30px #86efac,50px 30px #ef4444,60px 30px #4ade80,70px 30px #173b2b,10px 40px #173b2b,20px 40px #4ade80,30px 40px #4ade80,40px 40px #4ade80,50px 40px #4ade80,60px 40px #173b2b,0 50px #173b2b,20px 50px #173b2b,50px 50px #173b2b,70px 50px #173b2b;animation:t8-m 1.6s steps(4) infinite alternate}@keyframes t8-m{0%,100%{transform:translateX(-70px) translateY(0)}50%{transform:translateX(70px) translateY(-6px)}}");
  add("pixload", "Pixel Loading Bar", "Pixel Art", "Barra por bloques estilo retro con marco biselado y celdas sombreadas.", "<div></div>", "& div{position:relative;width:228px;height:30px;padding:5px;background:#141224;image-rendering:pixelated;box-shadow:inset 0 3px 0 #090812,inset 0 -3px 0 #2a2548,0 -4px 0 #0c0a18,0 4px 0 #0c0a18,-4px 0 0 #0c0a18,4px 0 0 #0c0a18,0 8px 0 rgba(0,0,0,.35)}& div::before{content:'';display:block;width:100%;height:100%;transform-origin:left center;background:linear-gradient(180deg,#fff6b8 0 22%,transparent 22% 72%,#b45309 72% 100%),repeating-linear-gradient(90deg,#facc15 0 18px,transparent 18px 22px);mask:repeating-linear-gradient(90deg,#000 0 18px,transparent 18px 22px);-webkit-mask:repeating-linear-gradient(90deg,#000 0 18px,transparent 18px 22px);animation:t8-l 2.5s steps(10) infinite;will-change:transform}@keyframes t8-l{from{transform:scaleX(0)}to{transform:scaleX(1)}}");
  add("lens", "Magnifier Lens", "Mouse", "Una lupa amplía el texto bajo el cursor.", "<p>texto muy pequeño y secreto</p><b></b>", "& p{font-size:11px}& b{position:absolute;left:0;top:0;width:90px;height:90px;margin:-45px;border-radius:50%;border:3px solid #fff;backdrop-filter:brightness(1.6);pointer-events:none;translate:-200px}& p{transition:scale .2s}&:hover p{scale:2}", (r) => { const a = r.firstElementChild; a.onpointermove = (e) => { const b = a.getBoundingClientRect(); a.querySelector("b").style.translate = `${e.clientX - b.left}px ${e.clientY - b.top}px`; }; });
  add("paint", "Paint Cursor", "Mouse", "Dibuja arrastrando; doble clic borra.", '<canvas width="300" height="200"></canvas>', "& canvas{touch-action:none;cursor:crosshair}", (r) => { const c = r.querySelector("canvas"), g = c.getContext("2d"); let h = 0; c.onpointermove = (e) => { if (!e.buttons) return; const b = c.getBoundingClientRect(); g.fillStyle = `hsl(${(h += 6)} 90% 60%)`; g.beginPath(); g.arc(e.clientX - b.left, e.clientY - b.top, 6, 0, 7); g.fill(); }; c.ondblclick = () => g.clearRect(0, 0, 300, 200); });
  add("repel", "Repel Dots", "Mouse", "Los puntos se apartan del cursor.", "<div>" + "<i></i>".repeat(48) + "</div>", "& div{display:grid;grid-template-columns:repeat(8,10px);gap:20px}& i{height:10px;border-radius:50%;background:#a78bfa;transition:translate .25s}", (r) => { const a = r.firstElementChild, d = [...a.querySelectorAll("i")]; a.onpointermove = (e) => d.forEach((o) => { const x = o.offsetLeft + 5, y = o.offsetTop + 5, b = a.getBoundingClientRect(), dx = x - (e.clientX - b.left), dy = y - (e.clientY - b.top), k = Math.max(0, 60 - Math.hypot(dx, dy)) / 60; o.style.translate = `${dx * k}px ${dy * k}px`; }); });
})();
