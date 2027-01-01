const LANG_STORAGE_KEY = "oceanSimbolon_lang_v1";

const UI_TEXT = {
  id: {
    pageTitle: "Cerita Alkitab — Ocean & Kai | Keluarga Ocean dan Kai",
    splashGreeting: "Hai! Selamat datang ✨",
    nyKicker: "Selamat Natal &",
    nyHeadline: "Selamat Tahun Baru 2027",
    nySplashWish: "Kiranya damai sejahtera, sukacita, dan penyertaan Tuhan senantiasa menyertai sepanjang tahun yang baru ✨",
    nyFromTag: "Dari Keluarga Ocean & Kai",
    nyPill: "❄️ Natal & Tahun Baru 2027",
    nyCardSubScript: "Selamat Natal &",
    nyCardMessage: "Kiranya kasih, damai sejahtera, dan penyertaan Tuhan selalu menyertai setiap langkah kita di tahun yang baru.",
    nyCardSignature: "— Keluarga Ocean & Kai",
    promoBadge: "BARU",
    promoTitle: "Sekarang Ada Versi Bahasa Inggris!",
    promoSub: "Tekan tombol ID / EN di kanan atas",
    promoShort: "Tersedia dalam Bahasa Indonesia & English",
    btnSkip: "Lewati",
    introKickerHome: "Selamat Datang di Rumah Kami",
    introFamilyHTML: 'Keluarga <span class="accent-word">Ocean dan Kai</span>',
    introKickerStory: "Cerita Hari Ini",
    svgDavid: "Daud & Goliat",
    svgMoses: "Musa",
    brand: "Keluarga Ocean dan Kai",
    navStory: "Cerita Alkitab",
    navReflection: "Simpulan & Ayat",
    btnMusic: "Musik",
    btnAnim: "Animasi",
    headerEyebrow: "Cerita Alkitab Harian · Ocean & Kai",
    roleOcean: "Kakak",
    roleKai: "Adik",
    reflectionTitle: "Simpulan",
    btnShareWa: "Bagikan ke WhatsApp",
    btnCopy: "Salin Renungan",
    footerVerse: "Yosua 24:15",
    tabToday: "Hari Ini",
    tabPrevious: "Cerita Sebelumnya",
    tabScheduled: "Terjadwal",
    previewTag: "Preview Terjadwal",
    shareHeading: "Cerita Alkitab Ocean & Kai",
    shareReadMore: "Baca cerita lengkapnya di:",
    copyConclusionLabel: "Simpulan:",
    toastCopied: "Renungan berhasil disalin",
    toastCopyFail: "Gagal menyalin otomatis",
    toastMusicOn: "Musik dinyalakan",
    toastMusicOff: "Musik dimatikan",
    toastLangSwitched: "Bahasa diganti ke Indonesia",
    langToggleTitle: "Ganti ke Bahasa Inggris (Switch to English)",
    musicToggleTitle: "Nyalakan / Matikan Musik Latar",
    animToggleTitle: "Matikan / Nyalakan Animasi Latar"
  },
  en: {
    pageTitle: "Bible Stories — Ocean & Kai | Ocean & Kai's Family",
    splashGreeting: "Hi! Welcome ✨",
    nyKicker: "Merry Christmas &",
    nyHeadline: "Happy New Year 2027",
    nySplashWish: "May God's peace, joy, and abundant blessings be with you throughout the new year ✨",
    nyFromTag: "From Ocean & Kai's Family",
    nyPill: "❄️ Christmas & New Year 2027",
    nyCardSubScript: "Merry Christmas &",
    nyCardMessage: "May God's love, peace, and guidance shine upon every step we take in this brand-new year.",
    nyCardSignature: "— Ocean & Kai's Family",
    promoBadge: "NEW",
    promoTitle: "Now Available in English!",
    promoSub: "Tap the ID / EN button at the top right",
    promoShort: "Available in Indonesian & English",
    btnSkip: "Skip",
    introKickerHome: "Welcome to Our Home",
    introFamilyHTML: '<span class="accent-word">Ocean &amp; Kai\'s</span> Family',
    introKickerStory: "Today's Story",
    svgDavid: "David & Goliath",
    svgMoses: "Moses",
    brand: "Ocean & Kai's Family",
    navStory: "Bible Stories",
    navReflection: "Takeaway & Verse",
    btnMusic: "Music",
    btnAnim: "Animation",
    headerEyebrow: "Daily Bible Stories · Ocean & Kai",
    roleOcean: "Big Sister",
    roleKai: "Little Brother",
    reflectionTitle: "Takeaway",
    btnShareWa: "Share to WhatsApp",
    btnCopy: "Copy Devotional",
    footerVerse: "Joshua 24:15",
    tabToday: "Today",
    tabPrevious: "Previous Story",
    tabScheduled: "Scheduled",
    previewTag: "Scheduled Preview",
    shareHeading: "Ocean & Kai Bible Stories",
    shareReadMore: "Read the full story at:",
    copyConclusionLabel: "Takeaway:",
    toastCopied: "Devotional copied to clipboard",
    toastCopyFail: "Could not copy automatically",
    toastMusicOn: "Music turned on",
    toastMusicOff: "Music turned off",
    toastLangSwitched: "Switched language to English",
    langToggleTitle: "Switch to Indonesian (Ganti ke Bahasa Indonesia)",
    musicToggleTitle: "Turn Background Music On / Off",
    animToggleTitle: "Turn Background Animation On / Off"
  }
};

