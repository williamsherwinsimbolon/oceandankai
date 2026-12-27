function getTodayWIB() {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Jakarta",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date());
  } catch {
    const now = new Date();
    const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
    return wib.toISOString().slice(0, 10);
  }
}

function formatDateID(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return `${d} ${months[m - 1]} ${y}`;
}

function getActiveStories() {
  if (typeof BIBLE_STORIES === "undefined" || !BIBLE_STORIES.length) return [];

  const todayWIB = getTodayWIB();
  const isPreview = new URLSearchParams(window.location.search).get("preview") === "1";

  const withStatus = BIBLE_STORIES.map((story) => ({
    ...story,
    isScheduled: Boolean(story.publishDate && story.publishDate > todayWIB)
  }));

  const filtered = isPreview
    ? withStatus
    : withStatus.filter((story) => !story.isScheduled);

  const list = filtered.length ? filtered : [withStatus[withStatus.length - 1]];

  return list.sort((a, b) => (b.publishDate || "").localeCompare(a.publishDate || ""));
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const activeStories = getActiveStories();

  initThreeStageWelcome(activeStories[0]);
  initStorySnowfall();

  if (!activeStories.length) return;

  let currentStoryIndex = 0;

  const tabsEl = document.getElementById("storyTabs");
  const titleEl = document.getElementById("storyTitle");
  const subtitleEl = document.getElementById("storySubtitle");
  const metaEl = document.getElementById("storyMeta");
  const chatFeedEl = document.getElementById("chatFeed");
  const conclusionEl = document.getElementById("storyConclusion");
  const verseEl = document.getElementById("storyVerse");
  const verseRefEl = document.getElementById("storyVerseRef");
  const shareWaBtn = document.getElementById("shareWaBtn");
  const copyBtn = document.getElementById("copyStoryBtn");
  const toastEl = document.getElementById("storyToast");

  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  const observeRows = () => {
    const rows = chatFeedEl.querySelectorAll(".dialogue-row, .story-scene");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    rows.forEach((row) => observer.observe(row));
  };

  const renderTabs = () => {
    if (!tabsEl) return;
    if (activeStories.length <= 1) {
      tabsEl.innerHTML = "";
      return;
    }
    tabsEl.innerHTML = activeStories.map(
      (story, idx) => {
        const prefix = story.isScheduled
          ? `Terjadwal (${formatDateID(story.publishDate)})`
          : idx === 0
            ? "Hari Ini"
            : "Cerita Sebelumnya";
        return `
      <button
        type="button"
        class="story-tab${idx === currentStoryIndex ? " is-active" : ""}"
        role="tab"
        aria-selected="${idx === currentStoryIndex}"
        data-story-idx="${idx}"
      >
        ${prefix} &middot; ${story.title}
      </button>
    `;
      }
    ).join("");
  };

  const renderStory = (idx) => {
    currentStoryIndex = idx;
    const story = activeStories[currentStoryIndex];
    if (!story) return;

    const dateText = story.publishDate ? ` · ${formatDateID(story.publishDate)}` : "";
    const statusText = story.isScheduled ? " · [Preview Terjadwal]" : "";

    if (titleEl) titleEl.textContent = story.title;
    if (subtitleEl) subtitleEl.textContent = story.subtitle;
    if (metaEl) metaEl.textContent = `${story.episode} · ${story.bibleBook}${dateText}${statusText}`;
    if (conclusionEl) conclusionEl.textContent = story.conclusion;
    if (verseEl) verseEl.textContent = story.verse;
    if (verseRefEl) verseRefEl.textContent = `— ${story.verseRef}`;

    chatFeedEl.innerHTML = story.dialogue
      .map((line) => {
        const char = STORY_CHARACTERS[line.speaker] || STORY_CHARACTERS.ocean;
        const isOcean = line.speaker === "ocean";
        const sceneHTML = line.illustration
          ? `
          <figure class="story-scene">
            <img src="${line.illustration.src}" alt="${line.illustration.alt || story.title}" loading="lazy" />
            ${line.illustration.caption ? `<figcaption>${line.illustration.caption}</figcaption>` : ""}
          </figure>
        `
          : "";

        return `
          <div class="dialogue-row ${isOcean ? "is-ocean" : "is-kai"}">
            <div class="dialogue-avatar">
              <img src="${char.avatar}" alt="${char.name}" loading="lazy" />
            </div>
            <div class="dialogue-card">
              <span class="dialogue-speaker">${char.name}</span>
              <p class="dialogue-text">${line.text}</p>
            </div>
          </div>
          ${sceneHTML}
        `;
      })
      .join("");

    observeRows();
    renderTabs();

    const shareMessage =
      `Cerita Alkitab Ocean & Kai: ${story.title}\n\n` +
      `${story.conclusion}\n\n` +
      `${story.verse} — ${story.verseRef}\n\n` +
      `Baca cerita lengkapnya di: ${window.location.href}`;

    if (shareWaBtn) {
      shareWaBtn.href = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
    }
  };

  tabsEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-story-idx]");
    if (!btn) return;
    renderStory(Number(btn.dataset.storyIdx));
  });

  copyBtn?.addEventListener("click", async () => {
    const story = activeStories[currentStoryIndex];
    const text = `Cerita Alkitab Ocean & Kai — ${story.title}\n\nSimpulan:\n${story.conclusion}\n\n${story.verse} — ${story.verseRef}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Renungan berhasil disalin");
    } catch {
      showToast("Gagal menyalin otomatis");
    }
  });

  renderStory(0);
});

function initThreeStageWelcome(todayStory) {
  const splash = document.getElementById("welcomeSplash");
  const familyStage = document.getElementById("familyIntroStage");
  const storyStage = document.getElementById("storyIntroStage");
  const stickerBtn = document.getElementById("welcomeStickerBtn");
  const enterBtn = document.getElementById("welcomeEnterBtn");
  const bubble = document.getElementById("stickerBubble");
  const bubbleText = document.getElementById("stickerBubbleText");
  const introStoryTitle = document.getElementById("introStoryTitle");
  const introStoryMeta = document.getElementById("introStoryMeta");

  if (!splash) return;

  // Populate Stage 3 title card dynamically from today's active scheduled story
  if (todayStory) {
    if (introStoryTitle) introStoryTitle.textContent = todayStory.title;
    if (introStoryMeta) introStoryMeta.textContent = `${todayStory.bibleBook} · Ocean & Kai`;
  }

  const STORAGE_KEY = "oceanSimbolon_welcomed_v4";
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
    "Ocean & Kai mau cerita nih 🥰 Klik Hai!",
    "Yuk dengar cerita hari ini! Klik 👋 Hai!"
  ];

  const playStickerAnim = () => {
    if (entering || !stickerBtn) return;
    const anim = playAnims[playIdx % playAnims.length];
    const msg = playMessages[playIdx % playMessages.length];
    playIdx += 1;

    stickerBtn.classList.remove(...playAnims);
    void stickerBtn.offsetWidth;
    stickerBtn.classList.add(anim);
    if (bubbleText) bubbleText.textContent = msg;
  };

  const finishToStoryPage = () => {
    if (!storyStage) {
      document.body.style.overflow = "";
      return;
    }
    storyStage.classList.add("is-leaving");
    document.body.style.overflow = "";
    setTimeout(() => {
      storyStage.classList.remove("is-active", "is-leaving");
      storyStage.setAttribute("aria-hidden", "true");
    }, 580);
  };

  const showStoryTitleStage = () => {
    if (!storyStage) {
      document.body.style.overflow = "";
      return;
    }
    storyStage.classList.add("is-active");
    storyStage.setAttribute("aria-hidden", "false");

    let done = false;
    const doneOnce = () => {
      if (done) return;
      done = true;
      finishToStoryPage();
    };
    const timer = setTimeout(doneOnce, 2500);
    storyStage.addEventListener(
      "click",
      () => {
        clearTimeout(timer);
        doneOnce();
      },
      { once: true }
    );
  };

  const finishFamilyToStoryTitle = () => {
    if (!familyStage) {
      showStoryTitleStage();
      return;
    }
    // Activate Stage 3 underneath Stage 2 first so there is zero white/page flash
    showStoryTitleStage();
    requestAnimationFrame(() => {
      familyStage.classList.add("is-leaving");
      setTimeout(() => {
        familyStage.classList.remove("is-active", "is-leaving");
        familyStage.setAttribute("aria-hidden", "true");
      }, 560);
    });
  };

  const sayHiAndEnter = (e) => {
    e.stopPropagation();
    if (entering) return;
    entering = true;

    stickerBtn?.classList.remove(...playAnims);
    stickerBtn?.classList.add("popped");
    bubble?.classList.add("said-hi");
    if (bubbleText) bubbleText.textContent = "Hai! Selamat Datang! ✨";

    sessionStorage.setItem(STORAGE_KEY, "1");

    setTimeout(() => {
      if (familyStage) {
        // Reveal Stage 2 underneath Stage 1 BEFORE fading Stage 1 out (no glitch/flash!)
        familyStage.classList.add("is-active");
        familyStage.setAttribute("aria-hidden", "false");

        let famDone = false;
        const famDoneOnce = () => {
          if (famDone) return;
          famDone = true;
          finishFamilyToStoryTitle();
        };
        const famTimer = setTimeout(famDoneOnce, 3200);
        familyStage.addEventListener(
          "click",
          () => {
            clearTimeout(famTimer);
            famDoneOnce();
          },
          { once: true }
        );
      } else {
        showStoryTitleStage();
      }

      requestAnimationFrame(() => {
        splash.classList.add("is-leaving");
        setTimeout(() => {
          splash.classList.add("is-hidden");
        }, 560);
      });
    }, 620);
  };

  enterBtn?.addEventListener("click", sayHiAndEnter);
  splash.addEventListener("click", (e) => {
    if (e.target.closest("#welcomeEnterBtn")) return;
    playStickerAnim();
  });
}

function initStorySnowfall() {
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

  const palette = [
    "rgba(96, 165, 250, 0.42)",  // sky blue
    "rgba(244, 114, 182, 0.36)", // soft pink
    "rgba(251, 191, 36, 0.42)",  // sunny yellow
    "rgba(52, 211, 153, 0.36)"   // soft mint
  ];

  const createFlakes = () => {
    const count = Math.min(Math.floor(window.innerWidth / 22), 55);
    flakes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 4.5 + 2.4,
      speedY: -(Math.random() * 0.55 + 0.22), // gently floats upward like kids' bubbles & stars
      swayAmp: Math.random() * 0.65 + 0.2,
      swaySpeed: Math.random() * 0.012 + 0.004,
      phase: Math.random() * Math.PI * 2,
      color: palette[i % palette.length],
      isStar: Math.random() < 0.38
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

  const drawStar = (x, y, r) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const nextAngle = angle + Math.PI / 4;
      if (i === 0) ctx.moveTo(Math.cos(angle) * r * 1.4, Math.sin(angle) * r * 1.4);
      else ctx.lineTo(Math.cos(angle) * r * 1.4, Math.sin(angle) * r * 1.4);
      ctx.lineTo(Math.cos(nextAngle) * r * 0.45, Math.sin(nextAngle) * r * 0.45);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const render = () => {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      f.phase += f.swaySpeed;
      f.y += f.speedY;
      f.x += Math.sin(f.phase) * f.swayAmp;

      if (f.y < -14) {
        f.y = height + 14;
        f.x = Math.random() * width;
      }
      if (f.x > width + 14) f.x = -14;
      if (f.x < -14) f.x = width + 14;

      ctx.fillStyle = f.color;
      if (f.isStar) {
        drawStar(f.x, f.y, f.r);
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
