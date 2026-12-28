/* Tanda 7: fondos, divertidas, easter eggs, pixel art, mouse y pendientes */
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
  const px = (map, colors, s = 8) => map.flatMap((row, y) => [...row].map((c, x) => colors[c] && `${x * s}px ${y * s}px ${colors[c]}`)).filter(Boolean).join(",");
  const sprite = (cls, map, colors) => `.${cls}{width:8px;height:8px;margin:0 56px 56px 0;box-shadow:${px(map, colors)}}`;

  /* Pixel art */
  add("heart", "Pixel Heart Beat", "Pixel Art", "Corazón dibujado con box-shadow que late.", '<i class="t7-ph"></i>', sprite("t7-ph", [".rr.rr.", "rrrrrrr", "rrrrrrr", ".rrrrr.", "..rrr..", "...r..."], { r: "#f43f5e" }) + "& i{animation:t7-beat .8s steps(2) infinite}@keyframes t7-beat{50%{scale:1.25}}");
  add("ghost", "Pixel Ghost", "Pixel Art", "Fantasmita propio que flota a saltos.", '<i class="t7-pg"></i>', sprite("t7-pg", ["..www..", ".wwwww.", "wkwwkww", "wwwwwww", "wwwwwww", "w.w.w.w"], { w: "#c4b5fd", k: "#111" }) + "& i{animation:t7-float 1.4s steps(6) infinite alternate}@keyframes t7-float{to{translate:0 -30px}}");
  add("coin", "Pixel Coin Spin", "Pixel Art", "Moneda que gira cuadro a cuadro.", '<i class="t7-pc"></i>', sprite("t7-pc", ["..yyy..", ".yooyy.", "yyoyyyy", "yyoyyyy", ".yooyy.", "..yyy.."], { y: "#facc15", o: "#a16207" }) + "& i{animation:t7-coin 1s steps(8) infinite}@keyframes t7-coin{to{transform:rotateY(360deg)}}");

  /* Fondos */
  add("synth", "Synthwave Sunset", "Fondos", "Sol con franjas sobre un horizonte.", "", "&{background:linear-gradient(#1e1b4b 60%,#0f0720 0)}&::before{content:'';width:100px;height:100px;border-radius:50%;background:linear-gradient(#fde047,#ec4899);mask:repeating-linear-gradient(#000 0 9px,transparent 9px 12px);animation:t7-sun 4s ease-in-out infinite alternate}@keyframes t7-sun{to{translate:0 30px}}");
  add("waves", "Layered Ocean Waves", "Fondos", "Capas giratorias que simulan oleaje.", "<i></i><i></i>", "& i{position:absolute;left:-100px;top:110px;width:500px;height:500px;border-radius:43%;background:#0ea5e966;animation:t7-turn 7s linear infinite}& i+i{animation-duration:11s;background:#6366f166}@keyframes t7-turn{to{rotate:360deg}}");
  add("constel", "Constellations", "Fondos", "Puntos que se mueven y se unen si están cerca.", '<canvas width="300" height="200"></canvas>', "", (r) => { const c = r.querySelector("canvas"), g = c.getContext("2d"); const p = Array.from({ length: 30 }, () => [Math.random() * 300, Math.random() * 200, Math.random() - 0.5, Math.random() - 0.5]); (function f() { g.clearRect(0, 0, 300, 200); p.forEach((a, i) => { a[0] = (a[0] + a[2] + 300) % 300; a[1] = (a[1] + a[3] + 200) % 200; g.fillStyle = "#fff"; g.fillRect(a[0], a[1], 2, 2); p.slice(i + 1).forEach((b) => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 55) { g.strokeStyle = "#818cf866"; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }); }); if (c.isConnected) requestAnimationFrame(f); })(); });

  /* Divertidas */
  add(
    "runaway",
    "Botón escurridizo",
    "Divertidas",
    "El botón se mueve sin salir del escenario y vuelve al centro cuando lo atrapas.",
    "<button>Atrápame</button>",
    "& button{position:absolute;left:50%;top:50%;z-index:1;max-width:calc(100% - 32px);padding:10px 18px;transform:translate(-50%,-50%);transition:left .28s cubic-bezier(.22,1,.36,1),top .28s cubic-bezier(.22,1,.36,1);white-space:normal}",
    (r) => {
      const button = r.querySelector("button");
      let caught = false;

      button.addEventListener("pointerenter", () => {
        if (caught) return;
        const bounds = r.getBoundingClientRect();
        const padding = 16;
        const halfWidth = button.offsetWidth / 2;
        const halfHeight = button.offsetHeight / 2;
        const minX = Math.min(padding + halfWidth, bounds.width / 2);
        const maxX = Math.max(bounds.width - padding - halfWidth, bounds.width / 2);
        const minY = Math.min(padding + halfHeight, bounds.height / 2);
        const maxY = Math.max(bounds.height - padding - halfHeight, bounds.height / 2);
        button.style.left = `${minX + Math.random() * (maxX - minX)}px`;
        button.style.top = `${minY + Math.random() * (maxY - minY)}px`;
      });

      button.addEventListener("click", () => {
        caught = true;
        button.style.left = "50%";
        button.style.top = "50%";
        button.textContent = "¡Atrapado!";
        button.animate(
          [
            { transform: "scale(.92)", opacity: 0.75 },
            { transform: "scale(1.05)", opacity: 1, offset: 0.7 },
            { transform: "scale(1)", opacity: 1 },
          ],
          { duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)" }
        );
      });
    }
  );
  add("eyes", "Ojos curiosos", "Divertidas", "Las pupilas siguen tu cursor.", "<div><b><i></i></b><b><i></i></b></div>", "& div{display:flex;gap:16px}& b{width:70px;height:70px;border-radius:50%;background:#fff;display:grid;place-items:center}& i{width:28px;height:28px;border-radius:50%;background:#111}", (r) => { const box = r.firstElementChild; box.addEventListener("pointermove", (e) => box.querySelectorAll("b").forEach((o) => { const a = o.getBoundingClientRect(), t = Math.atan2(e.clientY - a.top - 35, e.clientX - a.left - 35); o.firstChild.style.translate = `${Math.cos(t) * 18}px ${Math.sin(t) * 18}px`; })); });
  add("dizzy", "Giro mareado", "Divertidas", "Una figura cambia de expresión al girar con cada clic.", '<button aria-label="Cambiar expresión"><span class="t7-dizzy-face"><i></i><i></i><b></b></span></button>', "& button{padding:0;background:none;border:0;cursor:pointer}& .t7-dizzy-face{position:relative;display:block;width:76px;height:76px;border-radius:50%;background:linear-gradient(145deg,#fde68a,#fb923c);box-shadow:0 10px 28px #fb923c55;transition:filter .2s}& .t7-dizzy-face i{position:absolute;top:24px;width:9px;height:13px;border-radius:50%;background:#27272a}& .t7-dizzy-face i:first-child{left:22px}& .t7-dizzy-face i:nth-child(2){right:22px}& .t7-dizzy-face b{position:absolute;left:25px;bottom:18px;width:26px;height:12px;border-bottom:3px solid #27272a;border-radius:50%}& .t7-dizzy-face[data-expression='1'] i{height:5px;top:28px;border-radius:2px}& .t7-dizzy-face[data-expression='2'] b{left:30px;width:16px;height:16px;border:3px solid #27272a;border-radius:50%}& .t7-dizzy-face[data-expression='3']{filter:hue-rotate(70deg)}",
    (r) => { const face = r.querySelector(".t7-dizzy-face"); let expression = 0; r.querySelector("button").addEventListener("click", () => { face.dataset.expression = String(++expression % 4); face.animate({ rotate: ["0deg", "720deg"] }, { duration: 700, easing: "ease-out" }); }); });
  add("sleepy", "Luna creciente", "Divertidas", "Una luna se ilumina y da un salto al pasar el cursor.", "<span></span>", "& span{position:relative;display:block;width:72px;height:72px;border-radius:50%;background:#fde68a;box-shadow:0 0 26px #fde68a66;transition:transform .35s,box-shadow .35s}& span::before{content:'';position:absolute;inset:-5px 8px 7px -8px;border-radius:50%;background:#111114;transform:translate(20px,-2px);transition:opacity .25s}&:hover span{animation:t7-jump .45s ease-out;box-shadow:0 0 38px #fde68a}&:hover span::before{opacity:0}@keyframes t7-jump{50%{translate:0 -40px}}");

  /* Easter eggs */
  add("seven", "Siete clics secretos", "Easter Eggs", "Da siete clics a la caja.", "<span>🥚</span>", "& span{font-size:70px;cursor:pointer}", (r) => { const s = r.querySelector("span"); let n = 0; s.addEventListener("click", () => { s.animate({ rotate: ["-15deg", "15deg", "0deg"] }, 250); if (++n === 7) s.textContent = "🐣"; }); });
  add("word", "Palabra mágica", "Easter Eggs", "Escribe “magia” en el campo.", '<input placeholder="Escribe la palabra secreta">', "& input{padding:10px;width:220px}&.on{animation:t7-party 1s linear infinite}@keyframes t7-party{to{filter:hue-rotate(360deg)}}&.on{background:#7c3aed}", (r) => r.querySelector("input").addEventListener("input", (e) => r.firstElementChild.classList.toggle("on", e.target.value.toLowerCase().includes("magia"))));
  add("konami", "Código Konami", "Easter Eggs", "Haz clic y teclea ↑↑↓↓←→←→BA.", '<button>Haz clic y teclea el código</button>', "& button{padding:14px}", (r) => { const b = r.querySelector("button"), k = "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a".split(","); let n = 0; b.addEventListener("keydown", (e) => { e.preventDefault(); n = e.key === k[n] ? n + 1 : e.key === k[0] ? 1 : 0; if (n === k.length) b.textContent = "🚀 ¡30 vidas!"; }); });

  /* Mouse */
  const spawn = (id, title, description, chars, type) => add(id, title, "Mouse", description, type === "click" ? "Haz clic" : "Mueve el cursor", "& em{position:absolute;pointer-events:none;font-style:normal;color:#fde047}", new Function("r", `const a = r.firstElementChild; a.addEventListener("${type}", (e) => { const b = a.getBoundingClientRect(), c = ${JSON.stringify(chars)}; for (let i = 0; i < ${type === "click" ? 14 : 1}; i++) { const p = document.createElement("em"); p.textContent = c[Math.floor(Math.random() * c.length)]; p.style.left = e.clientX - b.left + "px"; p.style.top = e.clientY - b.top + "px"; a.append(p); p.animate({ translate: [0, (Math.random() * 100 - 50) + "px " + (Math.random() * 100 - 50) + "px"], opacity: [1, 0] }, 800).onfinish = () => p.remove(); } });`));
  spawn("sparkle", "Sparkle Trail", "Deja un rastro de destellos.", ["✦", "✧", "⋆"], "pointermove");
  spawn("hearts", "Heart Trail", "Deja corazones al moverte.", ["💜", "💖"], "pointermove");
  spawn("pixeltrail", "Pixel Trail", "Rastro de píxeles.", ["■", "▪"], "pointermove");
  spawn("firework", "Click Fireworks", "Fuegos artificiales donde haces clic.", ["✹", "✦", "•"], "click");
  add("comet", "Comet Cursor", "Mouse", "Una cadena de puntos persigue al cursor.", "<i></i>".repeat(10), "& i{position:absolute;left:0;top:0;width:12px;height:12px;margin:-6px;border-radius:50%;background:#22d3ee;pointer-events:none}", (r) => { const a = r.firstElementChild; a.querySelectorAll("i").forEach((d, i) => { d.style.opacity = 1 - i / 11; d.style.transition = `translate ${0.05 + i * 0.04}s`; }); a.addEventListener("pointermove", (e) => { const b = a.getBoundingClientRect(); a.querySelectorAll("i").forEach((d) => (d.style.translate = `${e.clientX - b.left}px ${e.clientY - b.top}px`)); }); });

  /* Pendientes del catálogo */
  add("sheet", "Bottom Sheet Snap", "Navegación", "Panel que sube desde abajo con rebote.", "<button>Abrir</button><aside>Panel · toca para cerrar</aside>", "& aside{position:absolute;inset:auto 0 0;height:120px;background:#3730a3;padding:20px;border-radius:18px 18px 0 0;translate:0 100%;transition:translate .5s cubic-bezier(.34,1.4,.64,1)}& aside.open{translate:0}", (r) => { const s = r.querySelector("aside"); r.querySelector("button").onclick = () => s.classList.add("open"); s.onclick = () => s.classList.remove("open"); });
  add("swipe", "Stack Swipe Cards", "Pro FX", "Arrastra la carta para descartarla.", "<b>3</b><b>2</b><b>1</b>", "& b{position:absolute;width:120px;height:150px;border-radius:14px;background:#4f46e5;border:2px solid #fff;display:grid;place-items:center;font-size:40px;touch-action:none;cursor:grab}", (r) => r.querySelectorAll("b").forEach((c) => { let x = null; c.onpointerdown = (e) => { x = e.clientX; c.setPointerCapture(e.pointerId); }; c.onpointermove = (e) => { if (x !== null) c.style.transform = `translateX(${e.clientX - x}px) rotate(${(e.clientX - x) / 12}deg)`; }; c.onpointerup = (e) => { const d = e.clientX - x; x = null; if (Math.abs(d) > 80) c.animate({ translate: d * 3 + "px", opacity: 0 }, 300).onfinish = () => c.remove(); else c.style.transform = ""; }; }));
})();
