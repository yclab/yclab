let activeCarouselCleanup = null;

function initLabPage() {
  if (activeCarouselCleanup) {
    activeCarouselCleanup();
    activeCarouselCleanup = null;
  }

  const carousel = document.querySelector('.hero-carousel');
  if (carousel && !carousel.dataset.labInit) {
    carousel.dataset.labInit = '1';
    const slidesContainer = carousel.querySelector('.carousel-slides');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevBtn = carousel.querySelector('.carousel-control.prev');
    const nextBtn = carousel.querySelector('.carousel-control.next');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    const overlayContent = carousel.querySelector('.hero-overlay-content');
    const heroKicker = carousel.querySelector('[data-hero-kicker]');
    const heroTitle = carousel.querySelector('[data-hero-title]');
    const heroDescription = carousel.querySelector('[data-hero-description]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (slidesContainer && slides.length > 1) {
      let currentIndex = 0;
      let autoSlideInterval = null;
      let textSwapTimeout = null;
      let isPaused = reduceMotion;

      function preloadSlideBackground(slide) {
        const img = slide.querySelector('img.carousel-slide__media');
        if (img) {
          const image = new Image();
          image.decoding = 'async';
          if (img.srcset) image.srcset = img.srcset;
          if (img.sizes) image.sizes = img.sizes;
          image.src = img.currentSrc || img.src;
          return;
        }
        const imageUrl = slide.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
        if (!imageUrl) return;
        const image = new Image();
        image.decoding = 'async';
        image.src = imageUrl;
      }

      const runPreload = () => slides.slice(1).forEach(preloadSlideBackground);
      if ('requestIdleCallback' in window) {
        requestIdleCallback(runPreload, { timeout: 2500 });
      } else {
        setTimeout(runPreload, 1200);
      }

      if (dotsContainer && !dotsContainer.hasChildNodes()) {
        slides.forEach((_, index) => {
          const dot = document.createElement('button');
          dot.className = 'dot';
          dot.type = 'button';
          dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
          dotsContainer.appendChild(dot);
        });
      }

      const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('.dot')) : [];
      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
        dot.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            goToSlide(index);
          }
        });
      });

      function applySlideText(activeSlide) {
        if (!activeSlide) return;
        if (heroKicker) heroKicker.textContent = activeSlide.dataset.kicker || '';
        if (heroTitle) heroTitle.textContent = activeSlide.dataset.title || '';
        if (heroDescription) heroDescription.textContent = activeSlide.dataset.description || '';
      }

      function updateCarousel(animateText = false) {
        const activeSlide = slides[currentIndex];
        slidesContainer.style.transform = `translateX(${-currentIndex * 100}%)`;
        slides.forEach((slide, index) => slide.classList.toggle('active', index === currentIndex));

        if (animateText && !reduceMotion && overlayContent) {
          if (textSwapTimeout) clearTimeout(textSwapTimeout);
          overlayContent.classList.add('is-switching');
          textSwapTimeout = setTimeout(() => {
            applySlideText(activeSlide);
            overlayContent.classList.remove('is-switching');
          }, 135);
        } else {
          applySlideText(activeSlide);
        }

        dots.forEach((dot, index) => {
          const isActive = index === currentIndex;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
      }

      function goToSlide(index) {
        const nextIndex = (index + slides.length) % slides.length;
        const changed = nextIndex !== currentIndex;
        currentIndex = nextIndex;
        updateCarousel(changed);
        resetAutoSlide();
      }

      function showNextSlide() {
        goToSlide(currentIndex + 1);
      }

      function showPrevSlide() {
        goToSlide(currentIndex - 1);
      }

      function stopAutoSlide() {
        if (autoSlideInterval) {
          clearInterval(autoSlideInterval);
          autoSlideInterval = null;
        }
      }

      function startAutoSlide() {
        if (isPaused || reduceMotion || autoSlideInterval) return;
        autoSlideInterval = setInterval(showNextSlide, 5500);
      }

      function resetAutoSlide() {
        stopAutoSlide();
        startAutoSlide();
      }

      function pause() {
        isPaused = true;
        stopAutoSlide();
      }

      function resume() {
        isPaused = false;
        startAutoSlide();
      }

      function onVisibilityChange() {
        if (document.hidden) pause();
        else resume();
      }

      prevBtn?.addEventListener('click', showPrevSlide);
      nextBtn?.addEventListener('click', showNextSlide);
      carousel.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') showPrevSlide();
        if (event.key === 'ArrowRight') showNextSlide();
      });

      let touchStartX = null;
      carousel.addEventListener('touchstart', (event) => {
        touchStartX = event.touches[0]?.clientX ?? null;
      }, { passive: true });
      carousel.addEventListener('touchend', (event) => {
        if (touchStartX === null) return;
        const deltaX = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
        if (Math.abs(deltaX) > 48) {
          if (deltaX < 0) showNextSlide();
          else showPrevSlide();
        }
        touchStartX = null;
      }, { passive: true });

      carousel.addEventListener('mouseenter', pause);
      carousel.addEventListener('mouseleave', resume);
      carousel.addEventListener('focusin', pause);
      carousel.addEventListener('focusout', resume);
      document.addEventListener('visibilitychange', onVisibilityChange);

      activeCarouselCleanup = () => {
        stopAutoSlide();
        if (textSwapTimeout) clearTimeout(textSwapTimeout);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };

      updateCarousel(false);
      startAutoSlide();
    } else {
      if (prevBtn) prevBtn.hidden = true;
      if (nextBtn) nextBtn.hidden = true;
      if (dotsContainer) dotsContainer.hidden = true;
    }
  }

  document.querySelectorAll('.progressive-img').forEach((img) => {
    if (img.complete) img.classList.add('loaded');
    else img.addEventListener('load', () => img.classList.add('loaded'));
  });

  /* Subtle staggered scroll-reveal for cards and timeline items */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const targets = document.querySelectorAll(
      '.research-focus-card, .platform-card, .interest-card, .timeline-item, .team-member, .join-callout, .join-card, .resource-section, .news-list li'
    );
    if (targets.length && 'IntersectionObserver' in window) {
      targets.forEach((el, idx) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('lab-reveal', 'is-visible');
          return;
        }
        el.classList.add('lab-reveal');
        el.style.transitionDelay = `${(idx % 4) * 55}ms`;
      });

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

      targets.forEach((el) => {
        if (!el.classList.contains('is-visible')) observer.observe(el);
      });
    }

    /* Staggered cascade entrance for Resources rows */
    document.querySelectorAll('.resources-grid .resource-section').forEach((sec, sIdx) => {
      sec.querySelectorAll('li').forEach((li, iIdx) => {
        if (li.dataset.rowAnimInit) return;
        li.dataset.rowAnimInit = '1';
        li.style.animationDelay = `${sIdx * 60 + iIdx * 32}ms`;
        li.classList.add('lab-row-anim');
      });
    });
  }

  /* Mouse-tracking molecular spotlight on cards */
  if (!window.matchMedia('(hover: none)').matches) {
    const cards = document.querySelectorAll(
      '.research-focus-card, .platform-card, .interest-card, .team-member, .join-card, .resource-section'
    );
    cards.forEach((card) => {
      if (card.dataset.spotlightInit) return;
      card.dataset.spotlightInit = '1';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* Publications year + lead-author + keyword filter toolbar */
  const pubH1 = document.getElementById('publications');
  if (pubH1 && !document.querySelector('.pub-filter-bar')) {
    const article = pubH1.closest('.md-typeset');
    const yearHeadings = article ? Array.from(article.querySelectorAll('h2')) : [];
    if (yearHeadings.length) {
      const groups = yearHeadings.map((h2) => {
        const ul = h2.nextElementSibling && h2.nextElementSibling.tagName === 'UL' ? h2.nextElementSibling : null;
        const items = ul ? Array.from(ul.querySelectorAll(':scope > li')) : [];
        items.forEach((li) => {
          const strongText = Array.from(li.querySelectorAll('strong')).map((s) => s.textContent).join(' ');
          const rawText = li.textContent || '';
          const isLead = strongText.includes('‡') || /^(\s*Ye,\s*C\.)/.test(rawText);
          li.dataset.lead = isLead ? '1' : '0';
          li.dataset.search = rawText.toLowerCase();
        });
        const label = h2.textContent.trim();
        const bucket = ['2026', '2025', '2024', '2023'].includes(label) ? label : 'Earlier';
        return { h2, ul, items, label, bucket, count: items.length };
      });

      const totalCount = groups.reduce((acc, g) => acc + g.count, 0);
      const leadCount = groups.reduce((acc, g) => acc + g.items.filter((li) => li.dataset.lead === '1').length, 0);

      let activeYear = 'All';
      let leadOnly = false;
      let query = '';

      const bar = document.createElement('div');
      bar.className = 'pub-filter-bar';
      bar.setAttribute('role', 'region');
      bar.setAttribute('aria-label', 'Filter publications');

      const pillsWrap = document.createElement('div');
      pillsWrap.className = 'pub-filter-pills';

      const emptyMsg = document.createElement('p');
      emptyMsg.className = 'pub-empty-msg pub-hidden';
      emptyMsg.textContent = 'No matching publications found.';

      function applyFilters() {
        let visibleTotal = 0;
        groups.forEach(({ h2, ul, items, bucket }) => {
          const yearMatch = activeYear === 'All' || bucket === activeYear;
          let groupVisible = 0;
          items.forEach((li) => {
            const leadMatch = !leadOnly || li.dataset.lead === '1';
            const qMatch = !query || li.dataset.search.includes(query);
            const showItem = yearMatch && leadMatch && qMatch;
            li.classList.toggle('pub-hidden', !showItem);
            if (showItem) groupVisible++;
          });
          const showGroup = yearMatch && groupVisible > 0;
          h2.classList.toggle('pub-hidden', !showGroup);
          if (ul) ul.classList.toggle('pub-hidden', !showGroup);
          visibleTotal += groupVisible;
        });
        emptyMsg.classList.toggle('pub-hidden', visibleTotal > 0);
      }

      ['All', '2026', '2025', '2024', '2023', 'Earlier'].forEach((f, idx) => {
        const cnt = f === 'All'
          ? totalCount
          : groups.filter((g) => g.bucket === f).reduce((acc, g) => acc + g.count, 0);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pub-filter-btn' + (idx === 0 ? ' active' : '');
        btn.textContent = `${f} (${cnt})`;
        btn.addEventListener('click', () => {
          activeYear = f;
          pillsWrap.querySelectorAll('.pub-filter-btn[data-year]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          applyFilters();
        });
        btn.dataset.year = f;
        pillsWrap.appendChild(btn);
      });

      const leadBtn = document.createElement('button');
      leadBtn.type = 'button';
      leadBtn.className = 'pub-filter-btn pub-filter-btn--lead';
      leadBtn.textContent = `First / Co-first (${leadCount})`;
      leadBtn.setAttribute('aria-pressed', 'false');
      leadBtn.addEventListener('click', () => {
        leadOnly = !leadOnly;
        leadBtn.classList.toggle('active', leadOnly);
        leadBtn.setAttribute('aria-pressed', leadOnly ? 'true' : 'false');
        applyFilters();
      });
      pillsWrap.appendChild(leadBtn);

      const searchInput = document.createElement('input');
      searchInput.type = 'search';
      searchInput.className = 'pub-search-input';
      searchInput.placeholder = 'Filter by method, RNA mark, or journal…';
      searchInput.setAttribute('aria-label', 'Filter publications by keyword');
      searchInput.addEventListener('input', () => {
        query = searchInput.value.trim().toLowerCase();
        applyFilters();
      });

      bar.appendChild(pillsWrap);
      bar.appendChild(searchInput);

      const quote = pubH1.nextElementSibling;
      if (quote && quote.tagName === 'BLOCKQUOTE') {
        quote.insertAdjacentElement('afterend', bar);
      } else {
        pubH1.insertAdjacentElement('afterend', bar);
      }
      bar.insertAdjacentElement('afterend', emptyMsg);
    }
  }
}

if (typeof document$ !== 'undefined') {
  document$.subscribe(initLabPage);
} else {
  document.addEventListener('DOMContentLoaded', initLabPage);
}
