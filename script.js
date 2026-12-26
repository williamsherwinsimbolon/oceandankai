document.addEventListener("DOMContentLoaded", () => {
  initWelcomeSticker();
  renderBentoMembers();
  renderValuesRail();
  renderTimeline();
  renderFamilyGallery();
  initManifestoWords();

  initHeroScrollChoreography();
  initManifestoScrollLight();
  initRevealObserver();
  initNavThemeDetection();
  initRailControls();
  initOpungToggle();
  initSheetModal();
  initGalleryLightbox();
  initChristmasExperience();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

function renderBentoMembers() {
  const container = document.getElementById("appleBento");
  if (!container || typeof FAMILY_DATA === "undefined") return;

  container.innerHTML = FAMILY_DATA.members
    .map(
      (m) => `
      <article class="bento-member reveal-up" data-member-id="${m.id}">
        <img src="${m.photo}" alt="${m.fullName}" loading="lazy" />
        <div class="bento-scrim"></div>
        <div class="bento-content">
          <div>
            <span class="bento-role">${m.role} &bull; ${m.gender}</span>
            <h3 class="bento-name">${m.fullName}</h3>
            ${m.birthInfo ? `<p class="bento-birth">🎂 ${m.birthInfo}</p>` : ""}
            <p class="bento-short">${m.shortBio}</p>
          </div>
          <button type="button" class="plus-btn" aria-label="Lihat profil ${m.fullName}">+</button>
        </div>
      </article>
    `
    )
    .join("");
}

function renderValuesRail() {
  const rail = document.getElementById("valuesRail");
  if (!rail || typeof FAMILY_DATA === "undefined") return;

  rail.innerHTML = FAMILY_DATA.values
    .map(
      (v) => `
      <article class="rail-card">
        <div>
          <div class="rail-num">${v.number}</div>
          <h3>${v.title}</h3>
          <p class="rail-quote">${v.description}</p>
        </div>
        ${v.source ? `<p class="rail-source">${v.source}</p>` : ""}
      </article>
    `
    )
    .join("");
}

function renderTimeline() {
  const container = document.getElementById("appleTimeline");
  if (!container || typeof FAMILY_DATA === "undefined") return;

  container.innerHTML = FAMILY_DATA.timeline
    .map(
      (t) => `
      <article class="time-card reveal-up">
        <span class="time-tag">${t.tag}</span>
        <h3>${t.title}</h3>
        <p>${t.description}</p>
      </article>
    `
    )
    .join("");
}

function renderFamilyGallery() {
  const container = document.getElementById("familyGallery");
  if (!container || typeof FAMILY_DATA === "undefined" || !FAMILY_DATA.gallery) return;

  container.innerHTML = FAMILY_DATA.gallery
    .map(
      (item, index) => `
      <button type="button" class="gallery-card reveal-up${item.featured ? " featured" : ""}" data-gallery-index="${index}" aria-label="Lihat ${item.title}">
        <img src="${item.photo}" alt="${item.title}" loading="lazy" />
        <div class="gallery-overlay">
          <strong>${item.title}</strong>
          <span>${item.caption}</span>
        </div>
      </button>
    `
    )
    .join("");
}

function initGalleryLightbox() {
  const lightbox = document.getElementById("galleryLightbox");
  const imgEl = document.getElementById("lightboxImg");
  const titleEl = document.getElementById("lightboxTitle");
  const textEl = document.getElementById("lightboxText");
  const counterEl = document.getElementById("lightboxCounter");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (!lightbox || typeof FAMILY_DATA === "undefined" || !FAMILY_DATA.gallery?.length) return;

  const items = FAMILY_DATA.gallery;
  let current = 0;

  const show = (index) => {
    current = (index + items.length) % items.length;
    const item = items[current];
    imgEl.src = item.photo;
    imgEl.alt = item.title;
    titleEl.textContent = item.title;
    textEl.textContent = item.caption;
    counterEl.textContent = `${current + 1} / ${items.length}`;
  };

  const open = (index) => {
    show(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-gallery-index]");
    if (card) open(Number(card.dataset.galleryIndex));
  });

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => show(current - 1));
  nextBtn?.addEventListener("click", () => show(current + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });
}

/* Split manifesto into word spans for Apple-style scroll lighting */
function initManifestoWords() {
  const el = document.getElementById("manifestoText");
  if (!el) return;
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words
    .map((word) => `<span class="manifesto-word">${word}</span>`)
    .join(" ");
}

