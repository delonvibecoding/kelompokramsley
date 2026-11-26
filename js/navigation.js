/* ==========================================================================
   RAMSLEY Portfolio — Dynamic Slidable Liquid Glass Wave Bottom Dock
   Cekungan gelombang + orb bulat melayang mengikuti tab aktif (klik & geser)
   ========================================================================== */

(function () {
  if (document.querySelector('.wave-dock')) return;

  const pathname = window.location.pathname.replace(/\\/g, '/').toLowerCase();
  const inProjectDetail = pathname.indexOf('/project-detail/') !== -1;
  const prefix = inProjectDetail ? '../' : '';

  const NAV_ITEMS = [
    {
      key: 'home',
      label: 'Home',
      href: 'index.html',
      icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M3 10.5L12 3l9 7.5"></path>' +
        '<path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"></path>' +
        '<line x1="9.5" y1="16" x2="14.5" y2="16"></line>' +
        '</svg>',
      orbIcon:
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M11.36 2.66a1 1 0 0 1 1.28 0l8.5 7.08A1 1 0 0 1 21.5 10.5V19.5A2.5 2.5 0 0 1 19 22H5a2.5 2.5 0 0 1-2.5-2.5V10.5a1 1 0 0 1 .36-.76l8.5-7.08ZM9.5 15.25a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5h-5Z"></path>' +
        '</svg>'
    },
    {
      key: 'about',
      label: 'About',
      href: 'about.html',
      icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="9"></circle>' +
        '<line x1="12" y1="16" x2="12" y2="12"></line>' +
        '<line x1="12" y1="8" x2="12.01" y2="8"></line>' +
        '</svg>',
      orbIcon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="9"></circle>' +
        '<line x1="12" y1="16" x2="12" y2="12"></line>' +
        '<line x1="12" y1="8" x2="12.01" y2="8"></line>' +
        '</svg>'
    },
    {
      key: 'projects',
      label: 'Projects',
      href: 'projects.html',
      icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>' +
        '<polyline points="2 17 12 22 22 17"></polyline>' +
        '<polyline points="2 12 12 17 22 12"></polyline>' +
        '</svg>',
      orbIcon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>' +
        '<polyline points="2 17 12 22 22 17"></polyline>' +
        '<polyline points="2 12 12 17 22 12"></polyline>' +
        '</svg>'
    },
    {
      key: 'team',
      label: 'Team',
      href: 'team.html',
      icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>' +
        '<circle cx="9" cy="7" r="4"></circle>' +
        '<path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>' +
        '<path d="M16 3.13a4 4 0 0 1 0 7.75"></path>' +
        '</svg>',
      orbIcon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>' +
        '<circle cx="9" cy="7" r="4"></circle>' +
        '<path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>' +
        '<path d="M16 3.13a4 4 0 0 1 0 7.75"></path>' +
        '</svg>'
    },
    {
      key: 'contact',
      label: 'Contact',
      href: 'contact.html',
      icon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>' +
        '<polyline points="22,6 12,13 2,6"></polyline>' +
        '</svg>',
      orbIcon:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>' +
        '<polyline points="22,6 12,13 2,6"></polyline>' +
        '</svg>'
    }
  ];

  function getActiveIndex() {
    if (inProjectDetail || pathname.endsWith('/projects.html')) return 2;
    if (pathname.endsWith('/about.html')) return 1;
    if (pathname.endsWith('/team.html')) return 3;
    if (pathname.endsWith('/contact.html')) return 4;
    return 0;
  }

  // Coordinate space for SVG wave morphing (440 x 84, matching 24px horizontal padding + 5 equal columns)
  const W = 440;
  const H = 84;
  const PAD_X = 24;
  const COL_W = (W - PAD_X * 2) / NAV_ITEMS.length; // 78.4
  const SLOT_CX = NAV_ITEMS.map(function (_, i) {
    return PAD_X + COL_W * (i + 0.5);
  });
  const MIN_CX = SLOT_CX[0];
  const MAX_CX = SLOT_CX[SLOT_CX.length - 1];

  // Builds the sculpted wave notch SVG path at any horizontal center `cx`
  function buildWavePaths(cx) {
    const c = Math.max(MIN_CX, Math.min(MAX_CX, cx));
    const topY = 18;
    const cradleY = 55;
    const cornerR = 20;
    const halfSpan = 48;

    const leftStart = Math.max(cornerR, c - halfSpan);
    const rightEnd = Math.min(W - cornerR, c + halfSpan);

    // Control points for smooth circular U-cradle
    const lCtrl1X = Math.max(leftStart + 4, c - 28);
    const lCtrl2X = Math.max(leftStart + 8, c - 35);
    const rCtrl1X = Math.min(rightEnd - 8, c + 35);
    const rCtrl2X = Math.min(rightEnd - 4, c + 28);

    // 1) Absolute path for specular rim stroke (440 x 84, inset 0.75px)
    const rimD =
      'M 20 83.25 ' +
      'Q 0.75 83.25 0.75 64 ' +
      'L 0.75 38 ' +
      'Q 0.75 ' + (topY + 0.75) + ' 20 ' + (topY + 0.75) + ' ' +
      'L ' + leftStart.toFixed(2) + ' ' + (topY + 0.75) + ' ' +
      'C ' + lCtrl1X.toFixed(2) + ' ' + (topY + 0.75) + ', ' + lCtrl2X.toFixed(2) + ' ' + cradleY + ', ' + c.toFixed(2) + ' ' + cradleY + ' ' +
      'C ' + rCtrl1X.toFixed(2) + ' ' + cradleY + ', ' + rCtrl2X.toFixed(2) + ' ' + (topY + 0.75) + ', ' + rightEnd.toFixed(2) + ' ' + (topY + 0.75) + ' ' +
      'L ' + (W - 20) + ' ' + (topY + 0.75) + ' ' +
      'Q ' + (W - 0.75) + ' ' + (topY + 0.75) + ' ' + (W - 0.75) + ' 38 ' +
      'L ' + (W - 0.75) + ' 64 ' +
      'Q ' + (W - 0.75) + ' 83.25 ' + (W - 20) + ' 83.25 Z';

    // 2) Normalized (0..1) path for objectBoundingBox clipPath
    const nx = function (v) { return (v / W).toFixed(5); };
    const ny = function (v) { return (v / H).toFixed(5); };

    const clipD =
      'M ' + nx(20) + ' 1 ' +
      'Q 0 1 0 ' + ny(64) + ' ' +
      'L 0 ' + ny(38) + ' ' +
      'Q 0 ' + ny(topY) + ' ' + nx(20) + ' ' + ny(topY) + ' ' +
      'L ' + nx(leftStart) + ' ' + ny(topY) + ' ' +
      'C ' + nx(lCtrl1X) + ' ' + ny(topY) + ' ' + nx(lCtrl2X) + ' ' + ny(cradleY) + ' ' + nx(c) + ' ' + ny(cradleY) + ' ' +
      'C ' + nx(rCtrl1X) + ' ' + ny(cradleY) + ' ' + nx(rCtrl2X) + ' ' + ny(topY) + ' ' + nx(rightEnd) + ' ' + ny(topY) + ' ' +
      'L ' + nx(W - 20) + ' ' + ny(topY) + ' ' +
      'Q 1 ' + ny(topY) + ' 1 ' + ny(38) + ' ' +
      'L 1 ' + ny(64) + ' ' +
      'Q 1 1 ' + nx(W - 20) + ' 1 Z';

    return { rimD: rimD, clipD: clipD };
  }

  const activeIndex = getActiveIndex();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build dock DOM
  const dock = document.createElement('nav');
  dock.className = 'wave-dock';
  dock.setAttribute('aria-label', 'Navigasi utama');

  const linksHtml = NAV_ITEMS.map(function (item, idx) {
    const isActive = idx === activeIndex;
    return (
      '<a href="' + prefix + item.href + '" class="wave-dock-link' + (isActive ? ' is-active' : '') + '"' +
      ' data-dock-index="' + idx + '"' +
      (isActive ? ' aria-current="page"' : '') + '>' +
        '<span class="wave-dock-link-icon">' + item.icon + '</span>' +
        '<span class="wave-dock-link-label">' + item.label + '</span>' +
      '</a>'
    );
  }).join('');

  dock.innerHTML =
    '<svg class="wave-dock-clip-defs" aria-hidden="true" focusable="false">' +
      '<defs>' +
        '<clipPath id="ramsley-wave-clip" clipPathUnits="objectBoundingBox">' +
          '<path id="ramsley-wave-clip-path"></path>' +
        '</clipPath>' +
      '</defs>' +
    '</svg>' +
    '<div class="wave-dock-glass" aria-hidden="true"></div>' +
    '<svg class="wave-dock-rim" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs>' +
        '<linearGradient id="waveRimStroke" x1="0%" y1="0%" x2="0%" y2="100%">' +
          '<stop offset="0%" stop-color="#F5DFC0" stop-opacity="0.44"/>' +
          '<stop offset="55%" stop-color="#D9A45B" stop-opacity="0.22"/>' +
          '<stop offset="100%" stop-color="#F6EFE6" stop-opacity="0.07"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<path id="ramsley-wave-rim-path" fill="none" stroke="url(#waveRimStroke)" stroke-width="1.35"></path>' +
    '</svg>' +
    '<div class="wave-dock-orb" aria-hidden="true">' + NAV_ITEMS[activeIndex].orbIcon + '</div>' +
    '<div class="wave-dock-items">' + linksHtml + '</div>' +
    '<span class="wave-dock-indicator" aria-hidden="true"></span>';

  document.body.appendChild(dock);

  const clipPathEl = document.getElementById('ramsley-wave-clip-path');
  const rimPathEl = document.getElementById('ramsley-wave-rim-path');
  const orbEl = dock.querySelector('.wave-dock-orb');
  const linkEls = Array.prototype.slice.call(dock.querySelectorAll('.wave-dock-link'));

  let currentCx = SLOT_CX[activeIndex];
  let visualIndex = activeIndex;
  let animFrameId = null;

  function setVisualSlot(idx) {
    if (idx === visualIndex) return;
    visualIndex = idx;
    orbEl.innerHTML = NAV_ITEMS[idx].orbIcon;
    linkEls.forEach(function (el, i) {
      el.classList.toggle('is-active', i === idx);
    });
  }

  function renderWaveAt(cx) {
    currentCx = Math.max(MIN_CX, Math.min(MAX_CX, cx));
    const paths = buildWavePaths(currentCx);
    clipPathEl.setAttribute('d', paths.clipD);
    rimPathEl.setAttribute('d', paths.rimD);
    orbEl.style.left = ((currentCx / W) * 100).toFixed(4) + '%';

    // Determine nearest slot to keep active orb icon & label synchronized while sliding
    let nearest = 0;
    let bestDist = Infinity;
    for (let i = 0; i < SLOT_CX.length; i++) {
      const dist = Math.abs(currentCx - SLOT_CX[i]);
      if (dist < bestDist) {
        bestDist = dist;
        nearest = i;
      }
    }
    setVisualSlot(nearest);
  }

  function animateWaveTo(targetCx, durationMs, onComplete) {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    if (prefersReducedMotion || durationMs <= 0) {
      renderWaveAt(targetCx);
      if (onComplete) onComplete();
      return;
    }

    const startCx = currentCx;
    const delta = targetCx - startCx;
    if (Math.abs(delta) < 0.5) {
      renderWaveAt(targetCx);
      if (onComplete) onComplete();
      return;
    }

    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      // Smooth fluid ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      renderWaveAt(startCx + delta * eased);

      if (t < 1) {
        animFrameId = requestAnimationFrame(step);
      } else {
        animFrameId = null;
        renderWaveAt(targetCx);
        if (onComplete) onComplete();
      }
    }

    animFrameId = requestAnimationFrame(step);
  }

  // Initial render — glide smoothly from previous page's tab if available
  let prevIdx = activeIndex;
  try {
    const stored = sessionStorage.getItem('ramsley_dock_prev');
    if (stored !== null) {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed) && parsed >= 0 && parsed < NAV_ITEMS.length) {
        prevIdx = parsed;
      }
    }
    sessionStorage.setItem('ramsley_dock_prev', String(activeIndex));
  } catch (e) {
    // Ignore storage errors in restricted environments
  }

  if (prevIdx !== activeIndex && !prefersReducedMotion) {
    renderWaveAt(SLOT_CX[prevIdx]);
    requestAnimationFrame(function () {
      animateWaveTo(SLOT_CX[activeIndex], 340);
    });
  } else {
    renderWaveAt(SLOT_CX[activeIndex]);
  }

  // Navigate cleanly with smooth wave slide when clicking a tab
  function navigateToSlot(targetIdx) {
    const targetItem = NAV_ITEMS[targetIdx];
    const targetUrl = prefix + targetItem.href;

    try {
      sessionStorage.setItem('ramsley_dock_prev', String(targetIdx));
    } catch (e) {
      // Ignore
    }

    if (targetIdx === activeIndex && !inProjectDetail) {
      animateWaveTo(SLOT_CX[targetIdx], 240);
      return;
    }

    animateWaveTo(SLOT_CX[targetIdx], 280, function () {
      window.location.href = targetUrl;
    });
  }

  // Interactive Pointer Drag / Slide across the dock ("bisa di geser")
  let isPointerDown = false;
  let hasDragged = false;
  let dragStartX = 0;
  let suppressClickUntil = 0;

  function clientXToSvgCx(clientX) {
    const rect = dock.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    return Math.max(MIN_CX, Math.min(MAX_CX, ratio * W));
  }

  dock.addEventListener('pointerdown', function (event) {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    isPointerDown = true;
    hasDragged = false;
    dragStartX = event.clientX;
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }
  });

  window.addEventListener('pointermove', function (event) {
    if (!isPointerDown) return;
    const dx = Math.abs(event.clientX - dragStartX);
    if (!hasDragged && dx > 7) {
      hasDragged = true;
      dock.classList.add('is-dragging');
    }
    if (hasDragged) {
      renderWaveAt(clientXToSvgCx(event.clientX));
    }
  });

  function finishDrag() {
    if (!isPointerDown) return;
    isPointerDown = false;
    dock.classList.remove('is-dragging');

    if (hasDragged) {
      hasDragged = false;
      suppressClickUntil = Date.now() + 250;
      const targetIdx = visualIndex;
      navigateToSlot(targetIdx);
    }
  }

  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);

  // Smooth slide on normal click
  linkEls.forEach(function (linkEl, idx) {
    linkEl.addEventListener('click', function (event) {
      if (Date.now() < suppressClickUntil) {
        event.preventDefault();
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      event.preventDefault();
      navigateToSlot(idx);
    });
  });
})();

