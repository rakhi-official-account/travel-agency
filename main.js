document.addEventListener('DOMContentLoaded', () => {

  // Force page to always reload/load at the top position
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  /* ==========================================================
     CURTAIN PRELOADER (Wavebird-inspired split reveal)
     ========================================================== */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const reveal = () => {
      preloader.classList.add('is-revealing');
      setTimeout(() => preloader.classList.add('is-hidden'), 600);
    };
    window.addEventListener('load', () => setTimeout(reveal, 400));
    // Safety: force reveal after 1.5s even if load never fires
    setTimeout(() => { if (!preloader.classList.contains('is-revealing')) reveal(); }, 1500);
  }

  /* ==========================================================
     HEADER — scroll state + auto-hide on light sections
     ========================================================== */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ==========================================================
     MOBILE NAV
     ========================================================== */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => mainNav.classList.toggle('is-open'));
    mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('is-open')));
  }

  /* ==========================================================
     BOOKING WIDGET TABS
     ========================================================== */
  const tabs = document.querySelectorAll('.booker__tab');
  const panels = document.querySelectorAll('.booker__panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t => t.classList.toggle('is-active', t === tab));
      panels.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-panel') === target));
    });
  });
  document.querySelectorAll('.booker__swap').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.closest('.booker__panel');
      const fields = panel.querySelectorAll('.booker__field strong');
      if (fields.length >= 2) {
        const tmp = fields[0].innerHTML;
        fields[0].innerHTML = fields[1].innerHTML;
        fields[1].innerHTML = tmp;
      }
    });
  });

  /* ==========================================================
     HERO VIDEO — safe autoplay with fallback
     ========================================================== */
  const heroVideo = document.getElementById('heroVideo');
  if (heroVideo) {
    heroVideo.addEventListener('playing', () => heroVideo.classList.add('is-playing'));
    heroVideo.addEventListener('error', () => heroVideo.classList.add('is-broken'), true);
    heroVideo.addEventListener('stalled', () => heroVideo.classList.remove('is-playing'));
    const p = heroVideo.play();
    if (p && p.catch) p.catch(() => heroVideo.classList.add('is-broken'));
    setTimeout(() => {
      if (heroVideo.paused || heroVideo.readyState < 3) heroVideo.classList.add('is-broken');
    }, 3000);
  }
  const heroSound = document.getElementById('heroSound');
  if (heroSound && heroVideo) {
    heroSound.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      heroSound.classList.toggle('is-unmuted', !heroVideo.muted);
    });
  }

  /* ==========================================================
     GIANT HERO TITLE — letter-by-letter reveal (Wavebird-style)
     ========================================================== */
  const heroDisplayTitle = document.getElementById('heroDisplayTitle');
  if (heroDisplayTitle) {
    // Reveal after preloader opens (delay 2.4s total)
    setTimeout(() => {
      heroDisplayTitle.classList.add('is-revealed');
    }, 2400);
  }

  /* ==========================================================
     HERO PARALLAX — subtle image shift on scroll
     ========================================================== */
  const heroImg = document.getElementById('heroFallbackImg');
  if (heroImg) {
    let parallaxTicking = false;
    const updateParallax = () => {
      parallaxTicking = false;
      const scrollY = window.scrollY;
      const heroH = window.innerHeight;
      if (scrollY < heroH * 1.5) {
        const shift = scrollY * 0.15;
        heroImg.style.transform = `scale(1.08) translateY(${shift}px)`;
      }
    };
    document.addEventListener('scroll', () => {
      if (!parallaxTicking) { requestAnimationFrame(updateParallax); parallaxTicking = true; }
    }, { passive: true });
  }

  /* ==========================================================
     WATCH-THE-FILM MODAL
     ========================================================== */
  const watchFilm = document.getElementById('watchFilm');
  const videoModal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideo');
  const closeModal = document.getElementById('closeModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const openModal = () => {
    videoModal.classList.add('is-open');
    modalVideo.play().catch(() => {});
    document.body.style.overflow = 'hidden';
  };
  const closeModalFn = () => {
    videoModal.classList.remove('is-open');
    modalVideo.pause();
    document.body.style.overflow = '';
  };
  if (watchFilm && videoModal) {
    watchFilm.addEventListener('click', openModal);
    closeModal.addEventListener('click', closeModalFn);
    modalBackdrop.addEventListener('click', closeModalFn);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModalFn(); });
  }

  /* ==========================================================
     HERO SCROLL CUE
     ========================================================== */
  const scrollCue = document.getElementById('scrollCue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const next = document.querySelector('.marquee') || document.querySelector('.collection');
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ==========================================================
     COLLECTION INDEX — cross-fade
     ========================================================== */
  const collectionList = document.getElementById('collectionList');
  const collectionImg = document.getElementById('collectionImg');
  const collectionTag = document.getElementById('collectionTag');
  const collectionPrice = document.getElementById('collectionPrice');
  if (collectionList && collectionImg) {
    const items = collectionList.querySelectorAll('.collection__item');
    const activate = (item) => {
      items.forEach(i => i.classList.toggle('is-active', i === item));
      collectionImg.style.opacity = 0;
      setTimeout(() => {
        collectionImg.src = item.getAttribute('data-img');
        collectionTag.textContent = item.getAttribute('data-tag');
        collectionPrice.textContent = item.getAttribute('data-price');
        collectionImg.style.opacity = 1;
      }, 180);
    };
    items.forEach(item => {
      item.addEventListener('mouseenter', () => activate(item));
      item.addEventListener('click', () => activate(item));
    });
  }

  const canHover = window.matchMedia('(hover: hover)').matches;

  /* ==========================================================
     IMAGE FALLBACK — never show broken images
     ========================================================== */
  const slugify = (s) => (s || 'travel').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'travel';
  document.querySelectorAll('img').forEach((img) => {
    const handleFallback = () => {
      const w = img.naturalWidth || img.width || 900;
      const h = img.naturalHeight || img.height || 600;
      const seed = slugify(img.getAttribute('alt'));
      img.src = `https://picsum.photos/seed/${encodeURIComponent(seed)}/${Math.max(400, Math.round(w))}/${Math.max(300, Math.round(h))}`;
    };

    if (img.complete && img.naturalWidth === 0) {
      handleFallback();
    } else {
      img.addEventListener('error', function onErr() {
        img.removeEventListener('error', onErr);
        handleFallback();
      }, { once: true });
    }
  });

  /* ==========================================================
     VIDEO SHOWCASE — click to play/pause + autoplay on scroll
     ========================================================== */
  document.querySelectorAll('.video-card').forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;
    video.addEventListener('error', () => { card.style.display = 'none'; });
    card.addEventListener('click', (e) => {
      // Prevent double triggers if clicking child elements
      e.stopPropagation();
      if (video.paused) {
        video.play().then(() => card.classList.add('is-playing')).catch(() => {});
      } else {
        video.pause();
        card.classList.remove('is-playing');
      }
    });
  });

  const autoPlayObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      const card = video.closest('.video-card');
      if (entry.isIntersecting) {
        video.play().then(() => {
          if (card) card.classList.add('is-playing');
        }).catch(() => {});
      } else {
        video.pause();
        if (card) card.classList.remove('is-playing');
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.video-card video, .snap-panel video').forEach(video => {
    autoPlayObserver.observe(video);
  });

  /* ==========================================================
     DESTINATION SHOWCASE — tab switching (Wavebird airplane-style)
     ========================================================== */
  const showcaseTabs = document.getElementById('showcaseTabs');
  if (showcaseTabs) {
    const stabs = showcaseTabs.querySelectorAll('.showcase__tab');
    const sPanels = document.querySelectorAll('[data-showcase-panel]');
    stabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-showcase');
        stabs.forEach(t => t.classList.toggle('is-active', t === tab));
        sPanels.forEach(p => {
          const isTarget = p.getAttribute('data-showcase-panel') === target;
          if (isTarget) {
            p.style.display = 'grid';
            // Animate in
            p.style.opacity = '0';
            p.style.transform = 'translateY(20px)';
            requestAnimationFrame(() => {
              p.style.transition = 'opacity .5s ease, transform .5s ease';
              p.style.opacity = '1';
              p.style.transform = 'translateY(0)';
            });
          } else {
            p.style.display = 'none';
          }
        });
      });
    });
  }

  /* ==========================================================
     DESTINATIONS FILTER BAR
     ========================================================== */
  const filterBar = document.querySelector('.filter-bar');
  if (filterBar) {
    const buttons = filterBar.querySelectorAll('button');
    const cards = document.querySelectorAll('.dest-card[data-cat]');
    const grid = document.querySelector('.dest-grid');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.toggle('is-active', b === btn));
        const cat = btn.getAttribute('data-filter');
        if (grid) {
          grid.classList.toggle('is-filtered', cat !== 'all');
        }
        cards.forEach(card => {
          const cats = (card.getAttribute('data-cat') || '').split(' ');
          const show = cat === 'all' || cats.includes(cat);
          card.style.transition = 'opacity .35s ease, transform .35s ease';
          if (show) {
            card.hidden = false;
            requestAnimationFrame(() => { card.style.opacity = 1; card.style.transform = 'scale(1)'; });
          } else {
            card.style.opacity = 0;
            card.style.transform = 'scale(.96)';
            setTimeout(() => { card.hidden = true; }, 350);
          }
        });
      });
    });
  }

  /* ==========================================================
     REVEAL ON SCROLL (staggered)
     ========================================================== */
  const revealTargets = document.querySelectorAll(
    '.deal-card, .route-card, .dest-card, .package-card, .visa__grid .flip-card, .rental-card, .why__item, .testi-card, .blog-card, .card, .result-row, .showcase__stage, .footer-contact-link'
  );
  revealTargets.forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    el.setAttribute('data-reveal-delay', String((i % 4) + 1));
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(el => io.observe(el));

  /* Section header text reveal */
  const revealHeaders = document.querySelectorAll('.section__head, .collection__head, .showcase__header, .footer-contact-strip__inner');
  const headerIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        headerIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  revealHeaders.forEach(el => {
    el.classList.add('reveal-text');
    // Wrap inner content for animation
    const inner = document.createElement('div');
    inner.className = 'reveal-text__inner';
    while (el.firstChild) inner.appendChild(el.firstChild);
    el.appendChild(inner);
    headerIo.observe(el);
  });

  /* ==========================================================
     STAR RATINGS — fill on scroll
     ========================================================== */
  const starsIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-filled');
        starsIo.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.stars').forEach(el => starsIo.observe(el));

  /* ==========================================================
     NEWSLETTER FORMS
     ========================================================== */
  document.querySelectorAll('.cta__form, .footer-news').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn = form.querySelector('button');
      const msg = form.querySelector('.footer-news__msg');
      if (!input.value) return;
      if (msg) {
        msg.textContent = 'Subscribed — thank you.';
        msg.classList.add('is-visible');
        setTimeout(() => msg.classList.remove('is-visible'), 3000);
      } else {
        const original = btn.textContent;
        btn.textContent = 'Subscribed ✓';
        setTimeout(() => { btn.textContent = original; }, 2200);
      }
      input.value = '';
    });
  });

  /* ==========================================================
     VISA FLIP CARDS — tap to flip on touch
     ========================================================== */
  document.querySelectorAll('.flip-card').forEach(card => {
    card.addEventListener('click', () => {
      if (!canHover) card.classList.toggle('is-flipped');
    });
  });

  /* ==========================================================
     CAR / BUS TOGGLE SWITCH
     ========================================================== */
  const toggleSwitch = document.querySelector('.toggle-switch');
  if (toggleSwitch) {
    const buttons = toggleSwitch.querySelectorAll('button');
    const panelsT = document.querySelectorAll('.toggle-panel');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.toggle('is-active', b === btn));
        const target = btn.getAttribute('data-target');
        panelsT.forEach(p => p.classList.toggle('is-active', p.id === target));
      });
    });
  }

  /* ==========================================================
     FLIGHTS PAGE — Filtering, class pricing and count-up animation
     ========================================================== */
  const resultsLayout = document.querySelector('.results-layout');
  if (resultsLayout) {
    const nonstopCheckbox = document.getElementById('filter-nonstop');
    const morningCheckbox = document.getElementById('filter-morning');
    const eveningCheckbox = document.getElementById('filter-evening');
    const airlineCheckboxes = {
      'Indigo': document.getElementById('filter-indigo'),
      'Vistara': document.getElementById('filter-vistara'),
      'Air India': document.getElementById('filter-airindia'),
      'SpiceJet': document.getElementById('filter-spicejet')
    };
    const classRadios = document.querySelectorAll('input[name="class"]');
    const resultRows = document.querySelectorAll('.result-row');

    // Parse flight cards data
    const flights = Array.from(resultRows).map(row => {
      const meta = row.querySelector('.result-row__meta').textContent;
      const priceEl = row.querySelector('.result-row__price');
      const basePrice = parseInt(priceEl.getAttribute('data-target'), 10);

      // Meta format: "Airline · HH:MM – HH:MM · Stops"
      const parts = meta.split('·').map(s => s.trim());
      const airline = parts[0];
      const timeStr = parts[1].split('–')[0].trim();
      const depHour = parseInt(timeStr.split(':')[0], 10);
      const isNonStop = parts[2] && parts[2].toLowerCase().includes('non-stop');

      // Initialize price display to ₹0 to start count-up later
      priceEl.textContent = '₹0';

      return { row, priceEl, basePrice, airline, depHour, isNonStop, currentPrice: 0 };
    });

    const filterAndPriceFlights = (instant = false) => {
      let multiplier = 1.0;
      const selectedClass = document.querySelector('input[name="class"]:checked');
      if (selectedClass) {
        if (selectedClass.value === 'premium') multiplier = 1.5;
        if (selectedClass.value === 'business') multiplier = 2.5;
      }

      const checkedAirlines = Object.keys(airlineCheckboxes).filter(name => airlineCheckboxes[name] && airlineCheckboxes[name].checked);
      const filterByAirline = checkedAirlines.length > 0;

      flights.forEach(f => {
        let show = true;

        if (nonstopCheckbox && nonstopCheckbox.checked && !f.isNonStop) {
          show = false;
        }

        const isMorning = f.depHour >= 6 && f.depHour < 12;
        const isEvening = f.depHour >= 18 && f.depHour < 24;

        if (morningCheckbox && morningCheckbox.checked && eveningCheckbox && eveningCheckbox.checked) {
          if (!isMorning && !isEvening) show = false;
        } else if (morningCheckbox && morningCheckbox.checked && !isMorning) {
          show = false;
        } else if (eveningCheckbox && eveningCheckbox.checked && !isEvening) {
          show = false;
        }

        if (filterByAirline && !checkedAirlines.includes(f.airline)) {
          show = false;
        }

        if (show) {
          f.row.style.display = '';
          const targetPrice = Math.round(f.basePrice * multiplier);
          
          if (instant) {
            f.currentPrice = targetPrice;
            f.priceEl.textContent = '₹' + targetPrice.toLocaleString('en-IN');
          } else {
            // Count up animation to target price
            const startPrice = f.currentPrice;
            const diff = targetPrice - startPrice;
            if (diff === 0) return;
            
            const steps = 30;
            const step = Math.round(diff / steps) || (diff > 0 ? 1 : -1);
            let val = startPrice;
            
            const tick = () => {
              val += step;
              if ((diff > 0 && val >= targetPrice) || (diff < 0 && val <= targetPrice)) {
                val = targetPrice;
                f.currentPrice = val;
                f.priceEl.textContent = '₹' + val.toLocaleString('en-IN');
              } else {
                f.priceEl.textContent = '₹' + Math.round(val).toLocaleString('en-IN');
                requestAnimationFrame(tick);
              }
            };
            tick();
          }
        } else {
          f.row.style.display = 'none';
        }
      });
    };

    // Use IntersectionObserver to trigger the initial count-up when search results section is in view
    let triggeredInitial = false;
    const flightsIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !triggeredInitial) {
          triggeredInitial = true;
          filterAndPriceFlights(false);
          flightsIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    flightsIo.observe(resultsLayout);

    // Event listeners
    if (nonstopCheckbox) nonstopCheckbox.addEventListener('change', () => filterAndPriceFlights(false));
    if (morningCheckbox) morningCheckbox.addEventListener('change', () => filterAndPriceFlights(false));
    if (eveningCheckbox) eveningCheckbox.addEventListener('change', () => filterAndPriceFlights(false));
    Object.values(airlineCheckboxes).forEach(cb => {
      if (cb) cb.addEventListener('change', () => filterAndPriceFlights(false));
    });
    classRadios.forEach(radio => {
      radio.addEventListener('change', () => filterAndPriceFlights(false));
    });

    // Run once to apply initial visibility states
    filterAndPriceFlights(true);
  }

  /* ==========================================================
     FARE CALENDAR — cheapest day
     ========================================================== */
  const fareCal = document.querySelector('.fare-cal');
  if (fareCal) {
    const days = [...fareCal.querySelectorAll('.fare-cal__day')];
    let min = Infinity, minEl = null;
    days.forEach(d => {
      const p = parseInt(d.getAttribute('data-price'), 10);
      if (p < min) { min = p; minEl = d; }
    });
    if (minEl) minEl.classList.add('is-cheapest');
  }

  /* ==========================================================
     DESTINATION DETAIL — gallery pin + itinerary highlight
     ========================================================== */
  const galleryImgs = document.querySelectorAll('.gallery-pin__img');
  if (galleryImgs.length) {
    const galleryIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          galleryImgs.forEach(img => img.classList.remove('is-active'));
          entry.target.classList.add('is-active');
        }
      });
    }, { threshold: 0.6 });
    galleryImgs.forEach(img => galleryIo.observe(img));
  }

  const itineraryDays = document.querySelectorAll('.itinerary__day');
  if (itineraryDays.length) {
    const itIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-active');
        else entry.target.classList.remove('is-active');
      });
    }, { threshold: 0.5 });
    itineraryDays.forEach(d => itIo.observe(d));
  }

  /* ==========================================================
     FLOATING SCROLL COMPASS (replaces airplane)
     A subtle, travel-themed compass that drifts across the page
     ========================================================== */
  (function initScrollCompass() {
    // Only show compass on homepage (where hero #top exists)
    if (!document.getElementById('top')) return;

    const wrap = document.createElement('div');
    wrap.className = 'scroll-compass';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = `
      <div class="scroll-compass__icon" id="scrollCompassIcon">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="50" cy="50" r="38" stroke="currentColor" stroke-width="0.5" stroke-dasharray="4 4"/>
          <path d="M50 8 L53 42 L50 47 L47 42 Z" fill="currentColor" opacity="0.6"/>
          <path d="M50 92 L53 58 L50 53 L47 58 Z" fill="currentColor" opacity="0.3"/>
          <path d="M8 50 L42 47 L47 50 L42 53 Z" fill="currentColor" opacity="0.3"/>
          <path d="M92 50 L58 47 L53 50 L58 53 Z" fill="currentColor" opacity="0.3"/>
          <text x="50" y="7" text-anchor="middle" fill="currentColor" font-size="6" font-family="sans-serif" font-weight="600">N</text>
          <text x="50" y="99" text-anchor="middle" fill="currentColor" font-size="5" font-family="sans-serif" opacity=".4">S</text>
          <text x="97" y="52" text-anchor="middle" fill="currentColor" font-size="5" font-family="sans-serif" opacity=".4">E</text>
          <text x="3" y="52" text-anchor="middle" fill="currentColor" font-size="5" font-family="sans-serif" opacity=".4">W</text>
          <circle cx="50" cy="50" r="3" fill="currentColor" opacity="0.5"/>
        </svg>
      </div>`;
    document.body.appendChild(wrap);
    const icon = wrap.querySelector('#scrollCompassIcon');

    const waypoints = [
      { x: 85, y: 15, scale: 1.0, rotation: 0 },
      { x: 12, y: 42, scale: 0.75, rotation: 45 },
      { x: 78, y: 65, scale: 0.9, rotation: -30 },
      { x: 18, y: 82, scale: 0.7, rotation: 60 },
      { x: 82, y: 35, scale: 0.85, rotation: -15 },
    ];

    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;

      const segments = waypoints.length - 1;
      const scaled = progress * segments;
      const i = Math.min(segments - 1, Math.floor(scaled));
      const t = scaled - i;
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      const a = waypoints[i];
      const b = waypoints[i + 1];
      const x = a.x + (b.x - a.x) * eased;
      const y = a.y + (b.y - a.y) * eased;
      const scale = a.scale + (b.scale - a.scale) * eased;
      const rotation = a.rotation + (b.rotation - a.rotation) * eased;

      icon.style.left = x + '%';
      icon.style.top = y + '%';
      icon.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${rotation.toFixed(1)}deg)`;

      const fadeIn = Math.min(1, progress / 0.03);
      const fadeOut = progress > 0.94 ? Math.max(0, (1 - progress) / 0.06) : 1;
      wrap.style.opacity = String(Math.min(fadeIn, fadeOut) * 0.7);
    };

    document.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  })();

  /* ==========================================================
     READING PROGRESS BAR (blog post)
     ========================================================== */
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    const onScrollProgress = () => {
      const pct = Math.max(0, Math.min(100, (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100));
      progressBar.style.width = pct + '%';
    };
    document.addEventListener('scroll', onScrollProgress, { passive: true });
    onScrollProgress();
  }

  /* ==========================================================
     CONTACT PAGE — mouse parallax on office image
     ========================================================== */
  const officeImg = document.querySelector('.office-visual img');
  if (officeImg && canHover) {
    const officeVisual = document.querySelector('.office-visual');
    officeVisual.addEventListener('mousemove', (e) => {
      const rect = officeVisual.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      officeImg.style.transform = `translate(${-x}px, ${-y}px) scale(1.05)`;
    });
    officeVisual.addEventListener('mouseleave', () => {
      officeImg.style.transform = 'translate(0,0) scale(1)';
    });
  }

  /* ==========================================================
     CONTACT FORM — floating labels
     ========================================================== */
  document.querySelectorAll('.field-float input, .field-float textarea').forEach(el => {
    if (!el.placeholder) el.placeholder = ' ';
  });

});