let currentLang = "id";
try {
  const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
  if (savedLang === "en" || savedLang === "id") currentLang = savedLang;
} catch {
  currentLang = "id";
}

function getLangText(key) {
  return (UI_TEXT[currentLang] && UI_TEXT[currentLang][key]) || UI_TEXT.id[key] || "";
}

function getLocalizedStory(story, lang = currentLang) {
  if (!story) return null;
  if (lang === "en" && story.en) {
    return {
      ...story,
      episode: story.en.episode || story.episode,
      category: story.en.category || story.category,
      title: story.en.title || story.title,
      subtitle: story.en.subtitle || story.subtitle,
      bibleBook: story.en.bibleBook || story.bibleBook,
      dialogue: story.en.dialogue || story.dialogue,
      conclusion: story.en.conclusion || story.conclusion,
      verse: story.en.verse || story.verse,
      verseRef: story.en.verseRef || story.verseRef
    };
  }
  return story;
}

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

function formatDateByLang(dateStr, lang = currentLang) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  if (lang === "en") {
    const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${monthsEn[m - 1]} ${d}, ${y}`;
  }
  const monthsId = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  return `${d} ${monthsId[m - 1]} ${y}`;
}

function getActiveStories() {
  if (typeof BIBLE_STORIES === "undefined" || !BIBLE_STORIES.length) return [];

  // Scheduler dimatikan: semua cerita langsung tampil (diurutkan terbaru di atas)
  return BIBLE_STORIES
    .map((story) => ({ ...story, isScheduled: false }))
    .sort((a, b) => (b.publishDate || "").localeCompare(a.publishDate || ""));
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const activeStories = getActiveStories();

  const langToggleBtn = document.getElementById("langToggle");
  const langLabelEl = document.getElementById("langLabel");
  const introFamilyTitleEl = document.getElementById("introFamilyTitle");
  const introStoryTitleEl = document.getElementById("introStoryTitle");
  const introStoryMetaEl = document.getElementById("introStoryMeta");
  const musicToggleBtn = document.getElementById("musicToggle");
  const animToggleBtn = document.getElementById("xmasToggle");

  const applyLanguageUI = () => {
    const isEn = currentLang === "en";
    document.documentElement.lang = currentLang;
    document.title = getLangText("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getLangText(key);
      if (val) el.textContent = val;
    });

    if (introFamilyTitleEl) {
      introFamilyTitleEl.innerHTML = getLangText("introFamilyHTML");
    }

    if (langLabelEl) langLabelEl.textContent = isEn ? "EN" : "ID";
    if (langToggleBtn) {
      langToggleBtn.setAttribute("aria-pressed", String(isEn));
      langToggleBtn.classList.toggle("is-en", isEn);
      langToggleBtn.title = getLangText("langToggleTitle");
    }
    if (musicToggleBtn) musicToggleBtn.title = getLangText("musicToggleTitle");
    if (animToggleBtn) animToggleBtn.title = getLangText("animToggleTitle");

    if (activeStories[0]) {
      const firstStory = getLocalizedStory(activeStories[0], currentLang);
      if (introStoryTitleEl) introStoryTitleEl.textContent = firstStory.title;
      if (introStoryMetaEl) introStoryMetaEl.textContent = `${firstStory.bibleBook} · Ocean & Kai`;
    }
  };

  applyLanguageUI();
  initThreeStageWelcome(activeStories[0]);
  initStorySnowfall();
  initStoryMusic();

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
      (rawStory, idx) => {
        const story = getLocalizedStory(rawStory, currentLang);
        const prefix = story.isScheduled
          ? `${getLangText("tabScheduled")} (${formatDateByLang(story.publishDate, currentLang)})`
          : idx === 0
            ? getLangText("tabToday")
            : getLangText("tabPrevious");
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
    const story = getLocalizedStory(activeStories[currentStoryIndex], currentLang);
    if (!story) return;

    const dateText = story.publishDate ? ` · ${formatDateByLang(story.publishDate, currentLang)}` : "";
    const statusText = story.isScheduled ? ` · [${getLangText("previewTag")}]` : "";

    if (titleEl) titleEl.textContent = story.title;
    if (subtitleEl) subtitleEl.textContent = story.subtitle;
    if (metaEl) metaEl.textContent = `${story.episode} · ${story.bibleBook}${dateText}${statusText}`;
    if (conclusionEl) conclusionEl.textContent = story.conclusion;
    if (verseEl) verseEl.textContent = story.verse;
    if (verseRefEl) verseRefEl.textContent = `— ${story.verseRef}`;

    chatFeedEl.innerHTML = story.dialogue
      .map((line) => {
        const char = STORY_CHARACTERS[line.speaker] || STORY_CHARACTERS.ocean;
        const speakerClass = `is-${line.speaker || "ocean"}`;
        const sceneHTML = line.illustration
          ? `
          <figure class="story-scene">
            <img src="${line.illustration.src}" alt="${line.illustration.alt || story.title}" loading="lazy" />
            ${line.illustration.caption ? `<figcaption>${line.illustration.caption}</figcaption>` : ""}
          </figure>
        `
          : "";

        return `
          <div class="dialogue-row ${speakerClass}">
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
      `${getLangText("shareHeading")}: ${story.title}\n\n` +
      `${story.conclusion}\n\n` +
      `${story.verse} — ${story.verseRef}\n\n` +
      `${getLangText("shareReadMore")} ${window.location.href}`;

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
    const story = getLocalizedStory(activeStories[currentStoryIndex], currentLang);
    const text = `${getLangText("shareHeading")} — ${story.title}\n\n${getLangText("copyConclusionLabel")}\n${story.conclusion}\n\n${story.verse} — ${story.verseRef}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(getLangText("toastCopied"));
    } catch {
      showToast(getLangText("toastCopyFail"));
    }
  });

  langToggleBtn?.addEventListener("click", () => {
    currentLang = currentLang === "id" ? "en" : "id";
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch {
      // ignore storage errors
    }
    applyLanguageUI();
    renderStory(currentStoryIndex);
    showToast(getLangText("toastLangSwitched"));
  });

  renderStory(0);
});

function initThreeStageWelcome(todayStory) {
  const splash = document.getElementById("welcomeSplash");
  const familyStage = document.getElementById("familyIntroStage");
  const storyStage = document.getElementById("storyIntroStage");
  const introStoryTitle = document.getElementById("introStoryTitle");
  const introStoryMeta = document.getElementById("introStoryMeta");

  if (!splash) return;

  if (todayStory) {
    const localized = getLocalizedStory(todayStory, currentLang);
    if (introStoryTitle) introStoryTitle.textContent = localized.title;
    if (introStoryMeta) introStoryMeta.textContent = `${localized.bibleBook} · Ocean & Kai`;
  }

  const STORAGE_KEY = "oceanSimbolon_intro_ny2027";
  let alreadyShown = false;
  try {
    alreadyShown = sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    alreadyShown = false;
  }

  if (alreadyShown) {
    splash.classList.add("is-hidden");
    return;
  }

  try {
    sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // ignore storage errors in restricted browsing modes
  }

  document.body.style.overflow = "hidden";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    const timer = setTimeout(doneOnce, reducedMotion ? 1200 : 2500);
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
    showStoryTitleStage();
    requestAnimationFrame(() => {
      familyStage.classList.add("is-leaving");
      setTimeout(() => {
        familyStage.classList.remove("is-active", "is-leaving");
        familyStage.setAttribute("aria-hidden", "true");
      }, 560);
    });
  };

  let stage1Done = false;
  let secondsLeft = 10;
  const skipBtn = document.getElementById("welcomeSkipBtn");
  const countdownEl = document.getElementById("welcomeSkipCountdown");
  if (countdownEl) countdownEl.textContent = `(${secondsLeft})`;

  const finishStage1ToFamily = () => {
    if (stage1Done) return;
    stage1Done = true;
    clearTimeout(stage1Timer);
    clearInterval(countdownTimer);

    if (familyStage) {
      familyStage.classList.add("is-active");
      familyStage.setAttribute("aria-hidden", "false");

      let famDone = false;
      const famDoneOnce = () => {
        if (famDone) return;
        famDone = true;
        finishFamilyToStoryTitle();
      };
      const famTimer = setTimeout(famDoneOnce, reducedMotion ? 1500 : 3200);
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
  };

  const countdownTimer = setInterval(() => {
    secondsLeft -= 1;
    if (countdownEl && secondsLeft > 0) {
      countdownEl.textContent = `(${secondsLeft})`;
    }
  }, 1000);

  const stage1Timer = setTimeout(finishStage1ToFamily, 10000);
  skipBtn?.addEventListener("click", finishStage1ToFamily, { once: true });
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

function initStoryMusic() {
  const audio = document.getElementById("storyBgm");
  const toggleBtn = document.getElementById("musicToggle");
  const toastEl = document.getElementById("storyToast");
  if (!audio || !toggleBtn) return;

  const iconEl = toggleBtn.querySelector(".music-icon");
  const PREF_KEY = "oceanSimbolon_bgm_off";
  const TARGET_VOLUME = 0.10; // Volume sangat pelan & lembut saat membaca

  audio.loop = true;
  audio.volume = 0;

  let isPlaying = false;
  let isStarting = false;
  let userTurnedOff = localStorage.getItem(PREF_KEY) === "1";
  let fadeTimer = null;
  let toastTimer = null;

  const showMusicToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  };

  const updateButtonUI = (playing) => {
    toggleBtn.setAttribute("aria-pressed", String(playing));
    toggleBtn.classList.toggle("is-playing", playing);
    if (iconEl) iconEl.textContent = playing ? "🎵" : "🔇";
  };

  const fadeTo = (target, durationMs = 1000, onDone) => {
    clearInterval(fadeTimer);
    const steps = 20;
    const stepMs = Math.max(20, Math.round(durationMs / steps));
    const startVol = audio.volume;
    const delta = (target - startVol) / steps;
    let currentStep = 0;

    fadeTimer = setInterval(() => {
      currentStep += 1;
      if (currentStep >= steps) {
        audio.volume = Math.max(0, Math.min(1, target));
        clearInterval(fadeTimer);
        if (onDone) onDone();
      } else {
        audio.volume = Math.max(0, Math.min(1, startVol + delta * currentStep));
      }
    }, stepMs);
  };

  const startMusic = async () => {
    if (isPlaying || isStarting) return isPlaying;
    isStarting = true;
    try {
      audio.volume = 0;
      await audio.play();
      isPlaying = true;
      updateButtonUI(true);
      fadeTo(TARGET_VOLUME, 1200);
      return true;
    } catch {
      updateButtonUI(false);
      return false;
    } finally {
      isStarting = false;
    }
  };

  const stopMusic = () => {
    isPlaying = false;
    updateButtonUI(false);
    fadeTo(0, 350, () => {
      audio.pause();
    });
  };

  // Toggle manual On/Off
  toggleBtn.addEventListener("click", async () => {
    if (isPlaying) {
      userTurnedOff = true;
      localStorage.setItem(PREF_KEY, "1");
      stopMusic();
      showMusicToast(getLangText("toastMusicOff"));
    } else {
      userTurnedOff = false;
      localStorage.removeItem(PREF_KEY);
      const ok = await startMusic();
      if (ok) showMusicToast(getLangText("toastMusicOn"));
    }
  });

  // Otomatis mulai langsung saat halaman dibuka (dan fallback di sentuhan/klik pertama jika browser memblokir autoplay)
  const tryAutoStart = async () => {
    if (userTurnedOff || isPlaying) return;
    await startMusic();
  };

  const onFirstGesture = async (e) => {
    if (e.target.closest("#musicToggle")) return;
    await tryAutoStart();
    if (isPlaying) {
      document.removeEventListener("pointerdown", onFirstGesture);
      document.removeEventListener("touchstart", onFirstGesture);
      document.removeEventListener("keydown", onFirstGesture);
    }
  };
  document.addEventListener("pointerdown", onFirstGesture, { passive: true });
  document.addEventListener("touchstart", onFirstGesture, { passive: true });
  document.addEventListener("keydown", onFirstGesture, { passive: true });

  // Jeda sementara saat tab/aplikasi tidak aktif agar ramah di HP
  document.addEventListener("visibilitychange", () => {
    if (!isPlaying) return;
    if (document.hidden) {
      audio.pause();
    } else if (!userTurnedOff) {
      audio.play().catch(() => {});
    }
  });

  updateButtonUI(false);

  // Langsung coba putar musik saat pertama kali halaman dibuka
  if (!userTurnedOff) {
    tryAutoStart();
  }
}
