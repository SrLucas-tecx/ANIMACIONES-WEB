/* Tanda 15: sprites pixel art HD y botón RPG */
(() => {
  const BASE = `.t15-box {
  position: relative;
  overflow: hidden;
  width: 300px;
  height: 200px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background:
    radial-gradient(circle at 50% 42%, var(--t15-glow, rgba(56, 189, 248, 0.22)), transparent 60%),
    linear-gradient(180deg, #121024 0%, #1b1734 72%, #0e0c1b 100%);
  image-rendering: pixelated;
  user-select: none;
}
.t15-sprite { --p: 8px; position: relative; z-index: 2; will-change: transform; }
.t15-sprite::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: var(--p);
  height: var(--p);
  background: transparent;
}
.t15-shadow {
  position: relative;
  z-index: 1;
  width: 72px;
  height: 12px;
  border-radius: 999px;
  background: rgba(6, 5, 14, 0.62);
  will-change: transform, opacity;
}`;

  const items = [
    {
      id: "px-slime-hd",
      title: "Slime Bounce HD",
      description: "Slime pixel art con sombreado, rubor y squash & stretch.",
      howTo: "El sprite se construye con box-shadow por celdas; sus saltos y la sombra de contacto animan transform y opacity.",
      section: "anim",
      html: `<div class="t15-box t15-scene-slime"><div class="t15-sprite t15-slime"></div><div class="t15-shadow"></div></div>`,
      css: `.t15-scene-slime { --t15-glow: rgba(34, 211, 238, 0.24); }
.t15-slime {
  --p: 8px;
  --c-o: #0d1b2a;
  --c-d: #0f5c80;
  --c-b: #1ca3c4;
  --c-l: #5fe3f0;
  --c-w: #e8ffff;
  --c-e: #0b132b;
  --c-bl: #ff7aa2;
  width: calc(var(--p) * 12);
  height: calc(var(--p) * 9);
  transform-origin: bottom center;
  animation: t15SlimeJump 1.15s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
}
.t15-slime::before {
  box-shadow:
    calc(var(--p)*4) 0 0 var(--c-o), calc(var(--p)*5) 0 0 var(--c-o), calc(var(--p)*6) 0 0 var(--c-o), calc(var(--p)*7) 0 0 var(--c-o),
    calc(var(--p)*2) var(--p) 0 var(--c-o), calc(var(--p)*3) var(--p) 0 var(--c-o), calc(var(--p)*4) var(--p) 0 var(--c-l), calc(var(--p)*5) var(--p) 0 var(--c-l), calc(var(--p)*6) var(--p) 0 var(--c-l), calc(var(--p)*7) var(--p) 0 var(--c-l), calc(var(--p)*8) var(--p) 0 var(--c-o), calc(var(--p)*9) var(--p) 0 var(--c-o),
    var(--p) calc(var(--p)*2) 0 var(--c-o), calc(var(--p)*2) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*3) calc(var(--p)*2) 0 var(--c-w), calc(var(--p)*4) calc(var(--p)*2) 0 var(--c-w), calc(var(--p)*5) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*6) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*7) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*8) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*9) calc(var(--p)*2) 0 var(--c-b), calc(var(--p)*10) calc(var(--p)*2) 0 var(--c-o),
    var(--p) calc(var(--p)*3) 0 var(--c-o), calc(var(--p)*2) calc(var(--p)*3) 0 var(--c-l), calc(var(--p)*3) calc(var(--p)*3) 0 var(--c-w), calc(var(--p)*4) calc(var(--p)*3) 0 var(--c-l), calc(var(--p)*5) calc(var(--p)*3) 0 var(--c-l), calc(var(--p)*6) calc(var(--p)*3) 0 var(--c-b), calc(var(--p)*7) calc(var(--p)*3) 0 var(--c-b), calc(var(--p)*8) calc(var(--p)*3) 0 var(--c-b), calc(var(--p)*9) calc(var(--p)*3) 0 var(--c-b), calc(var(--p)*10) calc(var(--p)*3) 0 var(--c-o),
    0 calc(var(--p)*4) 0 var(--c-o), var(--p) calc(var(--p)*4) 0 var(--c-l), calc(var(--p)*2) calc(var(--p)*4) 0 var(--c-l), calc(var(--p)*3) calc(var(--p)*4) 0 var(--c-b), calc(var(--p)*4) calc(var(--p)*4) 0 var(--c-e), calc(var(--p)*5) calc(var(--p)*4) 0 var(--c-b), calc(var(--p)*6) calc(var(--p)*4) 0 var(--c-b), calc(var(--p)*7) calc(var(--p)*4) 0 var(--c-e), calc(var(--p)*8) calc(var(--p)*4) 0 var(--c-b), calc(var(--p)*9) calc(var(--p)*4) 0 var(--c-b), calc(var(--p)*10) calc(var(--p)*4) 0 var(--c-d), calc(var(--p)*11) calc(var(--p)*4) 0 var(--c-o),
    0 calc(var(--p)*5) 0 var(--c-o), var(--p) calc(var(--p)*5) 0 var(--c-b), calc(var(--p)*2) calc(var(--p)*5) 0 var(--c-b), calc(var(--p)*3) calc(var(--p)*5) 0 var(--c-bl), calc(var(--p)*4) calc(var(--p)*5) 0 var(--c-b), calc(var(--p)*5) calc(var(--p)*5) 0 var(--c-b), calc(var(--p)*6) calc(var(--p)*5) 0 var(--c-b), calc(var(--p)*7) calc(var(--p)*5) 0 var(--c-b), calc(var(--p)*8) calc(var(--p)*5) 0 var(--c-bl), calc(var(--p)*9) calc(var(--p)*5) 0 var(--c-b), calc(var(--p)*10) calc(var(--p)*5) 0 var(--c-d), calc(var(--p)*11) calc(var(--p)*5) 0 var(--c-o),
    0 calc(var(--p)*6) 0 var(--c-o), var(--p) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*2) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*3) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*4) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*5) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*6) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*7) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*8) calc(var(--p)*6) 0 var(--c-b), calc(var(--p)*9) calc(var(--p)*6) 0 var(--c-d), calc(var(--p)*10) calc(var(--p)*6) 0 var(--c-d), calc(var(--p)*11) calc(var(--p)*6) 0 var(--c-o),
    var(--p) calc(var(--p)*7) 0 var(--c-o), calc(var(--p)*2) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*3) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*4) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*5) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*6) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*7) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*8) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*9) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*10) calc(var(--p)*7) 0 var(--c-o),
    calc(var(--p)*2) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*3) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*4) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*5) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*6) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*7) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*8) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*9) calc(var(--p)*8) 0 var(--c-o);
}
.t15-scene-slime .t15-shadow { animation: t15SlimeShadow 1.15s cubic-bezier(0.28, 0.84, 0.42, 1) infinite; }
@keyframes t15SlimeJump {
  0%, 100% { transform: translateY(0) scale(1.12, 0.86); }
  20% { transform: translateY(-20px) scale(0.92, 1.1); }
  50% { transform: translateY(-30px) scale(1, 1); }
  80% { transform: translateY(-8px) scale(0.95, 1.06); }
}
@keyframes t15SlimeShadow {
  0%, 100% { transform: scaleX(1.15); opacity: 0.78; }
  50% { transform: scaleX(0.58); opacity: 0.34; }
}`,
    },
    {
      id: "px-heart-hd",
      title: "Shaded Heart RPG",
      description: "Corazón pixel art con sombreado ciruela y pulso de vida.",
      howTo: "Los tonos se dibujan celda por celda con box-shadow; el sprite late mientras su sombra de contacto se contrae.",
      section: "anim",
      html: `<div class="t15-box t15-scene-heart"><div class="t15-sprite t15-heart"></div><div class="t15-shadow"></div></div>`,
      css: `.t15-scene-heart { --t15-glow: rgba(244, 63, 94, 0.25); }
.t15-heart {
  --p: 8px;
  --c-o: #241028;
  --c-d: #8c1d40;
  --c-r: #d9264b;
  --c-l: #ff5c7c;
  --c-w: #ffd6e0;
  width: calc(var(--p) * 11);
  height: calc(var(--p) * 10);
  animation: t15Heartbeat 1.25s ease-in-out infinite;
}
.t15-heart::before {
  box-shadow:
    calc(var(--p)*2) 0 0 var(--c-o), calc(var(--p)*3) 0 0 var(--c-o), calc(var(--p)*7) 0 0 var(--c-o), calc(var(--p)*8) 0 0 var(--c-o),
    var(--p) var(--p) 0 var(--c-o), calc(var(--p)*2) var(--p) 0 var(--c-l), calc(var(--p)*3) var(--p) 0 var(--c-l), calc(var(--p)*4) var(--p) 0 var(--c-o), calc(var(--p)*6) var(--p) 0 var(--c-o), calc(var(--p)*7) var(--p) 0 var(--c-l), calc(var(--p)*8) var(--p) 0 var(--c-r), calc(var(--p)*9) var(--p) 0 var(--c-o),
    0 calc(var(--p)*2) 0 var(--c-o), var(--p) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*2) calc(var(--p)*2) 0 var(--c-w), calc(var(--p)*3) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*4) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*5) calc(var(--p)*2) 0 var(--c-o), calc(var(--p)*6) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*7) calc(var(--p)*2) 0 var(--c-l), calc(var(--p)*8) calc(var(--p)*2) 0 var(--c-r), calc(var(--p)*9) calc(var(--p)*2) 0 var(--c-r), calc(var(--p)*10) calc(var(--p)*2) 0 var(--c-o),
    0 calc(var(--p)*3) 0 var(--c-o), var(--p) calc(var(--p)*3) 0 var(--c-l), calc(var(--p)*2) calc(var(--p)*3) 0 var(--c-l), calc(var(--p)*3) calc(var(--p)*3) 0 var(--c-l), calc(var(--p)*4) calc(var(--p)*3) 0 var(--c-r), calc(var(--p)*5) calc(var(--p)*3) 0 var(--c-r), calc(var(--p)*6) calc(var(--p)*3) 0 var(--c-r), calc(var(--p)*7) calc(var(--p)*3) 0 var(--c-r), calc(var(--p)*8) calc(var(--p)*3) 0 var(--c-r), calc(var(--p)*9) calc(var(--p)*3) 0 var(--c-d), calc(var(--p)*10) calc(var(--p)*3) 0 var(--c-o),
    0 calc(var(--p)*4) 0 var(--c-o), var(--p) calc(var(--p)*4) 0 var(--c-r), calc(var(--p)*2) calc(var(--p)*4) 0 var(--c-r), calc(var(--p)*3) calc(var(--p)*4) 0 var(--c-r), calc(var(--p)*4) calc(var(--p)*4) 0 var(--c-r), calc(var(--p)*5) calc(var(--p)*4) 0 var(--c-r), calc(var(--p)*6) calc(var(--p)*4) 0 var(--c-r), calc(var(--p)*7) calc(var(--p)*4) 0 var(--c-r), calc(var(--p)*8) calc(var(--p)*4) 0 var(--c-d), calc(var(--p)*9) calc(var(--p)*4) 0 var(--c-d), calc(var(--p)*10) calc(var(--p)*4) 0 var(--c-o),
    var(--p) calc(var(--p)*5) 0 var(--c-o), calc(var(--p)*2) calc(var(--p)*5) 0 var(--c-r), calc(var(--p)*3) calc(var(--p)*5) 0 var(--c-r), calc(var(--p)*4) calc(var(--p)*5) 0 var(--c-r), calc(var(--p)*5) calc(var(--p)*5) 0 var(--c-r), calc(var(--p)*6) calc(var(--p)*5) 0 var(--c-r), calc(var(--p)*7) calc(var(--p)*5) 0 var(--c-d), calc(var(--p)*8) calc(var(--p)*5) 0 var(--c-d), calc(var(--p)*9) calc(var(--p)*5) 0 var(--c-o),
    calc(var(--p)*2) calc(var(--p)*6) 0 var(--c-o), calc(var(--p)*3) calc(var(--p)*6) 0 var(--c-r), calc(var(--p)*4) calc(var(--p)*6) 0 var(--c-r), calc(var(--p)*5) calc(var(--p)*6) 0 var(--c-r), calc(var(--p)*6) calc(var(--p)*6) 0 var(--c-d), calc(var(--p)*7) calc(var(--p)*6) 0 var(--c-d), calc(var(--p)*8) calc(var(--p)*6) 0 var(--c-o),
    calc(var(--p)*3) calc(var(--p)*7) 0 var(--c-o), calc(var(--p)*4) calc(var(--p)*7) 0 var(--c-r), calc(var(--p)*5) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*6) calc(var(--p)*7) 0 var(--c-d), calc(var(--p)*7) calc(var(--p)*7) 0 var(--c-o),
    calc(var(--p)*4) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*5) calc(var(--p)*8) 0 var(--c-d), calc(var(--p)*6) calc(var(--p)*8) 0 var(--c-o),
    calc(var(--p)*5) calc(var(--p)*9) 0 var(--c-o);
}
.t15-scene-heart .t15-shadow { width: 58px; animation: t15FloatShadow 1.25s ease-in-out infinite; }
@keyframes t15Heartbeat {
  0%, 100% { transform: translateY(0) scale(1); }
  14% { transform: translateY(-4px) scale(1.1); }
  28% { transform: translateY(0) scale(0.98); }
  42% { transform: translateY(-6px) scale(1.06); }
}
@keyframes t15FloatShadow {
  0%, 100% { transform: scaleX(1); opacity: 0.7; }
  42% { transform: scaleX(0.76); opacity: 0.45; }
}`,
    },
    {
      id: "px-coin-hd",
      title: "Gold Coin Spin",
      description: "Moneda RPG dorada con ranura grabada y destello.",
      howTo: "Box-shadow forma las celdas en distintos tonos de oro; scaleX simula el giro y una sombra acompaña el movimiento.",
      section: "anim",
      html: `<div class="t15-box t15-scene-coin"><div class="t15-sprite t15-coin"></div><div class="t15-shadow"></div></div>`,
      css: `.t15-scene-coin { --t15-glow: rgba(250, 204, 21, 0.24); }
.t15-coin {
  --p: 8px;
  --c-o: #3b1f0e;
  --c-s: #9e5316;
  --c-g: #e59a1a;
  --c-y: #ffd447;
  --c-w: #fff7c2;
  width: calc(var(--p) * 10);
  height: calc(var(--p) * 10);
  animation: t15CoinSpin 2s ease-in-out infinite;
}
.t15-coin::before {
  box-shadow:
    calc(var(--p)*3) 0 0 var(--c-o), calc(var(--p)*4) 0 0 var(--c-o), calc(var(--p)*5) 0 0 var(--c-o), calc(var(--p)*6) 0 0 var(--c-o),
    calc(var(--p)*2) var(--p) 0 var(--c-o), calc(var(--p)*3) var(--p) 0 var(--c-y), calc(var(--p)*4) var(--p) 0 var(--c-y), calc(var(--p)*5) var(--p) 0 var(--c-y), calc(var(--p)*6) var(--p) 0 var(--c-g), calc(var(--p)*7) var(--p) 0 var(--c-o),
    var(--p) calc(var(--p)*2) 0 var(--c-o), calc(var(--p)*2) calc(var(--p)*2) 0 var(--c-y), calc(var(--p)*3) calc(var(--p)*2) 0 var(--c-w), calc(var(--p)*4) calc(var(--p)*2) 0 var(--c-y), calc(var(--p)*5) calc(var(--p)*2) 0 var(--c-y), calc(var(--p)*6) calc(var(--p)*2) 0 var(--c-g), calc(var(--p)*7) calc(var(--p)*2) 0 var(--c-s), calc(var(--p)*8) calc(var(--p)*2) 0 var(--c-o),
    0 calc(var(--p)*3) 0 var(--c-o), var(--p) calc(var(--p)*3) 0 var(--c-y), calc(var(--p)*2) calc(var(--p)*3) 0 var(--c-w), calc(var(--p)*3) calc(var(--p)*3) 0 var(--c-g), calc(var(--p)*4) calc(var(--p)*3) 0 var(--c-s), calc(var(--p)*5) calc(var(--p)*3) 0 var(--c-s), calc(var(--p)*6) calc(var(--p)*3) 0 var(--c-g), calc(var(--p)*7) calc(var(--p)*3) 0 var(--c-g), calc(var(--p)*8) calc(var(--p)*3) 0 var(--c-s), calc(var(--p)*9) calc(var(--p)*3) 0 var(--c-o),
    0 calc(var(--p)*4) 0 var(--c-o), var(--p) calc(var(--p)*4) 0 var(--c-y), calc(var(--p)*2) calc(var(--p)*4) 0 var(--c-y), calc(var(--p)*3) calc(var(--p)*4) 0 var(--c-g), calc(var(--p)*4) calc(var(--p)*4) 0 var(--c-s), calc(var(--p)*5) calc(var(--p)*4) 0 var(--c-y), calc(var(--p)*6) calc(var(--p)*4) 0 var(--c-g), calc(var(--p)*7) calc(var(--p)*4) 0 var(--c-g), calc(var(--p)*8) calc(var(--p)*4) 0 var(--c-s), calc(var(--p)*9) calc(var(--p)*4) 0 var(--c-o),
    0 calc(var(--p)*5) 0 var(--c-o), var(--p) calc(var(--p)*5) 0 var(--c-y), calc(var(--p)*2) calc(var(--p)*5) 0 var(--c-y), calc(var(--p)*3) calc(var(--p)*5) 0 var(--c-g), calc(var(--p)*4) calc(var(--p)*5) 0 var(--c-s), calc(var(--p)*5) calc(var(--p)*5) 0 var(--c-y), calc(var(--p)*6) calc(var(--p)*5) 0 var(--c-g), calc(var(--p)*7) calc(var(--p)*5) 0 var(--c-g), calc(var(--p)*8) calc(var(--p)*5) 0 var(--c-s), calc(var(--p)*9) calc(var(--p)*5) 0 var(--c-o),
    0 calc(var(--p)*6) 0 var(--c-o), var(--p) calc(var(--p)*6) 0 var(--c-g), calc(var(--p)*2) calc(var(--p)*6) 0 var(--c-g), calc(var(--p)*3) calc(var(--p)*6) 0 var(--c-g), calc(var(--p)*4) calc(var(--p)*6) 0 var(--c-y), calc(var(--p)*5) calc(var(--p)*6) 0 var(--c-y), calc(var(--p)*6) calc(var(--p)*6) 0 var(--c-g), calc(var(--p)*7) calc(var(--p)*6) 0 var(--c-s), calc(var(--p)*8) calc(var(--p)*6) 0 var(--c-s), calc(var(--p)*9) calc(var(--p)*6) 0 var(--c-o),
    var(--p) calc(var(--p)*7) 0 var(--c-o), calc(var(--p)*2) calc(var(--p)*7) 0 var(--c-g), calc(var(--p)*3) calc(var(--p)*7) 0 var(--c-g), calc(var(--p)*4) calc(var(--p)*7) 0 var(--c-g), calc(var(--p)*5) calc(var(--p)*7) 0 var(--c-g), calc(var(--p)*6) calc(var(--p)*7) 0 var(--c-s), calc(var(--p)*7) calc(var(--p)*7) 0 var(--c-s), calc(var(--p)*8) calc(var(--p)*7) 0 var(--c-o),
    calc(var(--p)*2) calc(var(--p)*8) 0 var(--c-o), calc(var(--p)*3) calc(var(--p)*8) 0 var(--c-s), calc(var(--p)*4) calc(var(--p)*8) 0 var(--c-s), calc(var(--p)*5) calc(var(--p)*8) 0 var(--c-s), calc(var(--p)*6) calc(var(--p)*8) 0 var(--c-s), calc(var(--p)*7) calc(var(--p)*8) 0 var(--c-o),
    calc(var(--p)*3) calc(var(--p)*9) 0 var(--c-o), calc(var(--p)*4) calc(var(--p)*9) 0 var(--c-o), calc(var(--p)*5) calc(var(--p)*9) 0 var(--c-o), calc(var(--p)*6) calc(var(--p)*9) 0 var(--c-o);
}
.t15-scene-coin::after {
  content: "";
  position: absolute;
  top: 46px;
  right: 92px;
  width: 4px;
  height: 4px;
  background: #fff;
  box-shadow: 0 -4px 0 #fff7c2, 0 4px 0 #fff7c2, -4px 0 0 #fff7c2, 4px 0 0 #fff7c2;
  animation: t15Twinkle 1.6s steps(3) infinite;
}
.t15-scene-coin .t15-shadow { width: 54px; animation: t15CoinShadow 2s ease-in-out infinite; }
@keyframes t15CoinSpin {
  0%, 100% { transform: translateY(0) scaleX(1); filter: brightness(1); }
  25% { transform: translateY(-8px) scaleX(0.16); filter: brightness(1.3); }
  50% { transform: translateY(-10px) scaleX(1); filter: brightness(1); }
  75% { transform: translateY(-4px) scaleX(0.16); filter: brightness(1.25); }
}
@keyframes t15CoinShadow {
  0%, 100% { transform: scaleX(1); opacity: 0.72; }
  25%, 75% { transform: scaleX(0.32); opacity: 0.4; }
  50% { transform: scaleX(0.82); opacity: 0.52; }
}
@keyframes t15Twinkle {
  0%, 60%, 100% { opacity: 0; transform: scale(0.4); }
  25% { opacity: 1; transform: scale(1.1); }
}`,
    },
    {
      id: "px-btn-rpg",
      title: "RPG Bevel Button",
      description: "Botón retro biselado que se hunde al presionarlo.",
      howTo: "Las sombras inset forman el bisel y el contorno; al presionar, el botón baja y cambia la orientación de las sombras.",
      section: "ui",
      html: `<div class="t15-box"><button class="t15-btn-rpg">START</button></div>`,
      css: `.t15-btn-rpg {
  padding: 13px 30px;
  border: 0;
  background: #f59e0b;
  color: #2b1407;
  font: 800 13px var(--font-mono, monospace);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow:
    inset 0 4px 0 #fde68a,
    inset 4px 0 0 #fcd34d,
    inset 0 -5px 0 #b45309,
    0 -4px 0 #2b1407,
    0 4px 0 #2b1407,
    -4px 0 0 #2b1407,
    4px 0 0 #2b1407,
    0 8px 0 rgba(0, 0, 0, 0.45);
  transition: transform 80ms steps(2), box-shadow 80ms steps(2), filter 120ms ease;
}
.t15-btn-rpg:hover { filter: brightness(1.08); }
.t15-btn-rpg:active {
  transform: translateY(4px);
  box-shadow:
    inset 0 4px 0 #b45309,
    inset 0 -2px 0 #fde68a,
    0 -4px 0 #2b1407,
    0 4px 0 #2b1407,
    -4px 0 0 #2b1407,
    4px 0 0 #2b1407,
    0 3px 0 rgba(0, 0, 0, 0.45);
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
      category: "Pixel Art",
      theme: "pixel",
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