/* Apple-style Sticky Scroll Choreography on Hero */
function initHeroScrollChoreography() {
  const heroStage = document.getElementById("hero");
  const heroCopy = document.getElementById("heroCopy");
  const showcase = document.getElementById("heroShowcase");
  const cards = document.querySelectorAll(".showcase-card");
  const scrollCue = document.getElementById("scrollCue");

  if (!heroStage || !heroCopy || !showcase) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    if (window.innerWidth <= 900) {
      heroCopy.style.transform = "";
      heroCopy.style.opacity = "";
      showcase.style.transform = "";
      cards.forEach((c) => (c.style.transform = ""));
      return;
    }

    const rect = heroStage.getBoundingClientRect();
    const scrollable = heroStage.offsetHeight - window.innerHeight;
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    // Headline gently lifts and softens as portraits take center stage
    heroCopy.style.transform = `translate3d(0, ${-progress * 44}px, 0) scale(${1 - progress * 0.08})`;
    heroCopy.style.opacity = String(Math.max(1 - progress * 1.15, 0.15));

    // Portrait showcase scales up cinematically
    showcase.style.transform = `translate3d(0, ${-progress * 32}px, 0) scale(${1 + progress * 0.06})`;

    // Subtle opposing vertical parallax across the 4 portraits
    const offsets = [-14, 10, -10, 14];
    cards.forEach((card, i) => {
      const y = offsets[i] * progress;
      card.style.transform = `translate3d(0, ${y}px, 0)`;
    });

    if (scrollCue) {
      scrollCue.style.opacity = String(Math.max(1 - progress * 4, 0));
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
}

/* Word-by-word scroll lighting (Apple AirPods / iPhone style) */
function initManifestoScrollLight() {
  const section = document.getElementById("cerita");
  const words = document.querySelectorAll(".manifesto-word");
  if (!section || !words.length) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    if (window.innerWidth <= 900) {
      words.forEach((w) => w.classList.add("lit"));
      return;
    }

    const rect = section.getBoundingClientRect();
    const scrollable = section.offsetHeight - window.innerHeight;
    const progress = Math.min(Math.max((-rect.top + window.innerHeight * 0.15) / (scrollable * 0.92), 0), 1);
    const activeCount = Math.floor(progress * (words.length + 2));

    words.forEach((word, index) => {
      word.classList.toggle("lit", index < activeCount);
    });
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true }
  );
  update();
}

function initRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal-up, #appleTree").forEach((el) => observer.observe(el));
}

/* Adaptive Apple Navbar (switches dark/light depending on current section) */
function initNavThemeDetection() {
  const nav = document.getElementById("appleNav");
  const lightSections = document.querySelectorAll(".section-light");
  if (!nav || !lightSections.length) return;

  const update = () => {
    const checkY = 26;
    let overLight = false;
    lightSections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top <= checkY && r.bottom >= checkY) overLight = true;
    });
    nav.classList.toggle("on-light", overLight);
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initRailControls() {
  const rail = document.getElementById("valuesRail");
  const prev = document.getElementById("railPrev");
  const next = document.getElementById("railNext");
  if (!rail) return;

  prev?.addEventListener("click", () => {
    rail.scrollBy({ left: -360, behavior: "smooth" });
  });
  next?.addEventListener("click", () => {
    rail.scrollBy({ left: 360, behavior: "smooth" });
  });
}

function initOpungToggle() {
  const btn = document.getElementById("opungToggleBtn");
  const branch = document.getElementById("opungBranch");
  if (!btn || !branch) return;

  const labelEl = btn.querySelector(".opung-toggle-label");

  btn.addEventListener("click", () => {
    const isOpen = branch.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(isOpen));
    branch.setAttribute("aria-hidden", String(!isOpen));
    if (labelEl) {
      labelEl.textContent = isOpen
        ? "Sembunyikan Opung Doli & Opung Boru"
        : "Tampilkan Opung Doli & Opung Boru";
    }
  });
}

