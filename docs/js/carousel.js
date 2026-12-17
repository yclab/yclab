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

  /* Ensure all cards and timeline items are immediately visible (no opacity:0 trap) */
  document.querySelectorAll(
    '.research-focus-card, .platform-card, .interest-card, .timeline-item, .team-member, .join-callout, .join-card, .resource-section, .news-list li, .landmark-card'
  ).forEach((el) => {
    el.classList.remove('lab-reveal');
    el.classList.add('is-visible');
  });

  /* Structure Resources rows into clean title+badge header and description */
  document.querySelectorAll('.resources-grid .resource-section li').forEach((li) => {
    if (li.dataset.rowStructured) return;
    li.dataset.rowStructured = '1';
    const sep = li.querySelector('.sep');
    if (!sep) return;
    const head = document.createElement('div');
    head.className = 'resource-row-head';
    const desc = document.createElement('div');
    desc.className = 'resource-row-desc';
    let passedSep = false;
    Array.from(li.childNodes).forEach((node) => {
      if (node === sep) {
        passedSep = true;
        return;
      }
      if (!passedSep) head.appendChild(node);
      else desc.appendChild(node);
    });
    li.textContent = '';
    li.appendChild(head);
    if (desc.textContent.trim()) li.appendChild(desc);
  });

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

  /* Publications citation parser + year/lead/keyword filter toolbar */
  const pubH1 = document.getElementById('publications');
  if (pubH1 && !document.querySelector('.pub-filter-bar')) {
    const article = pubH1.closest('.md-typeset');
    const yearHeadings = article ? Array.from(article.querySelectorAll('h2')) : [];
    if (yearHeadings.length) {
      function detectTopics(text) {
        const topics = [];
        if (/\bm6a\b|n6-methyladenosine|etam-seq|sac-seq|mettl3|ythdf2/i.test(text)) topics.push('m6A');
        if (/pseudouridine|bid-seq|pus7|pum-seq/i.test(text)) topics.push('Ψ');
        if (/5-methylcytosine|5mc|5hmc|5-hydroxymethylation|bisulfite|m3c|n3-methylcytidine|m1a|m7g|2'-o-methylation|nm-mut-seq|dihydrouridine|craci|dmn-seq/i.test(text)) topics.push('RNA/DNA Marks');
        if (/lineage|phylogeny|barcoding|crispr\/cas9/i.test(text)) topics.push('Lineage');
        if (/rbp|rna-binding|accessibility|structure|chromatin-associated/i.test(text)) topics.push('RBP & Structure');
        if (/hieraptm|phosphosite|database|scrapdb|metabolomic/i.test(text)) topics.push('AI & Systems');
        return topics.slice(0, 3);
      }

      function classifyVenue(venue) {
        if (/^nature\b/i.test(venue)) return 'pub-venue-badge--nature';
        if (/molecular cell|cell reports|cell research|embo|nucleic acids/i.test(venue)) return 'pub-venue-badge--cell';
        if (/biorxiv/i.test(venue)) return 'pub-venue-badge--preprint';
        return '';
      }

      function enhancePubItem(li) {
        if (li.dataset.pubEnhanced) return;
        li.dataset.pubEnhanced = '1';
        const rawText = li.textContent || '';
        const strongText = Array.from(li.querySelectorAll('strong')).map((s) => s.textContent).join(' ');
        const isLead = strongText.includes('‡') || /^(\s*Ye,\s*C\.)/.test(rawText);
        li.dataset.lead = isLead ? '1' : '0';
        li.dataset.search = rawText.toLowerCase();

        const em = li.querySelector('em');
        const venue = em ? em.textContent.trim() : '';
        const html = li.innerHTML;
        const yearMatch = html.match(/\(([A-Za-z]*\s*\d{4})\)\.\s*([\s\S]*?)<em>/);
        if (!yearMatch) return;

        const pubDate = yearMatch[1].trim();
        const titleHtml = yearMatch[2].trim().replace(/\.$/, '');
        const authorsHtml = html.slice(0, yearMatch.index).trim().replace(/,\s*$/, '');
        const afterEm = html.slice(html.indexOf('</em>') + 5).trim().replace(/^\s*/, '');

        li.classList.add('pub-card');
        const metaRow = document.createElement('div');
        metaRow.className = 'pub-meta-row';

        if (venue) {
          const venueBadge = document.createElement('span');
          venueBadge.className = `pub-venue-badge ${classifyVenue(venue)}`.trim();
          venueBadge.textContent = venue;
          metaRow.appendChild(venueBadge);
        }

        const dateBadge = document.createElement('span');
        dateBadge.className = 'pub-date-badge';
        dateBadge.textContent = afterEm ? `${pubDate} · ${afterEm.replace(/\.$/, '')}` : pubDate;
        metaRow.appendChild(dateBadge);

        if (isLead) {
          const roleBadge = document.createElement('span');
          roleBadge.className = 'pub-role-badge';
          roleBadge.textContent = 'First / Co-first';
          metaRow.appendChild(roleBadge);
        }

        detectTopics(rawText).forEach((topic) => {
          const tag = document.createElement('span');
          tag.className = 'pub-topic-tag';
          tag.textContent = topic;
          metaRow.appendChild(tag);
        });

        const titleEl = document.createElement('div');
        titleEl.className = 'pub-title';
        titleEl.innerHTML = titleHtml;

        const authorsEl = document.createElement('div');
        authorsEl.className = 'pub-authors';
        authorsEl.innerHTML = authorsHtml;

        li.innerHTML = '';
        li.appendChild(metaRow);
        li.appendChild(titleEl);
        li.appendChild(authorsEl);
      }

      const groups = yearHeadings.map((h2) => {
        const ul = h2.nextElementSibling && h2.nextElementSibling.tagName === 'UL' ? h2.nextElementSibling : null;
        const items = ul ? Array.from(ul.querySelectorAll(':scope > li')) : [];
        items.forEach(enhancePubItem);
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
