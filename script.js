/* ==========================================================================
   IMPRESS PHOTOGRAPHY — ORIGINAL PORTFOLIO & VIDEO REEL CONTROLLER
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "918391853352";

  // 12 Curated Original Works directly from @impress__photography7216, @somnath123486 & Facebook
  const PORTFOLIO_ITEMS = [
    {
      title: "Promises & Topor — Couple Series",
      category: "Weddings & Rituals",
      location: "Kolkata · Original Wedding Shoot",
      image: "assets/images/work-wedding-couple.jpg",
      desc: "Outdoor Bengali wedding couple portraiture featuring traditional shola topor, white-and-crimson Banarasi silk drapes, and serene daylight warmth.",
      credits: "Captured by @impress__photography7216 · Kolkata",
      socialUrl: "https://www.instagram.com/impress__photography7216/p/Db7T1mVklNq/",
      socialLabel: "View Wedding Carousel on Instagram"
    },
    {
      title: "Arohi — Crimson Studio Bridal",
      category: "Bridal & Portraits",
      location: "Haldia · Studio Editorial Collaboration",
      image: "assets/images/work-bridal-studio.jpg",
      desc: "High-contrast studio bridal lookbook shot under sculpted warm amber spotlighting against a deep midnight backdrop with jasmine gajra.",
      credits: "Photography & Videography: @somnath123486 / @impress__photography7216 · Face: @_bera_binita_ · Makeup: @madhuris_makeover_haldia",
      socialUrl: "https://www.instagram.com/somnath123486/p/DcQCounj-DP/",
      socialLabel: "View Studio Bridal Carousel"
    },
    {
      title: "Agomoni — Echoes of the Shankha",
      category: "Cultural & Concept",
      location: "Heritage Brick Arches · 2.5K+ Likes Featured",
      image: "assets/images/work-agomoni-conch.jpg",
      desc: "Fine-art Mahalaya & Agomoni portrait framed inside weathered red-brick colonnades as the subject blows the ceremonial white conch shell.",
      credits: "Cinematography & Photography: @somnath123486 · Concept with @_itz_sayantika____",
      socialUrl: "https://www.instagram.com/sayantikabera14307/p/DeTJhUDmaFq/",
      socialLabel: "View Agomoni Series on Instagram"
    },
    {
      title: "Behind the Veil — Bridal Detail",
      category: "Bridal & Portraits",
      location: "Wedding Rituals · Sindoor Daan",
      image: "assets/images/work-bridal-sindoor.jpg",
      desc: "Intimate bridal macro framing delicate white chandan art, golden pearl nath, and shimmering gold-brocade Banarasi veil.",
      credits: "Team: @impress__photography7216 & @somnath123486",
      socialUrl: "https://www.instagram.com/somnath123486/p/DZ5OB9ZD1Ym/",
      socialLabel: "View Bridal Detail Post"
    },
    {
      title: "Sacred Vows in Crimson & Ivory",
      category: "Weddings & Rituals",
      location: "West Bengal · Studio Page Cover",
      image: "assets/images/work-wedding-intimate.jpg",
      desc: "Graceful outdoor Bengali couple portrait featuring crimson-gold panjabi, traditional topor, and silk Banarasi pallu.",
      credits: "Official Cover Feature · Impress Photography Facebook Page",
      socialUrl: "https://www.facebook.com/profile.php?id=61584628512322",
      socialLabel: "View on Facebook Studio Page"
    },
    {
      title: "Happy Annaprashan — Little Bundle of Joy",
      category: "Baby & Annaprashan",
      location: "Kolkata & Haldia · Rice Ceremony",
      image: "assets/images/work-annaprashan.jpg",
      desc: "Heartwarming baby Annaprashan milestone portrait paired with custom Premiere Pro celebration reels for proud families.",
      credits: "Captured & Edited by @impress__photography7216",
      socialUrl: "https://www.instagram.com/impress__photography7216/reel/Dgsbv22zKN7/",
      socialLabel: "View Annaprashan Post on Instagram"
    },
    {
      title: "Elegance Draped by the Sea",
      category: "Bridal & Portraits",
      location: "Coastal Shoreline · South Indian Look",
      image: "assets/images/work-bridal-seaside.jpg",
      desc: "Emerald green and crimson silk draping paired with traditional gold temple jewellery and fresh floral gajra against ocean waves.",
      credits: "Team: @impress__photography7216 · Coastal Bridal Series",
      socialUrl: "https://www.instagram.com/somnath123486/p/DbhkjYuEelw/",
      socialLabel: "View Lookbook Post"
    },
    {
      title: "Golden Light & Sacred Lotus",
      category: "Cultural & Concept",
      location: "Outdoor Golden Hour · Agomoni Series",
      image: "assets/images/work-agomoni-lotus.jpg",
      desc: "Warm sunset rim light illuminating traditional white-and-red Bengali saree, alta-stained palms, and fresh lotus buds.",
      credits: "Photography: @somnath123486 · Agomoni Collection",
      socialUrl: "https://www.instagram.com/sayantikabera14307/p/DeTJhUDmaFq/",
      socialLabel: "View Agomoni Series"
    },
    {
      title: "Joy Rock — Live Stage Coverage",
      category: "Events & Stage",
      location: "Live Concert · @lalontori_official",
      image: "assets/images/work-concert-lalontori.jpg",
      desc: "Dynamic live stage photography capturing Bangla rock band performance energy beneath deep cobalt spotlights.",
      credits: "Live Concert Photography: Somnath Jana (@somnath123486)",
      socialUrl: "https://www.instagram.com/somnath123486/p/DgDhCpgj770/",
      socialLabel: "View Concert Post on Instagram"
    },
    {
      title: "Back to the 80’s — Vintage Film",
      category: "Cultural & Concept",
      location: "Outdoor Editorial · Retro Concept",
      image: "assets/images/work-retro-80s.jpg",
      desc: "1980s-inspired retro portrait combining classic denim jacket, aviator sunglasses, vintage car, and authentic analog patina.",
      credits: "Portraiture & Grading: Somu Jana (Facebook Portfolio)",
      socialUrl: "https://www.facebook.com/share/1FNxxApvnq/",
      socialLabel: "View on Facebook Portfolio"
    },
    {
      title: "Warmth & Laughter Together",
      category: "Weddings & Rituals",
      location: "Kolkata · Candid Couple Portrait",
      image: "assets/images/work-wedding-embrace.jpg",
      desc: "Close candid moment celebrating radiant smiles, traditional conch-shell bangles, and effortless wedding chemistry.",
      credits: "Captured by @impress__photography7216",
      socialUrl: "https://www.instagram.com/impress__photography7216/p/Db7T1mVklNq/",
      socialLabel: "View Wedding Series"
    },
    {
      title: "Sadhak — Heritage Devotion",
      category: "Cultural & Concept",
      location: "Kolkata · Maa Shyama Series",
      image: "assets/images/work-kali-heritage.jpg",
      desc: "Atmospheric night portrait in crimson drape, rudraksha beads, and red turban amid deep emerald foliage.",
      credits: "Captured by @impress__photography7216 · Kolkata",
      socialUrl: "https://www.instagram.com/impress__photography7216/p/Dfq2It5Elzq/",
      socialLabel: "View Series on Instagram"
    }
  ];

  // 6 Original Downloaded .mp4 Reel Streams + Instagram Audio Links
  const REEL_ITEMS = [
    {
      title: "Baby Annaprashan Story",
      category: "Reel · Baby & Annaprashan",
      subtitle: "@impress__photography7216 · Kolkata & Haldia",
      desc: "Heartwarming rice ceremony highlight reel preserving your little one's first blessings and joyful family celebration.",
      videoSrc: "assets/videos/reel-annaprashan.mp4",
      instagramUrl: "https://www.instagram.com/impress__photography7216/reel/Dgsbv22zKN7/"
    },
    {
      title: "Traditional Briddhi BTS",
      category: "Behind The Scenes · Nandigram",
      subtitle: "@somnath123486 · 11 Dec 2026 Shoot",
      desc: "On-location behind-the-scenes reel from a morning Bengali pre-wedding Briddhi ceremony in Nandigram.",
      videoSrc: "assets/videos/reel-briddhi-bts.mp4",
      instagramUrl: "https://www.instagram.com/somnath123486/reel/Dgy-BFQt727/"
    },
    {
      title: "Agomoni Heritage Film",
      category: "Featured Concept Film",
      subtitle: "@somnath123486 · Heritage Colonnades",
      desc: "Cinematic Agomoni slow-motion reel capturing white-and-red garad drape and conch shell echoes.",
      videoSrc: "assets/videos/reel-agomoni.mp4",
      instagramUrl: "https://www.instagram.com/_itz_sayantika____/reel/Dd3xKw3Sxon/"
    },
    {
      title: "Crimson Bridal Studio Look",
      category: "Bridal & Makeover Videography",
      subtitle: "@impress__photography7216 · Haldia",
      desc: "Studio bridal lookbook reel sculpted in warm spotlighting with @madhuris_makeover_haldia.",
      videoSrc: "assets/videos/reel-bridal-studio.mp4",
      instagramUrl: "https://www.instagram.com/impress__photography7216/reel/DcXr-THyIh9/"
    },
    {
      title: "South Indian Look Reel",
      category: "Bridal Tradition Lookbook",
      subtitle: "@impress__photography7216 · Outdoor Foliage",
      desc: "Elegance draped in emerald and crimson silk tradition, stabilized on handheld gimbal.",
      videoSrc: "assets/videos/reel-south-indian.mp4",
      instagramUrl: "https://www.instagram.com/somnath123486/reel/Dbmia0qC-lu/"
    },
    {
      title: "Prem Amr — Nikon Zr Cinema",
      category: "4K N-Log Color Grade",
      subtitle: "@somnath123486 · Nikon Zr N-Log",
      desc: "Shot in Nikon Zr N-Log and color-graded in Adobe Premiere Pro for rich filmic skin tones and movement.",
      videoSrc: "assets/videos/reel-nikon-zr.mp4",
      instagramUrl: "https://www.instagram.com/somnath123486/reel/DfBd5X3PSLX/"
    }
  ];

  /* ------------------------------------------------------------------------
     1. STICKY HEADER & ACTIVE NAVIGATION SPY
  ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function updateHeaderState() {
    if (window.scrollY > 48) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }

    let currentId = "";
    const offset = window.scrollY + 140;
    sections.forEach((sec) => {
      if (offset >= sec.offsetTop && offset < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("is-active", target === currentId);
    });
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     2. MOBILE DRAWER
  ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function setDrawerOpen(open) {
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("drawer-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", () => setDrawerOpen(true));
  drawerClose.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawer.addEventListener("click", (e) => {
    if (e.target === mobileDrawer) setDrawerOpen(false);
  });
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     3. HERO CAROUSEL (4 ORIGINAL FRAMES)
  ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".hero-dot");
  const heroCurrentEl = document.getElementById("heroCurrent");
  const heroPrevBtn = document.getElementById("heroPrev");
  const heroNextBtn = document.getElementById("heroNext");
  let currentSlide = 0;
  let heroTimer = null;

  function goToSlide(index) {
    const total = slides.length;
    currentSlide = (index + total) % total;

    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === currentSlide));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === currentSlide));
    heroCurrentEl.textContent = String(currentSlide + 1).padStart(2, "0");
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroTimer = window.setInterval(() => goToSlide(currentSlide + 1), 5200);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  heroPrevBtn.addEventListener("click", () => {
    goToSlide(currentSlide - 1);
    startHeroAutoplay();
  });

  heroNextBtn.addEventListener("click", () => {
    goToSlide(currentSlide + 1);
    startHeroAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.index));
      startHeroAutoplay();
    });
  });

  startHeroAutoplay();

  /* ------------------------------------------------------------------------
     4. PORTFOLIO CATEGORY FILTERING
  ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      workCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. PHOTO EDITORIAL LIGHTBOX MODAL
  ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lbBackdrop = document.getElementById("lbBackdrop");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  const lbImage = document.getElementById("lbImage");
  const lbCategory = document.getElementById("lbCategory");
  const lbTitle = document.getElementById("lbTitle");
  const lbLocation = document.getElementById("lbLocation");
  const lbDesc = document.getElementById("lbDesc");
  const lbCredits = document.getElementById("lbCredits");
  const lbSocialLink = document.getElementById("lbSocialLink");
  const lbWhatsappLink = document.getElementById("lbWhatsappLink");

  let activeLightboxIndex = 0;

  function renderLightbox(index) {
    const total = PORTFOLIO_ITEMS.length;
    activeLightboxIndex = (index + total) % total;
    const item = PORTFOLIO_ITEMS[activeLightboxIndex];

    lbImage.src = item.image;
    lbImage.alt = item.title;
    lbCategory.textContent = item.category;
    lbTitle.textContent = item.title;
    lbLocation.textContent = item.location;
    lbDesc.textContent = item.desc;
    lbCredits.textContent = item.credits;
    lbSocialLink.href = item.socialUrl;
    lbSocialLink.textContent = `${item.socialLabel} ↗`;

    const waText = encodeURIComponent(
      `Hello Somnath, I saw "${item.title}" (${item.category}) on Impress Photography and would like to inquire about a similar shoot.`
    );
    lbWhatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  workCards.forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.dataset.index));
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbBackdrop.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => renderLightbox(activeLightboxIndex - 1));
  lbNext.addEventListener("click", () => renderLightbox(activeLightboxIndex + 1));

  /* ------------------------------------------------------------------------
     6. REAL VIDEO REEL PLAYER MODAL & HOVER PREVIEW
  ------------------------------------------------------------------------ */
  const reelCards = document.querySelectorAll(".reel-card");
  const reelModal = document.getElementById("reelModal");
  const rmBackdrop = document.getElementById("rmBackdrop");
  const rmClose = document.getElementById("rmClose");
  const rmVideo = document.getElementById("rmVideo");
  const rmCategory = document.getElementById("rmCategory");
  const rmTitle = document.getElementById("rmTitle");
  const rmSubtitle = document.getElementById("rmSubtitle");
  const rmDesc = document.getElementById("rmDesc");
  const rmInstagramLink = document.getElementById("rmInstagramLink");
  const rmWhatsappLink = document.getElementById("rmWhatsappLink");

  reelCards.forEach((card) => {
    const inlineVid = card.querySelector("video");
    card.addEventListener("mouseenter", () => {
      if (inlineVid && inlineVid.paused) {
        inlineVid.play().catch(() => {});
      }
    });
    card.addEventListener("mouseleave", () => {
      if (inlineVid && !inlineVid.paused) {
        inlineVid.pause();
      }
    });
    card.addEventListener("click", () => {
      const reel = REEL_ITEMS[Number(card.dataset.reelIndex)];
      if (!reel) return;
      rmVideo.src = reel.videoSrc;
      rmCategory.textContent = reel.category;
      rmTitle.textContent = reel.title;
      rmSubtitle.textContent = reel.subtitle;
      rmDesc.textContent = reel.desc;
      rmInstagramLink.href = reel.instagramUrl;

      const waText = encodeURIComponent(
        `Hello Somnath, I watched "${reel.title}" on Impress Photography and want to inquire about booking a reel/video shoot.`
      );
      rmWhatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

      reelModal.classList.add("is-open");
      reelModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      rmVideo.play().catch(() => {});
      rmClose.focus();
    });
  });

  function closeReelModal() {
    rmVideo.pause();
    rmVideo.removeAttribute("src");
    rmVideo.load();
    reelModal.classList.remove("is-open");
    reelModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  rmClose.addEventListener("click", closeReelModal);
  rmBackdrop.addEventListener("click", closeReelModal);

  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("is-open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") renderLightbox(activeLightboxIndex - 1);
      if (e.key === "ArrowRight") renderLightbox(activeLightboxIndex + 1);
    } else if (reelModal.classList.contains("is-open") && e.key === "Escape") {
      closeReelModal();
    }
  });

  /* ------------------------------------------------------------------------
     7. SERVICE LINKS PRE-SELECT BOOKING CATEGORY
  ------------------------------------------------------------------------ */
  const eventTypeSelect = document.getElementById("eventType");
  document.querySelectorAll(".service-link[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetVal = link.dataset.service;
      for (const opt of eventTypeSelect.options) {
        if (opt.value === targetVal) {
          eventTypeSelect.value = targetVal;
          break;
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     8. FAQ ACCORDION
  ------------------------------------------------------------------------ */
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const wasOpen = item.classList.contains("is-open");

      document.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("is-open");
        el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. BOOKING INQUIRY FORM -> WHATSAPP DISPATCH
  ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formFeedback.className = "form-feedback";
    formFeedback.textContent = "";

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const eventType = document.getElementById("eventType").value.trim();
    const eventDate = document.getElementById("eventDate").value.trim() || "Flexible / TBD";
    const eventCity = document.getElementById("eventCity").value.trim() || "To be shared";
    const budget = document.getElementById("budgetTier").value.trim();
    const notes = document.getElementById("eventNotes").value.trim() || "None";

    if (!name || !phone || !eventType) {
      formFeedback.classList.add("is-error");
      formFeedback.textContent = "Please enter your name, contact number, and select a shoot category.";
      return;
    }

    const message = [
      "*New Booking Inquiry — Impress Photography*",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Category: ${eventType}`,
      `Event Date: ${eventDate}`,
      `Location: ${eventCity}`,
      `Budget: ${budget}`,
      `Notes: ${notes}`
    ].join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    formFeedback.classList.add("is-success");
    formFeedback.innerHTML =
      `Thank you, <strong>${escapeHtml(name)}</strong>! Your inquiry has been prepared for WhatsApp (+91 83918 53352). ` +
      `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Click here if WhatsApp did not open automatically</a>.`;
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