function initSheetModal() {
  const sheet = document.getElementById("memberSheet");
  const content = document.getElementById("sheetContent");
  const closeBtn = document.getElementById("sheetClose");

  const open = (id) => {
    const allMembers = [...FAMILY_DATA.members, ...(FAMILY_DATA.elders || [])];
    const m = allMembers.find((x) => x.id === id);
    if (!m || !sheet || !content) return;

    content.innerHTML = `
      <div class="sheet-hero">
        <div class="sheet-photo"><img src="${m.photo}" alt="${m.fullName}" /></div>
        <div>
          <span class="sheet-role">${m.role} &bull; ${m.gender}</span>
          <h3 class="sheet-name">${m.fullName}</h3>
        </div>
      </div>
      <p class="sheet-bio">${m.fullBio}</p>
      <div class="sheet-specs">
        ${m.highlights
          .map(
            (h) => `
          <div class="spec-tile">
            <span>${h.label}</span>
            <strong>${h.value}</strong>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    sheet?.classList.remove("open");
    sheet?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-member-id]");
    if (trigger) open(trigger.dataset.memberId);
  });

  closeBtn?.addEventListener("click", close);
  sheet?.addEventListener("click", (e) => {
    if (e.target === sheet) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* ================================
   First-Visit Welcome Sticker ("Hai!")
   ================================ */
function initWelcomeSticker() {
  const splash = document.getElementById("welcomeSplash");
  const stickerBtn = document.getElementById("welcomeStickerBtn");
  const enterBtn = document.getElementById("welcomeEnterBtn");
  const bubble = document.getElementById("stickerBubble");
  const bubbleText = document.getElementById("stickerBubbleText");

  if (!splash) return;

  const STORAGE_KEY = "oceanSimbolon_welcomed_v3";
  const introStage = document.getElementById("familyIntroStage");
  if (sessionStorage.getItem(STORAGE_KEY) === "1") {
    splash.classList.add("is-hidden");
    return;
  }

  document.body.style.overflow = "hidden";
  let entering = false;
  let playIdx = 0;

  const playAnims = ["anim-jelly", "anim-spin", "anim-wiggle"];
  const playMessages = [
    "Hehe, geli! Klik tombol Hai! di bawah ya 👇",
    "Ocean & Kai lagi sayang-sayangan nih 🥰 Klik Hai!",
    "Wiii! Keren kan? Klik 👋 Hai! untuk masuk web ✨",
    "Masih di sini nih~ Klik tombol Hai! ya 🎄"
  ];

  const spawnRipple = (x, y) => {
    const ring = document.createElement("span");
    ring.className = "click-ripple";
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 700);
  };

  const spawnBurst = (x, y, count = 14) => {
    const icons = ["👋", "❤️", "✨", "🎄", "⭐", "❄️"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "xmas-sparkle";
      el.style.zIndex = "3150";
      el.textContent = icons[i % icons.length];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.17);
      const dist = 65 + Math.random() * 95;
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist - 25}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
  };

  const playCoolStickerAnim = (clickX, clickY) => {
    if (entering) return;

    spawnRipple(clickX, clickY);
    spawnBurst(clickX, clickY, 10);

    if (stickerBtn) {
      stickerBtn.classList.remove(...playAnims);
      void stickerBtn.offsetWidth;
      stickerBtn.classList.add(playAnims[playIdx % playAnims.length]);
    }

    if (bubbleText) {
      bubbleText.textContent = playMessages[playIdx % playMessages.length];
    }

    if (enterBtn) {
      enterBtn.classList.remove("pulse-nudge");
      void enterBtn.offsetWidth;
      enterBtn.classList.add("pulse-nudge");
    }

    playIdx += 1;
  };

  const finishIntroToWeb = () => {
    if (!introStage) {
      document.body.style.overflow = "";
      return;
    }
    introStage.classList.add("is-leaving");
    document.body.style.overflow = "";
    setTimeout(() => {
      introStage.classList.remove("is-active", "is-leaving");
      introStage.setAttribute("aria-hidden", "true");
    }, 700);
  };

  const sayHiAndEnter = (e) => {
    e.stopPropagation();
    if (entering) return;
    entering = true;

    const rect = (stickerBtn || splash).getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    spawnRipple(cx, cy);
    spawnBurst(cx, cy, 20);

    stickerBtn?.classList.remove(...playAnims);
    stickerBtn?.classList.add("popped");
    bubble?.classList.add("said-hi");
    if (bubbleText) bubbleText.textContent = "Hai! Selamat Datang! 🎄✨";

    sessionStorage.setItem(STORAGE_KEY, "1");

    setTimeout(() => {
      splash.classList.add("is-leaving");
      setTimeout(() => {
        splash.classList.add("is-hidden");

        if (introStage) {
          introStage.classList.add("is-active");
          introStage.setAttribute("aria-hidden", "false");
          let introDone = false;
          const doneOnce = () => {
            if (introDone) return;
            introDone = true;
            finishIntroToWeb();
          };
          const autoTimer = setTimeout(doneOnce, 3700);
          introStage.addEventListener(
            "click",
            () => {
              clearTimeout(autoTimer);
              doneOnce();
            },
            { once: true }
          );
        } else {
          document.body.style.overflow = "";
        }
      }, 520);
    }, 800);
  };

  // Only clicking the "Hai!" button enters the website
  enterBtn?.addEventListener("click", sayHiAndEnter);

  // Clicking the sticker or anywhere else stays on the sticker & plays cool animations
  splash.addEventListener("click", (e) => {
    if (e.target.closest("#welcomeEnterBtn")) return;
    playCoolStickerAnim(e.clientX, e.clientY);
  });
}

