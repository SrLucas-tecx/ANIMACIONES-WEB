/* Interacciones para las animaciones de demostración. */

const HOOKS = {
  none() {},
  replayable() {},
  sideBySide(root) {
    const box = root.querySelector("[data-sbs]");
    const btn = root.querySelector("[data-sbs-btn]");
    btn?.addEventListener("click", () => box.classList.toggle("split"));
  },
  iconSwap(root) {
    const btn = root.querySelector("[data-swap]");
    btn?.addEventListener("click", () => btn.classList.toggle("swapped"));
  },
  errorShake(root) {
    const input = root.querySelector("[data-err-in]");
    const btn = root.querySelector("[data-err-btn]");
    const trigger = () => {
      input.classList.remove("shake");
      void input.offsetWidth;
      input.classList.add("shake");
    };
    btn?.addEventListener("click", trigger);
    setTimeout(trigger, 280);
  },
  organicShimmer(root) {
    const card = root.querySelector("[data-shimmer-card]");
    const btn = root.querySelector("[data-shimmer-btn]");
    btn?.addEventListener("click", () => {
      card.classList.toggle("paused");
      btn.textContent = card.classList.contains("paused") ? "Start" : "Stop";
    });
  },
  skeleton(root) {
    const card = root.querySelector("[data-skel-card]");
    const btn = root.querySelector("[data-skel-btn]");
    btn?.addEventListener("click", () => {
      card.classList.toggle("loading");
      btn.textContent = card.classList.contains("loading") ? "Revelar contenido" : "Volver a cargar";
    });
  },
  slidingTabs(root) {
    const wrap = root.querySelector("[data-tabs]");
    const ind = root.querySelector("[data-tab-ind]");
    const btns = Array.from(wrap.querySelectorAll(".mv-tab-btn"));
    const move = (btn) => {
      ind.style.width = btn.offsetWidth + "px";
      ind.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
    };
    btns.forEach((b) => {
      b.addEventListener("click", () => {
        btns.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        move(b);
      });
    });
    requestAnimationFrame(() => move(btns[0]));
  },
  dropdown(root) {
    const wrap = root.querySelector("[data-dd-wrap]");
    const btn = root.querySelector("[data-dd-btn]");
    btn?.addEventListener("click", () => wrap.classList.toggle("open"));
  },
  accordion(root) {
    root.querySelectorAll(".mv-acc-trigger").forEach((trg) => {
      trg.addEventListener("click", () => trg.closest(".mv-acc-item").classList.toggle("open"));
    });
  },
  toastDemo(root) {
    const btn = root.querySelector("[data-toast-btn]");
    const toast = root.querySelector("[data-toast-box]");
    let t = null;
    btn?.addEventListener("click", () => {
      toast.classList.add("open");
      clearTimeout(t);
      t = setTimeout(() => toast.classList.remove("open"), 2400);
    });
  },
  toggle(root) {
    const btn = root.querySelector("[data-toggle]");
    btn?.addEventListener("click", () => btn.classList.toggle("on"));
  },
  bannerStack(root) {
    const st = root.querySelector("[data-stack]");
    st?.addEventListener("click", () => st.classList.toggle("expanded"));
  },
  imageGen(root) {
    const box = root.querySelector("[data-imggen]");
    const btn = root.querySelector("[data-imggen-btn]");
    btn?.addEventListener("click", () => {
      box.classList.toggle("generating");
      btn.textContent = box.classList.contains("generating") ? "Revelar imagen" : "Volver a generar";
    });
  },
  todoReorder(root) {
    const list = root.querySelector("[data-todo]");
    const items = ["Diseñar micro-interacción", "Ajustar curva spring", "Exportar a React"];
    const render = (flashIdx = -1) => {
      list.innerHTML = items.map((txt, i) => `
        <div class="mv-todo-row${i === flashIdx ? " flash" : ""}">
          <span>${txt}</span>
          <div class="mv-mini-btns">
            <button class="mv-mini-btn" data-up="${i}" ${i === 0 ? "disabled" : ""}>↑</button>
            <button class="mv-mini-btn" data-dn="${i}" ${i === items.length - 1 ? "disabled" : ""}>↓</button>
          </div>
        </div>`).join("");
      list.querySelectorAll("[data-up]").forEach((b) => {
        b.addEventListener("click", () => {
          const i = Number(b.dataset.up);
          if (i > 0) { [items[i - 1], items[i]] = [items[i], items[i - 1]]; render(i - 1); }
        });
      });
      list.querySelectorAll("[data-dn]").forEach((b) => {
        b.addEventListener("click", () => {
          const i = Number(b.dataset.dn);
          if (i < items.length - 1) { [items[i + 1], items[i]] = [items[i], items[i + 1]]; render(i + 1); }
        });
      });
    };
    render();
  },
  magneticSlider(root) {
    const input = root.querySelector("[data-slider-in]");
    const val = root.querySelector("[data-slider-val]");
    input?.addEventListener("input", () => {
      input.style.setProperty("--pct", input.value + "%");
      val.textContent = input.value + "%";
    });
  },
  iconMorph(root) {
    const icons = {
      play: ['<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l11 7-11 7z"/></svg>',
             '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'],
      close: ['<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'],
      mute: ['<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m23 9-6 6M17 9l6 6"/></svg>',
             '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>'],
      arrow: ['<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>'],
    };
    const labels = {
      play: ["Reproducir", "Pausar"],
      close: ["Cerrar", "Agregar"],
      mute: ["Activar sonido", "Silenciar"],
      arrow: ["Continuar", "Listo"],
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    root.querySelectorAll("[data-m]").forEach((btn) => {
      const key = btn.dataset.m;
      let isOn = false;

      const renderIcon = (animate) => {
        const previous = btn.querySelector(".mv-morph-icon:last-child");
        btn.querySelectorAll(".mv-morph-icon:not(:last-child)").forEach((icon) => icon.remove());
        previous?.getAnimations().forEach((animation) => animation.cancel());

        const next = document.createElement("span");
        next.className = "mv-morph-icon";
        next.innerHTML = icons[key][Number(isOn)];

        if (animate && previous && !reduceMotion) {
          const exit = previous.animate(
            [
              { opacity: 1, transform: "scale(1) rotate(0deg)" },
              { opacity: 0, transform: "scale(.55) rotate(-35deg)" },
            ],
            { duration: 150, easing: "ease-in", fill: "forwards" }
          );
          exit.onfinish = () => previous.remove();
        } else {
          previous?.remove();
        }

        btn.appendChild(next);
        if (animate && !reduceMotion) {
          next.animate(
            [
              { opacity: 0, transform: "scale(.45) rotate(25deg)" },
              { opacity: 1, transform: "scale(1.14) rotate(-5deg)", offset: 0.72 },
              { opacity: 1, transform: "scale(1) rotate(0deg)" },
            ],
            { duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)" }
          );
        }

        btn.setAttribute("aria-pressed", String(isOn));
        btn.setAttribute("aria-label", labels[key][Number(isOn)]);
      };

      renderIcon(false);
      btn.addEventListener("click", () => {
        isOn = !isOn;
        btn.classList.toggle("on", isOn);
        renderIcon(true);
      });
    });
  },
  dynList(root) {
    const list = root.querySelector("[data-dyn-list]");
    const add = root.querySelector("[data-dyn-add]");
    let count = 2;
    const addRow = (text) => {
      const row = document.createElement("div");
      row.className = "mv-dyn-row";
      row.innerHTML = `<span>${text}</span><button class="mv-mini-btn">×</button>`;
      row.querySelector("button").addEventListener("click", () => {
        row.classList.add("leaving");
        setTimeout(() => row.remove(), 250);
      });
      list.appendChild(row);
    };
    addRow("Keyframe #1");
    addRow("Keyframe #2");
    add?.addEventListener("click", () => addRow(`Keyframe #${++count}`));
  },
  carousel(root) {
    const track = root.querySelector("[data-car-track]");
    const dots = Array.from(root.querySelectorAll(".mv-dot"));
    let idx = 0;
    const go = (n) => {
      idx = (n + 3) % 3;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    };
    root.querySelector("[data-car-prev]")?.addEventListener("click", () => go(idx - 1));
    root.querySelector("[data-car-next]")?.addEventListener("click", () => go(idx + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  },
  pagination(root) {
    const pill = root.querySelector("[data-pag-pill]");
    const btns = Array.from(root.querySelectorAll(".mv-page-btn"));
    btns.forEach((b, i) => {
      b.addEventListener("click", () => {
        btns.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        pill.style.transform = `translateX(${i * 38}px)`;
      });
    });
  },
  dropzone(root) {
    const dz = root.querySelector("[data-dropzone]");
    const label = root.querySelector("[data-dz-label]");
    const finish = (name) => {
      dz.classList.remove("over");
      dz.classList.add("done");
      label.textContent = `✓ Subido: ${name}`;
    };
    dz.addEventListener("click", () => finish("animacion-demo.css"));
    dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("over"); });
    dz.addEventListener("dragleave", () => dz.classList.remove("over"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      const file = e.dataTransfer?.files?.[0];
      finish(file ? file.name : "archivo.json");
    });
  },
  ratingStars(root) {
    const wrap = root.querySelector("[data-stars]");
    let rating = 4;
    const render = (popUpTo = 0) => {
      wrap.innerHTML = [1, 2, 3, 4, 5].map((n) => `
        <button class="mv-star-btn${n <= rating ? " lit" : ""}" data-n="${n}" aria-label="${n} estrellas">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </button>`).join("");
      wrap.querySelectorAll(".mv-star-btn").forEach((b) => {
        const n = Number(b.dataset.n);
        if (popUpTo && n <= popUpTo) {
          setTimeout(() => b.classList.add("pop"), (n - 1) * 55);
        }
        b.addEventListener("click", () => { rating = n; render(n); });
      });
    };
    render();
  },
  copyDemo(root) {
    const btn = root.querySelector("[data-copy-demo]");
    const txt = root.querySelector("[data-copy-txt]");
    btn?.addEventListener("click", () => {
      navigator.clipboard?.writeText("npm install motion").catch(() => {});
      btn.classList.add("copied");
      txt.textContent = "✓ Copiado al portapapeles";
      setTimeout(() => {
        btn.classList.remove("copied");
        txt.textContent = "npm install motion";
      }, 1600);
    });
  },
  tableSort(root) {
    const table = root.querySelector("[data-sort-table]");
    const tbody = table.querySelector("tbody");
    const rows = [
      { name: "Organic shimmer", ms: 5500 },
      { name: "Error shake", ms: 480 },
      { name: "Toast pop", ms: 360 },
      { name: "Icon swap", ms: 320 },
    ];
    let dir = 1;
    const render = () => {
      tbody.innerHTML = rows.map((r) => `<tr><td>${r.name}</td><td style="font-family:var(--font-mono);color:#93c5fd;">${r.ms}ms</td></tr>`).join("");
    };
    table.querySelectorAll("th").forEach((th) => {
      th.addEventListener("click", () => {
        const col = th.dataset.col;
        dir *= -1;
        rows.sort((a, b) => (a[col] > b[col] ? dir : -dir));
        render();
      });
    });
    render();
  },
  sidebarCollapse(root) {
    const app = root.querySelector("[data-mini-app]");
    root.querySelector("[data-mini-toggle]")?.addEventListener("click", () => app.classList.toggle("expanded"));
  },
  datePicker(root) {
    const grid = root.querySelector("[data-dp-grid]");
    const monthEl = root.querySelector("[data-dp-month]");
    const months = ["Noviembre 2026", "Diciembre 2026", "Enero 2027"];
    let mIdx = 1;
    let selected = 27;
    const render = () => {
      monthEl.textContent = months[mIdx];
      const wks = ["L","M","M","J","V","S","D"].map((w) => `<div class="mv-dp-wk">${w}</div>`).join("");
      const days = Array.from({ length: 28 }, (_, i) => i + 1).map((d) =>
        `<button class="mv-dp-day${d === selected ? " selected" : ""}" data-d="${d}">${d}</button>`
      ).join("");
      grid.innerHTML = wks + days;
      grid.querySelectorAll("[data-d]").forEach((b) => {
        b.addEventListener("click", () => { selected = Number(b.dataset.d); render(); });
      });
    };
    root.querySelector("[data-dp-prev]")?.addEventListener("click", () => { mIdx = (mIdx + 2) % 3; render(); });
    root.querySelector("[data-dp-next]")?.addEventListener("click", () => { mIdx = (mIdx + 1) % 3; render(); });
    render();
  },
  stepper(root) {
    let step = 1;
    const steps = Array.from(root.querySelectorAll("[data-step]"));
    const lines = Array.from(root.querySelectorAll("[data-line]"));
    const paint = () => {
      steps.forEach((s, i) => {
        s.classList.toggle("done", i < step);
        s.classList.toggle("active", i === step);
        s.querySelector(".mv-step-circle").textContent = i < step ? "✓" : String(i + 1);
      });
      lines.forEach((l, i) => l.classList.toggle("filled", i < step));
    };
    root.querySelector("[data-step-back]")?.addEventListener("click", () => { step = Math.max(0, step - 1); paint(); });
    root.querySelector("[data-step-next]")?.addEventListener("click", () => { step = Math.min(2, step + 1); paint(); });
    paint();
  },
  magneticBtn(root) {
    const btn = root.querySelector("[data-mag-btn]");
    btn?.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn?.addEventListener("mouseleave", () => { btn.style.transform = "translate(0, 0)"; });
  },
  spotlight(root) {
    const card = root.querySelector("[data-spot]");
    card?.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  },
  ripple(root) {
    const btn = root.querySelector("[data-ripple]");
    btn?.addEventListener("click", (e) => {
      const r = btn.getBoundingClientRect();
      const circle = document.createElement("span");
      const size = Math.max(r.width, r.height);
      circle.className = "mv-ripple-circle";
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - r.left - size / 2}px`;
      circle.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 620);
    });
  },
  tilt3d(root) {
    const scene = root.querySelector("[data-tilt-scene]");
    const card = root.querySelector("[data-tilt-card]");
    scene?.addEventListener("mousemove", (e) => {
      const r = scene.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -22;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 22;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    scene?.addEventListener("mouseleave", () => { card.style.transform = "rotateX(0) rotateY(0)"; });
  },
  glassModal(root) {
    const m = root.querySelector("[data-glass-modal]");
    root.querySelector("[data-glass-btn]")?.addEventListener("click", () => m.classList.toggle("open"));
  },
  flipCard(root) {
    const f = root.querySelector("[data-flip]");
    f?.addEventListener("click", () => f.classList.toggle("flipped"));
  },
  progressRing(root) {
    const fg = root.querySelector("[data-ring-fg]");
    const circ = 276.46;
    root.querySelectorAll("[data-ring-pct]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = Number(b.dataset.ringPct);
        fg.style.strokeDashoffset = String(circ * (1 - p / 100));
      });
    });
  },
  counter(root) {
    const num = root.querySelector("[data-counter]");
    const run = () => {
      const target = 1248;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1100);
        const eased = 1 - Math.pow(1 - t, 3);
        num.textContent = Math.round(eased * target).toLocaleString("es-MX");
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    root.querySelector("[data-counter-btn]")?.addEventListener("click", run);
    run();
  },
  fabMenu(root) {
    const wrap = root.querySelector("[data-fab]");
    root.querySelector("[data-fab-btn]")?.addEventListener("click", () => wrap.classList.toggle("open"));
  },
  bell(root) {
    const btn = root.querySelector("[data-bell]");
    const ring = () => {
      btn.classList.remove("ring");
      void btn.offsetWidth;
      btn.classList.add("ring");
    };
    btn?.addEventListener("click", ring);
    setTimeout(ring, 250);
  },
  heart(root) {
    const btn = root.querySelector("[data-heart]");
    btn?.addEventListener("click", () => btn.classList.toggle("liked"));
  },
  cmdk(root) {
    const box = root.querySelector("[data-cmdk]");
    root.querySelector("[data-cmdk-btn]")?.addEventListener("click", () => box.classList.toggle("closed"));
  },
  scrollBar(root) {
    const body = root.querySelector("[data-scroll-body]");
    const bar = root.querySelector("[data-scroll-bar]");
    body?.addEventListener("scroll", () => {
      const max = body.scrollHeight - body.clientHeight;
      bar.style.width = `${max > 0 ? (body.scrollTop / max) * 100 : 0}%`;
    });
  },
  segPill(root) {
    const pill = root.querySelector("[data-seg-pill]");
    const btns = Array.from(root.querySelectorAll(".mv-seg-btn"));
    btns.forEach((b, i) => {
      b.addEventListener("click", () => {
        btns.forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        pill.style.transform = `translateX(${i * 76}px)`;
      });
    });
  },
  parallax(root) {
    const stage = root.querySelector("[data-para]");
    const layers = stage.querySelectorAll("[data-depth]");
    stage?.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate(${nx * d}px, ${ny * d}px)`;
      });
    });
    stage?.addEventListener("mouseleave", () => {
      layers.forEach((l) => { l.style.transform = "translate(0, 0)"; });
    });
  },
};
