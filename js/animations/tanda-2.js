/* Tanda 2: scroll, arrastre e inputs. Se agrega al catálogo existente. */
(() => {
  const q = (r, s) => r.querySelector(s);
  const lines = (n) => Array.from({ length: n }, (_, i) => `<p>Contenido ${i + 1}</p>`).join("");
  const scroller = (inner) => `<div class="t2-scroll">${inner}${lines(9)}</div>`;
  const onScroll = (r, fn) => { const s = q(r, ".t2-scroll"); s.addEventListener("scroll", () => fn(s, s.scrollTop / (s.scrollHeight - s.clientHeight))); };
  const drag = (el, move, end) => {
    let x0, y0, on = false;
    el.addEventListener("pointerdown", (e) => { on = true; x0 = e.clientX; y0 = e.clientY; el.setPointerCapture(e.pointerId); el.style.transition = "none"; });
    el.addEventListener("pointermove", (e) => on && move(e.clientX - x0, e.clientY - y0, e));
    const up = () => { if (!on) return; on = false; el.style.transition = ""; end && end(); };
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };
  const point = (el, e) => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };

  const BASE = ".t2-scroll{width:280px;height:200px;overflow:auto;border:1px solid #444;border-radius:12px;text-align:center}\n.t2-area{width:300px;height:200px;display:grid;place-items:center;border:1px dashed #444;border-radius:12px}\n.t2-sq{display:block;width:50px;height:50px;border-radius:12px;background:#6366f1;cursor:grab;touch-action:none;transition:transform .4s cubic-bezier(.34,1.56,.64,1)}\n.t2-in{padding:10px;border-radius:8px;border:1px solid #555;background:#18181b;color:#fff}";

  function add(id, title, category, description, html, css, setup) {
    HOOKS[id] = setup;
    const full = BASE + "\n" + css;
    const react = `import { useEffect, useRef } from "react";

const q = ${q};
const lines = ${lines};
const onScroll = ${onScroll};
const drag = ${drag};
const point = ${point};
const setup = ${setup.toString().startsWith("(") ? setup : "function " + setup};

export function Demo() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.innerHTML = ${JSON.stringify(html)};
    setup(ref.current);
  }, []);
  return (<><style>{${JSON.stringify(full)}}</style><div ref={ref} /></>);
}`;
    BUILTIN_ANIMATIONS.push({ id, title, category, tech: "CSS + React", pro: false, description, howTo: description, hook: id, preview: html, html, css: full, react });
  }

  add("t2-parallax", "Classic Parallax", "Layout", "Haz scroll: el fondo se mueve más lento que el contenido.", scroller('<b class="t2-bg">✦ ✦ ✦</b>'), ".t2-bg{display:block;font-size:40px;color:#818cf8}",
    (r) => onScroll(r, (s) => (q(r, ".t2-bg").style.transform = `translateY(${s.scrollTop * 0.6}px)`)));
  add("t2-sscale", "Scroll-Linked Scaling", "Layout", "El bloque crece según la posición del scroll.", scroller('<i class="t2-sq t2-top"></i>'), ".t2-top{position:sticky;top:30px;float:right}",
    (r) => onScroll(r, (s, p) => (q(r, ".t2-sq").style.transform = `scale(${1 + p})`)));
  add("t2-srot", "Scroll-Linked Rotation", "Layout", "El engrane gira conforme bajas.", scroller('<span class="t2-gear">⚙️</span>'), ".t2-gear{position:sticky;top:20px;float:right;font-size:60px}",
    (r) => onScroll(r, (s) => (q(r, ".t2-gear").style.transform = `rotate(${s.scrollTop}deg)`)));
  add("t2-highlight", "Text Highlight on Scroll", "Texto", "Las palabras se iluminan al avanzar.", scroller('<h3 class="t2-words">' + "Cada palabra se enciende mientras avanzas leyendo".split(" ").map((w) => `<span>${w} </span>`).join("") + "</h3>"), ".t2-words{position:sticky;top:0}.t2-words span{opacity:.2;transition:opacity .3s}.t2-words span.on{opacity:1}",
    (r) => onScroll(r, (s, p) => { const w = r.querySelectorAll(".t2-words span"); w.forEach((e, i) => e.classList.toggle("on", i < p * w.length)); }));
  add("t2-shrink", "Sticky Header Shrink", "Navegación", "La barra se encoge al hacer scroll.", scroller('<header class="t2-head">Mi sitio</header>'), ".t2-head{position:sticky;top:0;padding:22px;background:#3730a3;color:#fff;transition:padding .3s}.t2-head.min{padding:6px}",
    (r) => onScroll(r, (s) => q(r, ".t2-head").classList.toggle("min", s.scrollTop > 20)));
  add("t2-autohide", "Auto-Hide Navbar", "Navegación", "Se oculta al bajar y vuelve al subir.", scroller('<nav class="t2-nav">Menú</nav>'), ".t2-nav{position:sticky;top:0;padding:12px;background:#0f766e;color:#fff;transition:transform .3s}.t2-nav.off{transform:translateY(-110%)}",
    (r) => { let last = 0; onScroll(r, (s) => { q(r, ".t2-nav").classList.toggle("off", s.scrollTop > last); last = s.scrollTop; }); });
  add("t2-snap", "Section Snap Scroll", "Layout", "Cada sección se alinea sola.", '<div class="t2-scroll t2-snap"><div>1</div><div>2</div><div>3</div></div>', ".t2-snap{scroll-snap-type:y mandatory}.t2-snap div{height:200px;scroll-snap-align:start;display:grid;place-items:center;font-size:48px;border-bottom:1px solid #444}", () => {});

  const ball = '<div class="t2-area"><i class="t2-sq"></i></div>';
  add("t2-rubber", "Rubber-Banding", "Pro FX", "Arrastra: hay resistencia y regresa.", ball, "",
    (r) => { const b = q(r, ".t2-sq"); drag(b, (x, y) => (b.style.transform = `translate(${x * 0.35}px,${y * 0.35}px)`), () => (b.style.transform = "")); });
  add("t2-grid", "Snap-to-Grid", "Pro FX", "Al soltar salta a la celda más cercana.", ball, "",
    (r) => { const b = q(r, ".t2-sq"); let px = 0, py = 0, x = 0, y = 0; drag(b, (dx, dy) => { x = px + dx; y = py + dy; b.style.transform = `translate(${x}px,${y}px)`; }, () => { px = Math.round(x / 50) * 50; py = Math.round(y / 50) * 50; b.style.transform = `translate(${px}px,${py}px)`; }); });
  add("t2-pendulum", "Pendulum Physics", "Pro FX", "Clic para balancear; se amortigua solo.", '<button class="t2-pend">🏷️</button>', ".t2-pend{font-size:60px;background:none;border:0;transform-origin:top;cursor:pointer}",
    (r) => { const b = q(r, ".t2-pend"); b.addEventListener("click", () => b.animate([40, -30, 20, -12, 5, 0].map((d) => ({ transform: `rotate(${d}deg)` })), 1800)); });
  add("t2-cursor", "Magnetic Cursor Follower", "Pro FX", "Un punto sigue al puntero y crece sobre el texto.", '<div class="t2-area t2-cur"><b>Pásame</b><i class="t2-dot"></i></div>', ".t2-cur{position:relative}.t2-dot{position:absolute;left:0;top:0;width:18px;height:18px;margin:-9px;border-radius:50%;background:#22d3ee88;pointer-events:none;transition:transform .08s,scale .2s}b:hover+.t2-dot{scale:3}",
    (r) => { const a = q(r, ".t2-area"); a.addEventListener("pointermove", (e) => { const [x, y] = point(a, e); q(r, ".t2-dot").style.transform = `translate(${x}px,${y}px)`; }); });
  add("t2-torch", "Spotlight Torch Mask", "Pro FX", "Solo se ilumina donde apunta el cursor.", '<div class="t2-area t2-torch">🔦 Mensaje secreto</div>', ".t2-torch{--x:50%;--y:50%;background:#27272a;font-size:24px;mask:radial-gradient(circle 60px at var(--x) var(--y),#000 60%,#0001)}",
    (r) => { const a = q(r, ".t2-torch"); a.addEventListener("pointermove", (e) => { const [x, y] = point(a, e); a.style.setProperty("--x", x + "px"); a.style.setProperty("--y", y + "px"); }); });
  add("t2-compare", "Before/After Slider", "Layout", "Desliza para comparar.", '<div class="t2-cmp"><div>Antes</div><div class="t2-after">Después</div><input type="range" aria-label="Comparar"></div>', ".t2-cmp{position:relative;width:260px;height:150px}.t2-cmp div{position:absolute;inset:0;display:grid;place-items:center;background:#3f3f46;color:#fff}.t2-cmp .t2-after{background:#4f46e5;clip-path:inset(0 0 0 50%)}.t2-cmp input{position:absolute;bottom:8px;width:100%}",
    (r) => q(r, "input").addEventListener("input", (e) => (q(r, ".t2-after").style.clipPath = `inset(0 0 0 ${e.target.value}%)`)));
  add("t2-hold", "Hold-to-Confirm", "Botones", "Mantén presionado 1.2 s para confirmar.", '<button class="t2-hold">Mantén presionado</button>', ".t2-hold{padding:14px 28px;border-radius:99px;border:1px solid #555;color:#fff;background:linear-gradient(#dc2626,#dc2626) no-repeat #18181b;background-size:0 100%;touch-action:none}",
    (r) => { const b = q(r, "button"); let a; b.addEventListener("pointerdown", () => { a = b.animate({ backgroundSize: ["0 100%", "100% 100%"] }, { duration: 1200, fill: "forwards" }); a.onfinish = () => (b.textContent = "✓ Confirmado"); }); ["pointerup", "pointerleave"].forEach((n) => b.addEventListener(n, () => a?.playState === "running" && a.cancel())); });
  add("t2-password", "Password Strength Meter", "Inputs", "La barra cambia de largo y color.", '<div><input class="t2-in" type="password" placeholder="Contraseña"><div class="t2-meter"></div></div>', ".t2-meter{height:6px;width:0;margin-top:8px;border-radius:9px;transition:.3s}",
    (r) => q(r, "input").addEventListener("input", (e) => { const v = e.target.value; const n = [v.length > 7, /[A-Z]/.test(v), /\d/.test(v), /\W/.test(v)].filter(Boolean).length; const m = q(r, ".t2-meter"); m.style.width = n * 25 + "%"; m.style.background = `hsl(${n * 30} 80% 50%)`; }));
  add("t2-otp", "OTP Auto-Advance Pulse", "Inputs", "Cada casilla brilla y pasa a la siguiente.", '<div class="t2-otp">' + '<input class="t2-in" maxlength="1" inputmode="numeric">'.repeat(4) + "</div>", ".t2-otp{display:flex;gap:8px}.t2-otp input{width:44px;text-align:center}",
    (r) => r.querySelectorAll("input").forEach((i) => i.addEventListener("input", () => { if (!i.value) return; i.animate({ boxShadow: ["0 0 0 0 #6366f1", "0 0 0 9px transparent"] }, 500); i.nextElementSibling?.focus(); })));
  add("t2-range", "Range Slider Bubble", "Inputs", "Una burbuja sigue al control.", '<div class="t2-rg"><output>50</output><input type="range"></div>', ".t2-rg{width:240px}.t2-rg input{width:100%}.t2-rg output{display:block;width:36px;margin-left:calc(50% - 18px);text-align:center;background:#6366f1;color:#fff;border-radius:8px}",
    (r) => q(r, "input").addEventListener("input", (e) => { const o = q(r, "output"), v = e.target.value; o.textContent = v; o.style.marginLeft = `calc(${v}% - ${v * 0.36}px)`; }));
  add("t2-chips", "Tag Chip Add & Remove", "Inputs", "Escribe y presiona Enter; clic para borrar.", '<div><input class="t2-in" placeholder="Etiqueta + Enter"><div class="t2-chips"></div></div>', ".t2-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;width:220px}.t2-chips button{border:0;border-radius:99px;padding:5px 12px;background:#4f46e5;color:#fff}",
    (r) => q(r, "input").addEventListener("keydown", (e) => { const i = e.target; if (e.key !== "Enter" || !i.value.trim()) return; const c = document.createElement("button"); c.textContent = i.value.trim() + " ×"; c.onclick = () => (c.animate({ scale: [1, 0] }, 200).onfinish = () => c.remove()); q(r, ".t2-chips").append(c); c.animate({ scale: [0, 1] }, 250); i.value = ""; }));
  add("t2-scramble", "Text Scramble", "Texto", "Caracteres aleatorios hasta formar la palabra.", '<h2 class="t2-scr">MOTIONVAULT</h2>', ".t2-scr{font-family:monospace;letter-spacing:3px}",
    (r) => { const h = q(r, "h2"), word = "MOTIONVAULT"; let n = 0; const t = setInterval(() => { h.textContent = [...word].map((c, i) => (i < n ? c : "#$%&@*"[Math.floor(Math.random() * 6)])).join(""); n += 0.4; if (n > word.length + 1 || !h.isConnected) clearInterval(t); }, 50); });
})();
