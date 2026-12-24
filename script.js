/* ==========================================================================
   RAWDTYY ♡ — Interactive Scrapbook Script
   Tip for beginners: Edit photo paths, captions, or optional music below!
   ========================================================================== */

const CONFIG = {
  // All 10 photos in exact order (used by the Lightbox and easy to swap later).
  photos: [
    {
      src: "assets/photos/photo-01.jpg",
      alt: "Rawdtyy smiling outdoors on a bright afternoon",
      caption: "the birthday girl — instant mood boost"
    },
    {
      src: "assets/photos/photo-02.jpg",
      alt: "Full-length outdoor portrait of Rawdtyy smiling",
      caption: "calm & quietly unforgettable"
    },
    {
      src: "assets/photos/photo-03.jpg",
      alt: "Rawdtyy standing outdoors in front of sunlit greenery wearing blue",
      caption: "pure sunlight energy"
    },
    {
      src: "assets/photos/photo-04.jpg",
      alt: "Rawdtyy sitting and smiling on a warm sofa",
      caption: "cozy corner smile"
    },
    {
      src: "assets/photos/photo-05.jpg",
      alt: "Rawdtyy seated on a cream lounge chair with sunglasses on her head",
      caption: "main character energy, always"
    },
    {
      src: "assets/photos/photo-06.jpg",
      alt: "Rawdtyy smiling warmly at a café table",
      caption: "one of the good ones"
    },
    {
      src: "assets/photos/photo-07.jpg",
      alt: "Rawdtyy laughing in front of a vintage gallery wall and antique clock",
      caption: "frame 07a — laughing mid-second"
    },
    {
      src: "assets/photos/photo-08.jpg",
      alt: "Rawdtyy turned slightly and laughing in front of an antique clock",
      caption: "frame 07b — still laughing"
    },
    {
      src: "assets/photos/photo-09.jpg",
      alt: "Mirror selfie in a hanging woven chair framed by magenta flowers",
      caption: "pink frames suit you"
    },
    {
      src: "assets/photos/photo-10.jpg",
      alt: "Close-up warm portrait of Rawdtyy indoors",
      caption: "always effortlessly pretty"
    }
  ],

  // Safe Place photos (kept separate so the 10-photo Gallery lightbox stays 01 / 10).
  safePlacePhotos: [
    {
      src: "assets/photos/us-1.jpg",
      alt: "Selfie of us smiling together",
      caption: "us together ♡"
    },
    {
      src: "assets/photos/us-2.jpg",
      alt: "Another smiling selfie of us together",
      caption: "my safe place"
    },
    {
      src: "assets/photos/us-3.jpeg",
      alt: "Night selfie of us smiling together",
      caption: "always in my corner"
    }
  ],

  // Optional background music:
  // Leave blank "" to omit the music button cleanly.
  // To enable later, drop an MP3 into assets/music.mp3 and set: "assets/music.mp3"
  musicUrl: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Toast helper (for small hidden surprises)
     ------------------------------------------------------------------------ */
  const toastBanner = document.getElementById("toastBanner");
  let toastTimer = null;

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.hidden = true;
    }, 3800);
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress, Sticky Nav State & Active Section Highlight
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");
  const navLinks = document.getElementById("navLinks");
  const navToggle = document.getElementById("navToggle");
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;

    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 40);

    const probe = scrollTop + window.innerHeight * 0.32;
    let activeId = sections[0]?.id || "";
    for (const sec of sections) {
      if (sec.offsetTop <= probe) activeId = sec.id;
    }
    for (const a of navAnchors) {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Mobile nav menu toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navAnchors.forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Entrance Button ("Open your little universe ♡")
     ------------------------------------------------------------------------ */
  const openUniverseBtn = document.getElementById("openUniverseBtn");
  if (openUniverseBtn) {
    openUniverseBtn.addEventListener("click", () => {
      const target = document.getElementById("story");
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
      showToast("Welcome to your little universe, Rawdtyy ♡");
      if (!prefersReducedMotion) launchConfetti({ count: 55, spread: 0.7 });
    });
  }

  // Easter Egg #1: Tap "Rawdtyy ♡" in header 3 times
  const brandSecretBtn = document.getElementById("brandSecretBtn");
  let brandTapCount = 0;
  let brandTapTimer = null;
  if (brandSecretBtn) {
    brandSecretBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      brandTapCount += 1;
      clearTimeout(brandTapTimer);
      brandTapTimer = setTimeout(() => { brandTapCount = 0; }, 1600);

      if (brandTapCount === 3) {
        brandTapCount = 0;
        showToast("Secret unlocked: Still glad you took my number that day. ♡");
        if (!prefersReducedMotion) launchConfetti({ count: 70, spread: 0.85 });
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Progressive Scroll Reveal (never leaves content stuck invisible)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     5. Hidden Easter Egg Star in Story Timeline
     ------------------------------------------------------------------------ */
  const storySecretBtn = document.getElementById("storySecretBtn");
  const storySecretNote = document.getElementById("storySecretNote");
  if (storySecretBtn && storySecretNote) {
    storySecretBtn.addEventListener("click", () => {
      const willShow = storySecretNote.hidden;
      storySecretNote.hidden = !willShow;
      storySecretBtn.setAttribute("aria-expanded", String(willShow));
    });
  }

  /* ------------------------------------------------------------------------
     6. The Lore — 4 Separate Interactive Flip Cards + Counter
     ------------------------------------------------------------------------ */
  const loreCards = Array.from(document.querySelectorAll(".lore-card"));
  const loreCounterText = document.getElementById("loreCounterText");
  const loreUnlockedBanner = document.getElementById("loreUnlockedBanner");
  const everOpened = new Set();
  let bannerCelebrated = false;

  loreCards.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.loreId;
      const isNowRevealed = card.classList.toggle("revealed");
      card.setAttribute("aria-expanded", String(isNowRevealed));

      if (isNowRevealed && id) {
        everOpened.add(id);
      }

      const count = everOpened.size;
      if (loreCounterText) {
        loreCounterText.textContent = `${count} / 4 exhibits unsealed`;
      }

      if (count === 4 && loreUnlockedBanner) {
        loreUnlockedBanner.hidden = false;
        if (!bannerCelebrated) {
          bannerCelebrated = true;
          showToast("All 4 lore exhibits unsealed. Zero spoilers leaked! ♡");
          if (!prefersReducedMotion) launchConfetti({ count: 65, spread: 0.75 });
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Full-Size Photo Lightbox (click, keyboard arrows, mobile swipe)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const openGalleryFirstBtn = document.getElementById("openGalleryFirstBtn");

  let activePhotos = CONFIG.photos;
  let currentPhotoIndex = 0;
  let lastFocusedElement = null;

  function renderLightbox(index) {
    const total = activePhotos.length;
    currentPhotoIndex = (index + total) % total;
    const item = activePhotos[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${String(currentPhotoIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }

  function openLightbox(index, photos = CONFIG.photos) {
    if (!lightbox) return;
    activePhotos = photos;
    lastFocusedElement = document.activeElement;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    lastFocusedElement?.focus?.();
  }

  document.querySelectorAll(".js-lightbox-trigger").forEach((el) => {
    const idx = parseInt(el.dataset.photoIndex || "0", 10);
    const group = el.dataset.lightboxGroup === "safe-place" ? CONFIG.safePlacePhotos : CONFIG.photos;
    el.addEventListener("click", () => openLightbox(idx, group));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx, group);
      }
    });
  });

  if (openGalleryFirstBtn) {
    openGalleryFirstBtn.addEventListener("click", () => openLightbox(0));
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxBackdrop?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => renderLightbox(currentPhotoIndex - 1));
  lightboxNext?.addEventListener("click", () => renderLightbox(currentPhotoIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(currentPhotoIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(currentPhotoIndex + 1);
  });

  // Mobile touch swipe inside lightbox
  let touchStartX = 0;
  lightbox?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox?.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      if (dx < 0) renderLightbox(currentPhotoIndex + 1);
      else renderLightbox(currentPhotoIndex - 1);
    }
  }, { passive: true });

  /* ------------------------------------------------------------------------
     8. Interactive Envelope & Handwritten Letter
     ------------------------------------------------------------------------ */
  const envelopeShell = document.getElementById("envelopeShell");
  const waxSealBtn = document.getElementById("waxSealBtn");
  const letterSheet = document.getElementById("letterSheet");
  const foldLetterBtn = document.getElementById("foldLetterBtn");
  const letterPsBtn = document.getElementById("letterPsBtn");
  const letterPsSecret = document.getElementById("letterPsSecret");

  if (waxSealBtn && envelopeShell && letterSheet) {
    waxSealBtn.addEventListener("click", () => {
      envelopeShell.classList.add("opening");
      waxSealBtn.setAttribute("aria-expanded", "true");
      const delay = prefersReducedMotion ? 0 : 620;
      setTimeout(() => {
        envelopeShell.classList.add("is-hidden");
        letterSheet.hidden = false;
        letterSheet.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center"
        });
      }, delay);
    });
  }

  if (foldLetterBtn && envelopeShell && letterSheet && waxSealBtn) {
    foldLetterBtn.addEventListener("click", () => {
      letterSheet.hidden = true;
      envelopeShell.classList.remove("is-hidden", "opening");
      waxSealBtn.setAttribute("aria-expanded", "false");
      envelopeShell.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center"
      });
    });
  }

  if (letterPsBtn && letterPsSecret) {
    letterPsBtn.addEventListener("click", () => {
      const show = letterPsSecret.hidden;
      letterPsSecret.hidden = !show;
      letterPsBtn.setAttribute("aria-expanded", String(show));
    });
  }

  /* ------------------------------------------------------------------------
     9. Final Surprise + Smooth Canvas Confetti
     ------------------------------------------------------------------------ */
  const confettiCanvas = document.getElementById("confettiCanvas");
  const ctx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
  let particles = [];
  let animFrameId = null;

  function resizeCanvas() {
    if (!confettiCanvas) return;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  const CONFETTI_COLORS = ["#f8dfe4", "#c97e8e", "#5c1d2e", "#e7cfa8", "#fcf7f1", "#d99aa8"];

  function launchConfetti({ count = 130, spread = 0.9 } = {}) {
    if (!ctx || !confettiCanvas || prefersReducedMotion) return;
    resizeCanvas();

    const originX = confettiCanvas.width * 0.5;
    const originY = confettiCanvas.height * 0.55;

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * spread * 1.4;
      const speed = 5 + Math.random() * 11;
      particles.push({
        x: originX + (Math.random() - 0.5) * 140,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 5 + Math.random() * 6,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        shape: Math.random() > 0.35 ? "rect" : "circle",
        gravity: 0.22 + Math.random() * 0.08,
        alpha: 1
      });
    }

    if (!animFrameId) animateConfetti();
  }

  function animateConfetti() {
    if (!ctx || !confettiCanvas) return;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    particles = particles.filter((p) => p.alpha > 0.03 && p.y < confettiCanvas.height + 30);

    for (const p of particles) {
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      if (p.y > confettiCanvas.height * 0.72) p.alpha -= 0.015;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      animFrameId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      animFrameId = null;
    }
  }

  const surpriseBtn = document.getElementById("surpriseBtn");
  const surpriseBtnLabel = document.getElementById("surpriseBtnLabel");
  const finalRevealCard = document.getElementById("finalRevealCard");
  const replayConfettiBtn = document.getElementById("replayConfettiBtn");

  if (surpriseBtn && finalRevealCard) {
    surpriseBtn.addEventListener("click", () => {
      const opening = finalRevealCard.hidden;
      finalRevealCard.hidden = false;
      surpriseBtn.setAttribute("aria-expanded", "true");
      if (surpriseBtnLabel) surpriseBtnLabel.textContent = "Happy Birthday, Rawdtyy ♡";
      launchConfetti({ count: 160, spread: 1.0 });
      if (opening) {
        finalRevealCard.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "center"
        });
      }
    });
  }

  if (replayConfettiBtn) {
    replayConfettiBtn.addEventListener("click", () => {
      launchConfetti({ count: 140, spread: 1.0 });
    });
  }

  /* ------------------------------------------------------------------------
     10. Optional Background Music (strictly hidden when no file is set)
     ------------------------------------------------------------------------ */
  if (CONFIG.musicUrl && CONFIG.musicUrl.trim() !== "") {
    const audio = new Audio(CONFIG.musicUrl);
    audio.loop = true;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "music-toggle-pill";
    btn.setAttribute("aria-label", "Play background music");
    btn.textContent = "♪ Play music";
    btn.style.cssText =
      "position:fixed;bottom:20px;right:20px;z-index:110;padding:0.55rem 1rem;" +
      "border-radius:999px;border:1px solid rgba(92,29,46,0.2);background:#fffdfb;" +
      "color:#5c1d2e;font-size:0.82rem;font-weight:600;box-shadow:0 8px 24px rgba(75,24,38,0.16);cursor:pointer;";

    btn.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
          btn.textContent = "❚❚ Pause music";
          btn.setAttribute("aria-label", "Pause background music");
        } catch {
          showToast("Couldn't play the audio file — check assets/music.mp3 path.");
        }
      } else {
        audio.pause();
        btn.textContent = "♪ Play music";
        btn.setAttribute("aria-label", "Play background music");
      }
    });

    document.body.appendChild(btn);
  }
});
