/* Tanda 12: catorce familias de diez */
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
  /* ~ es el valor de la variante y $ el nombre único */
  const fam = (p, cat, desc, inner, css, list, js) => list.split(";;").forEach((row, i) => {
    const [title, value] = row.split("|"), id = p + i, v = (s) => s.replaceAll("~", value).replaceAll("$", "t12-" + id);
    add(id, title, cat, desc, inner.replaceAll("~", value), v(css), js && new Function("r", js.replaceAll("~", value)));
  });
  const letters = "<h2>" + [..."VAULT"].map((c, i) => `<span style="--n:${i}">${c}</span>`).join("") + "</h2>";
  fam("st", "Texto", "Entrada letra por letra; usa Repetir.", letters, "& h2{display:flex;font-size:46px}& span{animation:$ .8s calc(var(--n)*.1s) both}@keyframes ${from{~}}",
    "Letters From Left|translate:-30px;opacity:0;;Letters From Right|translate:30px;opacity:0;;Letters Stretch Up|scale:1 3;opacity:0;;Letters Squash|scale:3 .2;;Letters Tumble|rotate:90deg;translate:0 -30px;opacity:0;;Letters Zoom Back|scale:3;opacity:0;;Letters Colorize|color:#f43f5e;opacity:0;;Letters Skew|transform:skewX(50deg);opacity:0;;Letters Glow In|text-shadow:0 0 30px #22d3ee;color:transparent;;Letters Door|transform:perspective(200px) rotateY(120deg);opacity:0");
  const card = "& b{width:150px;height:96px;border-radius:14px;display:grid;place-items:center;background:#0e7490;";
  fam("in", "Layout", "Entrada de tarjeta; usa Repetir.", "<b>Card</b>", card + "animation:$ 1s cubic-bezier(.34,1.3,.64,1) both}@keyframes ${from{~}}",
    "Enter Top Left|translate:-180px -120px;opacity:0;;Enter Top Right|translate:180px -120px;opacity:0;;Enter Bottom Left|translate:-180px 120px;opacity:0;;Enter Spiral|rotate:-540deg;scale:0;translate:100px;;Enter Tilted|rotate:25deg;scale:.4;opacity:0;;Enter Thin Line|scale:0 .05;;Enter From Depth|transform:perspective(300px) translateZ(-900px);opacity:0;;Enter Over Screen|scale:4;filter:blur(10px);opacity:0;;Enter Hinge Right|transform:perspective(400px) rotateY(-100deg);transform-origin:right;;Enter Color Shift|filter:hue-rotate(360deg);opacity:0");
  fam("out", "Layout", "Salida y regreso en bucle.", "<b>Card</b>", card + "animation:$ 1.6s ease-in-out infinite alternate}@keyframes ${0%,35%{opacity:1}to{opacity:0;~}}",
    "Exit Up|translate:0 -90px;;Exit Down|translate:0 90px;;Exit Left|translate:-200px;;Exit Right|translate:200px;;Exit Shrink|scale:0;;Exit Explode|scale:2.5;filter:blur(12px);;Exit Spin|rotate:720deg;scale:0;;Exit Flatten|scale:1.5 0;;Exit Flip|transform:rotateX(90deg);;Exit Circle|border-radius:50%;scale:.1");
  fam("tap", "Botones", "Mantén presionado el botón.", "<button>Presióname</button>", "& button{padding:14px 28px;border:0;border-radius:12px;background:#be185d;color:#fff;transition:.2s;cursor:pointer}& button:active{~}",
    "Tap Squash|scale:1.2 .7;;Tap Stretch|scale:.8 1.3;;Tap Rotate|rotate:12deg;;Tap Sink|translate:0 8px;;Tap Flash|filter:brightness(2.5);;Tap Ring|box-shadow:0 0 0 10px #f9a8d4;;Tap Morph|border-radius:50%;;Tap Color Swap|background:#0891b2;;Tap Blur|filter:blur(3px);;Tap Letter Burst|letter-spacing:8px");
  fam("sp", "Loaders", "Spinner en bucle.", "<i></i>", "& i{width:60px;height:60px;box-sizing:border-box;border-radius:50%;animation:$ 1.1s linear infinite;~}@keyframes ${to{rotate:360deg}}",
    "Spinner Half|border:6px solid #333;border-block-start-color:#22d3ee;border-inline-end-color:#22d3ee;;Spinner Thin|border-top:2px solid #fff;;Spinner Thick|border:14px solid #312e81;border-top-color:#a5b4fc;;Spinner Tri Color|border:6px solid;border-color:#f43f5e #facc15 #22c55e transparent;;Spinner Dotted|border:8px dotted #f472b6;;Spinner Groove|border:10px groove #64748b;;Spinner Crescent|box-shadow:inset 8px 0 #a855f7;;Spinner Orbit Dot|background:radial-gradient(circle 7px at 50% 8px,#fff 95%,transparent);;Spinner Pinwheel|background:repeating-conic-gradient(#38bdf8 0 45deg,transparent 0 90deg);;Spinner Ticks|background:repeating-conic-gradient(#fff 0 8deg,transparent 0 30deg);mask:radial-gradient(transparent 55%,#000 57%)");
  fam("bar", "Loaders", "Barra de carga en bucle.", "<i></i>", "& i{width:220px;height:14px;border-radius:9px;background:#22c55e;animation:$ 1.4s ease-in-out infinite}@keyframes ${~}",
    "Bar Grow|from{scale:0 1};;Bar Slide|from{translate:-260px}to{translate:260px};;Bar Bounce|50%{scale:.3 1;translate:80px};;Bar Blink|50%{opacity:.1};;Bar Thicken|50%{scale:1 3};;Bar Hue|to{filter:hue-rotate(360deg)};;Bar Center Open|0%,to{clip-path:inset(0 50%)}50%{clip-path:inset(0)};;Bar Steps|from{clip-path:inset(0 100% 0 0);animation-timing-function:steps(8)};;Bar Glow|50%{box-shadow:0 0 24px #22c55e};;Bar Skew|50%{transform:skewX(45deg)}");
  fam("bg", "Fondos", "Degradado en movimiento.", "", "&{background:linear-gradient(120deg,~);background-size:300% 300%;animation:$ 6s ease infinite alternate}@keyframes ${to{background-position:100% 100%}}",
    "Sunset Flow|#f97316,#db2777,#6d28d9;;Ocean Flow|#0c4a6e,#06b6d4,#1e3a8a;;Forest Flow|#052e16,#16a34a,#a3e635;;Candy Flow|#f9a8d4,#a5b4fc,#99f6e4;;Lava Flow|#450a0a,#dc2626,#f59e0b;;Galaxy Flow|#020617,#4c1d95,#be185d;;Mint Flow|#064e3b,#34d399,#ecfeff;;Gold Flow|#713f12,#fde047,#a16207;;Mono Flow|#000,#71717a,#18181b;;Cyber Flow|#f0abfc,#22d3ee,#0f172a");
  fam("gt", "Texto", "Degradado que recorre el texto.", "<h2>MOTION</h2>", "& h2{font-size:48px;background:linear-gradient(90deg,~);background-size:200%;background-clip:text;-webkit-background-clip:text;color:transparent;animation:$ 3s linear infinite alternate}@keyframes ${to{background-position:100%}}",
    "Sunset Text|#f97316,#db2777,#8b5cf6;;Ocean Text|#38bdf8,#2563eb,#5eead4;;Lime Text|#a3e635,#10b981,#fef08a;;Candy Text|#f9a8d4,#c4b5fd,#67e8f9;;Fire Text|#fde047,#f97316,#dc2626;;Ice Text|#fff,#7dd3fc,#818cf8;;Gold Text|#a16207,#fef9c3,#ca8a04;;Silver Text|#71717a,#fff,#a1a1aa;;Toxic Text|#4ade80,#facc15,#a855f7;;Rose Text|#fb7185,#fecdd3,#e11d48");
  fam("fun", "Divertidas", "Figura geométrica que camina con un balanceo suave.", "<span>MV</span>", "& span{display:grid;place-items:center;width:76px;height:76px;border-radius:24px;background:linear-gradient(145deg,#38bdf8,#6366f1);font-size:20px;font-weight:800;box-shadow:0 14px 34px #4f46e566;animation:$ 1.3s ease-in-out infinite alternate}@keyframes ${from{translate:-24px 0;rotate:-12deg}to{translate:24px 0;rotate:12deg}}",
    "Baldosa caminante|geometría");
  add("fun1", "Anillo espectral", "Divertidas", "Un anillo luminoso aparece y desaparece mientras gira.", '<div class="fun-ghost-ring"><i></i></div>', "& .fun-ghost-ring{width:76px;height:76px;border:3px solid #a78bfa;border-radius:50%;position:relative;box-shadow:0 0 28px #8b5cf688;animation:t12GhostTurn 3s linear infinite}& .fun-ghost-ring::before,& .fun-ghost-ring::after{content:\"\";position:absolute;inset:12px;border:2px solid #67e8f9;border-radius:50%;transform:rotateX(65deg)}& .fun-ghost-ring::after{transform:rotateY(65deg)}& .fun-ghost-ring i{position:absolute;inset:29px;border-radius:50%;background:#fff;box-shadow:0 0 18px #fff}@keyframes t12GhostTurn{to{transform:rotate(360deg)}}");
  add("fun2", "Cometa fugaz", "Divertidas", "Una esfera deja una estela de luz al cruzar el escenario.", '<div class="fun-comet"><i></i></div>', "& .fun-comet{position:relative;width:110px;height:4px;background:linear-gradient(90deg,transparent,#38bdf8);border-radius:9px;animation:t12Comet 1.8s ease-in-out infinite alternate}& .fun-comet i{position:absolute;right:-7px;top:50%;width:18px;height:18px;translate:0 -50%;border-radius:50%;background:#e0f2fe;box-shadow:0 0 20px 6px #38bdf8}@keyframes t12Comet{from{translate:-70px 30px;scale:.65}to{translate:70px -30px;scale:1}}");
  add("fun3", "Prisma giratorio", "Divertidas", "Un prisma multicolor gira sobre su eje con perspectiva.", '<div class="fun-prism"></div>', "& .fun-prism{width:74px;height:74px;border:2px solid #e9d5ff;border-radius:14px;background:conic-gradient(from 0deg,#22d3ee,#8b5cf6,#f472b6,#facc15,#22d3ee);box-shadow:0 0 30px #8b5cf677;animation:t12Prism 2.6s ease-in-out infinite alternate}@keyframes t12Prism{to{transform:perspective(180px) rotateX(55deg) rotateY(180deg) rotateZ(25deg);border-radius:50%}}");
  add("fun4", "Ondas resonantes", "Divertidas", "Anillos concéntricos se expanden como una señal sonora.", '<div class="fun-rings"><i></i><i></i><i></i></div>', "& .fun-rings{position:relative;width:120px;height:120px;display:grid;place-items:center}& .fun-rings i{position:absolute;width:24px;height:24px;border:2px solid #67e8f9;border-radius:50%;animation:t12Ring 1.8s ease-out infinite}& .fun-rings i:nth-child(2){animation-delay:.6s}& .fun-rings i:nth-child(3){animation-delay:1.2s}@keyframes t12Ring{to{width:112px;height:112px;opacity:0;box-shadow:0 0 24px #22d3ee}}");
  add("fun5", "Circuito neón", "Divertidas", "Pulsos de luz recorren una pequeña placa electrónica.", '<div class="fun-circuit"><i></i><i></i><i></i><b></b></div>', "& .fun-circuit{position:relative;width:112px;height:78px;border:2px solid #334155;border-radius:12px;background:linear-gradient(90deg,transparent 48%,#334155 49% 51%,transparent 52%),linear-gradient(transparent 48%,#334155 49% 51%,transparent 52%);box-shadow:0 0 20px #0ea5e944}& .fun-circuit i{position:absolute;width:10px;height:10px;border-radius:50%;background:#22d3ee;box-shadow:0 0 14px #22d3ee;animation:t12Circuit 1.2s ease-in-out infinite alternate}& .fun-circuit i:nth-child(1){left:12px;top:12px}& .fun-circuit i:nth-child(2){right:12px;top:34px;animation-delay:.3s}& .fun-circuit i:nth-child(3){left:48px;bottom:8px;animation-delay:.6s}& .fun-circuit b{position:absolute;inset:27px 44px;border:2px solid #a78bfa;border-radius:6px;box-shadow:0 0 12px #8b5cf6}@keyframes t12Circuit{to{opacity:.25;scale:.6}}");
  add("fun6", "Núcleo líquido", "Divertidas", "Una forma orgánica cambia de silueta y color en un bucle.", '<div class="fun-liquid"></div>', "& .fun-liquid{width:82px;height:82px;background:linear-gradient(135deg,#22d3ee,#8b5cf6 55%,#f472b6);filter:drop-shadow(0 0 20px #8b5cf677);animation:t12Liquid 4s ease-in-out infinite alternate}@keyframes t12Liquid{0%{border-radius:44% 56% 62% 38%/42% 38% 62% 58%;rotate:0deg}50%{border-radius:63% 37% 42% 58%/58% 64% 36% 42%;scale:1.18}100%{border-radius:38% 62% 35% 65%/44% 52% 48% 56%;rotate:180deg;filter:hue-rotate(80deg) drop-shadow(0 0 20px #8b5cf677)}}");
  add("fun7", "Salto elástico", "Divertidas", "Una pieza rebota y se aplasta al tocar el suelo.", '<div class="fun-bouncer"></div><div class="fun-shadow"></div>', "& .fun-bouncer{width:58px;height:58px;border-radius:16px;background:linear-gradient(145deg,#fb7185,#f97316);box-shadow:0 12px 28px #f9731644;animation:t12Bounce .9s cubic-bezier(.36,.07,.19,.97) infinite alternate}& .fun-shadow{position:absolute;bottom:52px;width:56px;height:10px;border-radius:50%;background:#0008;filter:blur(5px);animation:t12Shadow .9s ease-in-out infinite alternate}@keyframes t12Bounce{0%{translate:0 28px;scale:1.2 .72}75%{scale:.9 1.12}100%{translate:0 -45px;rotate:12deg}}@keyframes t12Shadow{to{scale:.5;opacity:.3}}");
  add("fun8", "Espiral cromática", "Divertidas", "Un remolino de color gira y se contrae rítmicamente.", '<div class="fun-spiral"></div>', "& .fun-spiral{width:88px;height:88px;border-radius:50%;background:conic-gradient(from 20deg,#22d3ee 0 18%,transparent 19% 25%,#a78bfa 26% 45%,transparent 46% 52%,#f472b6 53% 72%,transparent 73% 79%,#facc15 80%);mask:radial-gradient(circle,transparent 0 22%,#000 24% 100%);animation:t12Spiral 2s linear infinite}& .fun-spiral::after{content:\"\";position:absolute;inset:28px;border-radius:50%;background:#fff;box-shadow:0 0 18px #fff}@keyframes t12Spiral{to{rotate:360deg;scale:.82}}");
  add("fun9", "Órbita magnética", "Divertidas", "Dos satélites recorren órbitas inclinadas alrededor de un núcleo.", '<div class="fun-orbit"><i></i><b></b><span></span></div>', "& .fun-orbit{position:relative;width:100px;height:100px;border:2px solid #475569;border-radius:50%;animation:t12Orbit 3s linear infinite}& .fun-orbit::before{content:\"\";position:absolute;inset:18px -2px;border:2px solid #a78bfa;border-radius:50%;rotate:55deg}& .fun-orbit i,& .fun-orbit b{position:absolute;width:14px;height:14px;border-radius:50%;background:#67e8f9;box-shadow:0 0 16px #22d3ee}& .fun-orbit i{left:4px;top:15px}& .fun-orbit b{right:5px;bottom:13px;background:#f472b6;box-shadow:0 0 16px #ec4899}& .fun-orbit span{position:absolute;inset:37px;border-radius:50%;background:#f8fafc;box-shadow:0 0 24px #c4b5fd}@keyframes t12Orbit{to{transform:rotate(360deg)}}");
  fam("egg", "Easter Eggs", "Haz clic cinco veces para descubrir el secreto.", "<button>◇</button>", "& button{font-size:70px;background:none;border:0;cursor:pointer}", 
    "Secreto del círculo|●;;Secreto del punto|○;;Secreto del rombo|■;;Secreto de la estrella|◆;;Secreto del cuadro|★;;Secreto del triángulo|▲;;Secreto del anillo|◉;;Secreto de la diana|✦;;Secreto del destello|✚;;Secreto de la cruz|◇",
    'const b = r.querySelector("button"); let n = 0; b.onclick = () => { b.animate({ rotate: ["-15deg", "15deg", "0deg"] }, 250); if (++n === 5) b.textContent = "~"; };');
  const spawn = (ev) => `const a = r.firstElementChild; a.${ev} = (e) => { const b = a.getBoundingClientRect(), p = document.createElement("em"); p.textContent = "~"; p.style.left = e.clientX - b.left + "px"; p.style.top = e.clientY - b.top + "px"; a.append(p); p.animate({ translate: ["0 0", "0 -60px"], opacity: [1, 0], rotate: ["0deg", "90deg"] }, 900).onfinish = () => p.remove(); };`;
  const em = "& em{position:absolute;pointer-events:none;font-style:normal;font-size:22px}";
  fam("tr", "Mouse", "Mueve el cursor para dejar un rastro.", "Mueve el cursor ~", em,
    "Rastro de rombos|●;;Rastro de asteriscos|○;;Rastro de triángulos|■;;Rastro musical|◆;;Rastro de destellos|★;;Rastro de estrellas|▲;;Rastro de cruces|◉;;Rastro de puntos|✦;;Rastro de cuadros|✚;;Rastro de anillos|◇", spawn("onpointermove"));
  fam("ck", "Mouse", "Haz clic para soltar partículas.", "Haz clic ~", em,
    "Clic de confeti|●;;Clic de círculos|○;;Clic de corazones|■;;Clic de dianas|◆;;Clic de cuadros|✦;;Clic de anillos|★;;Clic de triángulos|▲;;Clic de rombos|◉;;Clic de estrellas|✦;;Clic de puntos|✚", spawn("onclick"));
  fam("fc", "Inputs", "Efecto al enfocar el campo.", '<input placeholder="Haz clic aquí">', "& input{padding:12px;width:200px;border:2px solid #52525b;border-radius:8px;background:#18181b;color:#fff;outline:0;transition:.35s}& input:focus{~}",
    "Focus Grow|scale:1.15;;Focus Lift|translate:0 -8px;box-shadow:0 12px 20px #000;;Focus Pill|border-radius:99px;border-color:#22d3ee;;Focus Widen|width:270px;;Focus Invert|background:#fff;color:#000;;Focus Ring Offset|outline:2px solid #f472b6;outline-offset:6px;;Focus Underline|border-color:transparent transparent #4ade80;border-radius:0;;Focus Tilt|rotate:-3deg;;Focus Neon|box-shadow:0 0 20px #a855f7;border-color:#a855f7;;Focus Tracking|letter-spacing:4px;border-color:#facc15");
  const pixelShadow = (map, colors) => map
    .flatMap((row, y) => [...row].map((cell, x) => colors[cell] && `${x * 8}px ${y * 8}px 0 ${colors[cell]}`))
    .filter(Boolean)
    .join(",");
  const pixelIcon = (index, title, description, map, colors, animation) => {
    const id = `t12-px${index}`;
    const frames = {
      diamond: "0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(45deg)}",
      circle: "0%,100%{transform:scale(.92)}50%{transform:scale(1.08)}",
      square: "0%,100%{transform:rotate(0)}50%{transform:rotate(90deg)}",
      target: "0%,100%{transform:scale(1)}50%{transform:scale(1.12)}",
      cross: "0%,100%{transform:rotate(0)}50%{transform:rotate(45deg)}",
      dot: "0%,100%{transform:scale(.7);opacity:.7}50%{transform:scale(1.15);opacity:1}",
      triangle: "0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-7px) rotate(8deg)}",
      star: "0%,100%{transform:rotate(0) scale(.9)}50%{transform:rotate(45deg) scale(1.12)}",
      ring: "0%,100%{transform:scale(.9)}50%{transform:scale(1.1)}",
      spark: "0%,100%{transform:rotate(0) scale(.65);opacity:.65}50%{transform:rotate(45deg) scale(1.12);opacity:1}",
    }[animation];
    const css = `& .t12-pixel{display:block;width:8px;height:8px;margin:0 64px 64px 0;image-rendering:pixelated;filter:drop-shadow(0 5px 0 rgba(0,0,0,.42));will-change:transform,opacity;box-shadow:${pixelShadow(map, colors)};animation:${id} 1.2s steps(4) infinite alternate}@keyframes ${id}{${frames}}`;
    add(`px${index}`, title, "Pixel Art", description, '<i class="t12-pixel"></i>', css);
  };
  pixelIcon(0, "Arcade Diamond", "Diamante de arcade con facetas, brillo y flotación por cuadros.",
    ["...o...", "..ohc..", ".oohcdo", "ohhccdo", ".ocddo.", "..odo..", "...o..."],
    { o: "#172554", h: "#e0f2fe", c: "#38bdf8", d: "#0369a1" }, "diamond");
  pixelIcon(1, "Retro Circle", "Esfera retro con contorno oscuro, volumen y pulso suave.",
    ["..ooo..", ".ohhco.", "ohccdo.", "occcdo.", "ocdddo.", ".odddo.", "..ooo.."],
    { o: "#12372a", h: "#bbf7d0", c: "#22c55e", d: "#15803d" }, "circle");
  pixelIcon(2, "Retro Square", "Bloque cuadrado con bisel iluminado y giro escalonado.",
    ["ooooooo", "ohhccdo", "ohccddo", "occcddo", "ocddddd", "odddddd", "ooooooo"],
    { o: "#431407", h: "#fed7aa", c: "#fb923c", d: "#c2410c" }, "square");
  pixelIcon(3, "Arcade Target", "Diana de arcade con anillos concéntricos y pulso.",
    ["...ooo...", "..orrro..", ".orrwwro.", "orrwwrrro", "orwrrywro", "orrwwrrro", ".orrwwro.", "..orrro..", "...ooo..."],
    { o: "#3f1728", r: "#ef4444", w: "#fef2f2", y: "#fef08a" }, "target");
  pixelIcon(4, "Retro Cross", "Cruz pixelada con volumen y rotación por pasos.",
    ["...ooo...", "...ohh...", "...ocd...", "ooocdooo", "ohhccddo", "...ocd...", "...ocd...", "...ohh...", "...ooo..."],
    { o: "#312e81", h: "#e0e7ff", c: "#818cf8", d: "#4f46e5" }, "cross");
  pixelIcon(5, "Retro Dot", "Punto arcade brillante que late con una sombra de contacto.",
    ["..ooo..", ".ohhco.", "ohccdo.", "occcdo.", "ohccdo.", ".odddo.", "..ooo.."],
    { o: "#4a044e", h: "#f5d0fe", c: "#d946ef", d: "#86198f" }, "dot");
  pixelIcon(6, "Retro Triangle", "Triángulo pixelado con borde oscuro y rebote corto.",
    ["...o...", "..ohd..", "..ohd..", ".ohhcd.", ".occcd.", "occcddo", "ooooooo"],
    { o: "#422006", h: "#fef3c7", c: "#fbbf24", d: "#b45309" }, "triangle");
  pixelIcon(7, "Retro Star", "Estrella pixelada con destello y giro rítmico.",
    ["...o...", "...h...", "o..c..o", ".occcdo.", "..ccdo..", ".odddo.", "o..o..o"],
    { o: "#422006", h: "#fef9c3", c: "#fde047", d: "#ca8a04" }, "star");
  pixelIcon(8, "Retro Ring", "Anillo pixelado con luz lateral y respiración.",
    ["..ooooo..", ".ohhhhdo.", "ohh...hdo", "oh.....do", "oh.....do", "oh.....do", ".oddddoo.", "..ooooo.."],
    { o: "#164e63", h: "#a5f3fc", d: "#0891b2" }, "ring");
  pixelIcon(9, "Retro Spark", "Destello de cuatro puntas con brillo escalonado.",
    ["....o....", "....h....", "..oocoo..", "oohccdoo", "..ocdoo..", "....d....", "....o...."],
    { o: "#713f12", h: "#fef3c7", c: "#facc15", d: "#d97706" }, "spark");
})();