/* ==========================================================================
   Global Command Palette (Ctrl + K) — Active Across All 7 Pages
   ========================================================================== */
(function () {
  if (document.getElementById('ramsley-cmd-overlay')) return;

  const pathname = window.location.pathname.replace(/\\/g, '/').toLowerCase();
  const prefix = pathname.indexOf('/project-detail/') !== -1 ? '../' : '';

  const CMD_ITEMS = [
    { label: 'Home — Beranda RAMSLEY', meta: 'Halaman', href: prefix + 'index.html' },
    { label: 'About — Profil & Alur Kerja', meta: 'Halaman', href: prefix + 'about.html' },
    { label: 'Projects — Daftar Studi Kasus', meta: 'Halaman', href: prefix + 'projects.html' },
    { label: 'Team — 6 Anggota RAMSLEY', meta: 'Halaman', href: prefix + 'team.html' },
    { label: 'Contact — Hubungi Tim', meta: 'Halaman', href: prefix + 'contact.html' },
    { label: 'Studi Kasus 01 — Website Portofolio RAMSLEY', meta: 'Proyek', href: prefix + 'project-detail/project-1.html' },
    { label: 'Studi Kasus 02 — Sistem Desain & Prototipe', meta: 'Proyek', href: prefix + 'project-detail/project-2.html' },
    { label: 'Dzaky Nur Fadilah — NIM 2343094', meta: 'Anggota', href: prefix + 'team.html' },
    { label: 'Bagas Aditya Anugrah Ramadhan — NIM 2343092', meta: 'Anggota', href: prefix + 'team.html' },
    { label: 'Indra Prayoga — NIM 2343089', meta: 'Anggota', href: prefix + 'team.html' },
    { label: 'Chornelius Delon — NIM 2343087', meta: 'Anggota', href: prefix + 'team.html' },
    { label: 'Lukas Gun — NIM 2243030', meta: 'Anggota', href: prefix + 'team.html' },
    { label: 'Rafi Syahriq Abdillah — NIM 2343017', meta: 'Anggota', href: prefix + 'team.html' }
  ];

  // Top-right compact Quick Search Glass Pill
  const triggerBtn = document.createElement('button');
  triggerBtn.type = 'button';
  triggerBtn.id = 'ramsley-cmd-trigger';
  triggerBtn.className = 'quick-search-pill';
  triggerBtn.setAttribute('aria-label', 'Buka pencarian cepat Command Palette (Ctrl + K)');
  triggerBtn.innerHTML =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="8"></circle>' +
      '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
    '</svg>' +
    '<span class="quick-search-label">Quick Search</span>' +
    '<span class="kbd-chip">Ctrl + K</span>';

  // Command Palette Modal
  const overlay = document.createElement('div');
  overlay.id = 'ramsley-cmd-overlay';
  overlay.className = 'glass-backdrop';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Pencarian cepat RAMSLEY');
  overlay.innerHTML =
    '<div class="cmd-box">' +
      '<div class="cmd-input-row">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-gold);" aria-hidden="true">' +
          '<circle cx="11" cy="11" r="8"></circle>' +
          '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
        '</svg>' +
        '<input id="ramsley-cmd-input" type="text" class="cmd-input" placeholder="Cari halaman, studi kasus, nama anggota, atau NIM..." autocomplete="off">' +
        '<span class="kbd-chip">Esc</span>' +
      '</div>' +
      '<ul id="ramsley-cmd-list" class="cmd-list" role="listbox"></ul>' +
    '</div>';

  document.body.appendChild(triggerBtn);
  document.body.appendChild(overlay);

  const inputEl = document.getElementById('ramsley-cmd-input');
  const listEl = document.getElementById('ramsley-cmd-list');
  let filtered = CMD_ITEMS.slice();
  let selectedIdx = 0;
  let lastFocused = null;

  function renderList() {
    listEl.innerHTML = '';
    if (filtered.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'cmd-item';
      emptyLi.textContent = 'Tidak ada hasil yang cocok.';
      listEl.appendChild(emptyLi);
      return;
    }

    filtered.forEach(function (item, idx) {
      const li = document.createElement('li');
      li.className = 'cmd-item' + (idx === selectedIdx ? ' is-selected' : '');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(idx === selectedIdx));

      const labelSpan = document.createElement('span');
      labelSpan.textContent = item.label;

      const metaSpan = document.createElement('span');
      metaSpan.className = 'cmd-meta';
      metaSpan.textContent = item.meta;

      li.appendChild(labelSpan);
      li.appendChild(metaSpan);

      li.addEventListener('click', function () {
        window.location.href = item.href;
      });

      listEl.appendChild(li);
    });
  }

  function openCmd() {
    lastFocused = document.activeElement;
    overlay.classList.add('is-open');
    inputEl.value = '';
    filtered = CMD_ITEMS.slice();
    selectedIdx = 0;
    renderList();
    inputEl.focus();
  }

  function closeCmd() {
    if (!overlay.classList.contains('is-open')) return;
    overlay.classList.remove('is-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  triggerBtn.addEventListener('click', openCmd);
  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) closeCmd();
  });

  inputEl.addEventListener('input', function () {
    const query = inputEl.value.trim().toLowerCase();
    filtered = CMD_ITEMS.filter(function (item) {
      return (
        item.label.toLowerCase().indexOf(query) !== -1 ||
        item.meta.toLowerCase().indexOf(query) !== -1
      );
    });
    selectedIdx = 0;
    renderList();
  });

  document.addEventListener('keydown', function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (overlay.classList.contains('is-open')) closeCmd();
      else openCmd();
      return;
    }

    if (!overlay.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeCmd();
    } else if (event.key === 'ArrowDown' && filtered.length > 0) {
      event.preventDefault();
      selectedIdx = (selectedIdx + 1) % filtered.length;
      renderList();
    } else if (event.key === 'ArrowUp' && filtered.length > 0) {
      event.preventDefault();
      selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
      renderList();
    } else if (event.key === 'Enter' && filtered.length > 0) {
      event.preventDefault();
      const target = filtered[selectedIdx];
      if (target) window.location.href = target.href;
    }
  });
})();