/* ================================
   Christmas Snowfall, Tree & Santa
   ================================ */
function initChristmasExperience() {
  initSnowfallCanvas();
  initChristmasInteractions();
}

function initSnowfallCanvas() {
  const canvas = document.getElementById("snowCanvas");
  const toggleBtn = document.getElementById("xmasToggle");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let running = !reducedMotion;
  let animId = null;
  let width = 0;
  let height = 0;
  let flakes = [];

  const createFlakes = () => {
    const count = Math.min(Math.floor(window.innerWidth / 12), 110);
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.8 + 1.1,
      speedY: Math.random() * 1.15 + 0.45,
      swayAmp: Math.random() * 0.9 + 0.3,
      swaySpeed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.65 + 0.25,
      isCrystal: Math.random() < 0.16,
    }));
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createFlakes();
  };

  const drawCrystal = (x, y, r) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = 0.9;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-r * 1.6, 0);
      ctx.lineTo(r * 1.6, 0);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  };

  const render = () => {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      f.phase += f.swaySpeed;
      f.y += f.speedY;
      f.x += Math.sin(f.phase) * f.swayAmp;

      if (f.y > height + 10) {
        f.y = -10;
        f.x = Math.random() * width;
      }
      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      ctx.fillStyle = `rgba(96, 165, 250, ${f.opacity * 0.55})`;
      if (f.isCrystal) {
        drawCrystal(f.x, f.y, f.r);
      } else {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    animId = requestAnimationFrame(render);
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  if (running) {
    render();
  } else {
    document.body.classList.add("snow-paused");
    toggleBtn?.setAttribute("aria-pressed", "false");
  }

  toggleBtn?.addEventListener("click", () => {
    running = !running;
    toggleBtn.setAttribute("aria-pressed", String(running));
    document.body.classList.toggle("snow-paused", !running);
    if (running) {
      render();
    } else if (animId) {
      cancelAnimationFrame(animId);
      ctx.clearRect(0, 0, width, height);
    }
  });
}

function initChristmasInteractions() {
  const treeBtn = document.getElementById("xmasTreeBtn");
  const santaBtn = document.getElementById("santaSleigh");
  const toast = document.getElementById("xmasToast");
  let toastTimer = null;

  const wishes = [
    "📖 \"Tetapi aku dan seisi rumahku, kami akan beribadah kepada TUHAN!\" — Yosua 24:15",
    "🙏 Damai Sabat & sukacita Natal menyertai keluarga kita semua — Maranatha!",
    "✨ Salam hangat dalam kasih Kristus dari Sherwin, Ester, Ocean, dan Kai!",
    "🎄 Tuhan memberkati setiap langkah dan mezbah keluarga kita."
  ];
  let wishIdx = 0;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  };

  const spawnSparkles = (x, y) => {
    const icons = ["❄️", "✨", "⭐", "🎄", "🎁"];
    for (let i = 0; i < 10; i++) {
      const el = document.createElement("span");
      el.className = "xmas-sparkle";
      el.textContent = icons[i % icons.length];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() * 0.4 - 0.2);
      const dist = 48 + Math.random() * 54;
      el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--ty", `${Math.sin(angle) * dist - 20}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
  };

  treeBtn?.addEventListener("click", (e) => {
    const rect = treeBtn.getBoundingClientRect();
    spawnSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    showToast(wishes[wishIdx % wishes.length]);
    wishIdx += 1;
  });

  santaBtn?.addEventListener("click", () => {
    const rect = santaBtn.getBoundingClientRect();
    spawnSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    showToast("🎅 Ho Ho Ho! Selamat Natal untuk Keluarga Ocean Simbolon!");
  });
}
