(function () {
  "use strict";

  const loginView = document.getElementById("login-view");
  if (!loginView) return;

  const canvas = document.getElementById("lfx-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const card = document.getElementById("lfxCard");
  const soundBtn = document.getElementById("lfxSoundBtn");
  const soundLabel = document.getElementById("lfxSoundLabel");
  const loginForm = document.getElementById("loginForm");
  const loginBtn = document.getElementById("loginBtn");
  const loginError = document.getElementById("loginError");
  const uUser = document.getElementById("uUser");
  const uPass = document.getElementById("uPass");
  const pwToggle = document.getElementById("pwToggle");
  const themeDots = document.querySelectorAll(".lfx-theme-dot");

  /* ---------- Motor de Sonidos Web Audio API ---------- */
  let audioCtx = null;
  let soundEnabled = localStorage.getItem("lfx_sound") !== "off";

  function syncSoundUI() {
    if (!soundBtn || !soundLabel) return;
    soundBtn.dataset.muted = soundEnabled ? "false" : "true";
    soundLabel.textContent = soundEnabled ? "Sonido: ON" : "Sonido: OFF";
  }
  syncSoundUI();

  function getAudio() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function tone(freq, dur, type, vol, slideTo) {
    const ac = getAudio();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol || 0.05, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  const sfx = {
    hover() { tone(680, 0.055, "sine", 0.022, 860); },
    focus() { tone(520, 0.08, "triangle", 0.03, 740); },
    type() { tone(320 + Math.random() * 140, 0.03, "sine", 0.016); },
    toggle() { tone(580, 0.07, "triangle", 0.03, 900); },
    click() {
      tone(440, 0.09, "triangle", 0.045, 880);
      setTimeout(() => tone(880, 0.11, "sine", 0.035, 1180), 45);
    },
    error() {
      tone(220, 0.16, "sawtooth", 0.045, 140);
      setTimeout(() => tone(175, 0.22, "sawtooth", 0.04, 110), 120);
    },
    success() {
      tone(523.25, 0.12, "sine", 0.045);
      setTimeout(() => tone(659.25, 0.14, "sine", 0.045), 90);
      setTimeout(() => tone(783.99, 0.18, "sine", 0.05), 180);
      setTimeout(() => tone(1046.5, 0.28, "triangle", 0.05), 270);
    }
  };

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem("lfx_sound", soundEnabled ? "on" : "off");
      syncSoundUI();
      if (soundEnabled) sfx.toggle();
    });
  }

  /* ---------- Temas (Cian / Dorado / Violeta) ---------- */
  const THEME_COLORS = {
    cyan: ["#22d3ee", "#38bdf8", "#a5f3fc"],
    gold: ["#fbbf24", "#fde047", "#fef08a"],
    violet: ["#c084fc", "#818cf8", "#e9d5ff"]
  };

  let currentTheme = localStorage.getItem("lfx_theme") || "cyan";
  if (!THEME_COLORS[currentTheme]) currentTheme = "cyan";

  function applyTheme(t) {
    currentTheme = THEME_COLORS[t] ? t : "cyan";
    loginView.dataset.theme = currentTheme;
    localStorage.setItem("lfx_theme", currentTheme);
    themeDots.forEach((d) => d.classList.toggle("active", d.dataset.setTheme === currentTheme));
  }
  applyTheme(currentTheme);

  themeDots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      applyTheme(dot.dataset.setTheme);
      sfx.toggle();
      spawnBurst(e.clientX, e.clientY, 16);
    });
  });

  /* ---------- Canvas de Partículas y Destellos ---------- */
  let w = 0, h = 0, rafId = null;
  const particles = [];
  const sparkles = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    if (!canvas) return;
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function initParticles() {
    particles.length = 0;
    const count = Math.min(68, Math.max(32, Math.floor((window.innerWidth * window.innerHeight) / 22000)));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: Math.random() * 2 + 1,
        a: Math.random() * 0.5 + 0.25
      });
    }
  }

  function spawnBurst(x, y, count, overrideColor) {
    const palette = overrideColor ? [overrideColor, "#ffffff"] : THEME_COLORS[currentTheme];
    for (let i = 0; i < (count || 18); i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = Math.random() * 4.2 + 1.2;
      sparkles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        decay: Math.random() * 0.025 + 0.018,
        size: Math.random() * 3.2 + 1.4,
        color: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function draw() {
    if (!ctx || loginView.hidden) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, w, h);
    const palette = THEME_COLORS[currentTheme];
    const mainColor = palette[0];

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 130 && distM > 0.1) {
        p.x += (dxm / distM) * 0.9;
        p.y += (dym / distM) * 0.9;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = mainColor;
      ctx.globalAlpha = p.a;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = mainColor;
          ctx.globalAlpha = (1 - d / 115) * 0.18;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.96;
      s.vy *= 0.96;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(draw);
  }

  function startCanvas() {
    if (!canvas || !ctx) return;
    resize();
    if (!particles.length) initParticles();
    if (!rafId) rafId = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    if (!loginView.hidden) {
      resize();
      initParticles();
    }
  });

  /* ---------- Efecto 3D en tarjeta + Destellos al clic ---------- */
  loginView.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--lfx-mx", x + "px");
    card.style.setProperty("--lfx-my", y + "px");
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });

  loginView.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
    if (card) card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });

  loginView.addEventListener("click", (e) => {
    if (e.target.closest("button, input")) return;
    spawnBurst(e.clientX, e.clientY, 12);
  });

  /* ---------- Interacciones de inputs y botones ---------- */
  [uUser, uPass].forEach((inp) => {
    if (!inp) return;
    inp.addEventListener("focus", () => sfx.focus());
    inp.addEventListener("input", () => sfx.type());
  });

  if (pwToggle) {
    pwToggle.addEventListener("click", () => sfx.toggle());
  }

  if (loginBtn) {
    loginBtn.addEventListener("mouseenter", () => sfx.hover());
    loginBtn.addEventListener("click", (e) => {
      const rect = loginBtn.getBoundingClientRect();
      const rip = document.createElement("span");
      rip.className = "lfx-ripple";
      const size = Math.max(rect.width, rect.height);
      rip.style.width = rip.style.height = size + "px";
      rip.style.left = (e.clientX - rect.left - size / 2) + "px";
      rip.style.top = (e.clientY - rect.top - size / 2) + "px";
      loginBtn.appendChild(rip);
      setTimeout(() => rip.remove(), 650);
      spawnBurst(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2, 22);
      sfx.click();
    });
  }

  /* ---------- Observadores para sincronizar con app.js ---------- */
  // 1. Detectar error mostrado por app.js en #loginError
  if (loginError) {
    const errObs = new MutationObserver(() => {
      if (!loginError.hidden && loginError.textContent.trim()) {
        sfx.error();
        if (card) {
          card.classList.remove("lfx-shake");
          void card.offsetWidth;
          card.classList.add("lfx-shake");
          const r = card.getBoundingClientRect();
          spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 24, "#fb7185");
        }
      }
    });
    errObs.observe(loginError, { attributes: true, childList: true, characterData: true, subtree: true });
  }

  // 2. Pausar/reanudar animación cuando #login-view se oculta o muestra
  let wasVisible = !loginView.hidden;
  const viewObs = new MutationObserver(() => {
    const isVisible = !loginView.hidden;
    if (isVisible && !wasVisible) {
      startCanvas();
    } else if (!isVisible && wasVisible) {
      // Transición exitosa al sistema
      sfx.success();
    }
    wasVisible = isVisible;
  });
  viewObs.observe(loginView, { attributes: true, attributeFilter: ["hidden"] });

  if (!loginView.hidden) startCanvas();
})();
