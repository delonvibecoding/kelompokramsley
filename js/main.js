/* ==========================================================================
   RAMSLEY Portfolio — Main Utilities, Toast, Workflow Stepper & Hero 3D Video
   ========================================================================== */

(function () {
  // Update footer year dynamically
  const yearEls = document.querySelectorAll('[data-current-year]');
  const currentYear = String(new Date().getFullYear());
  yearEls.forEach(function (el) {
    el.textContent = currentYear;
  });

  // Global Liquid Glass Toast helper (used by Team Copy NIM & Contact Copy Draft)
  let toastEl = null;
  let toastTextEl = null;
  let toastTimer = null;

  window.ramsleyToast = function (message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'glass-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--color-gold-light);" aria-hidden="true">' +
        '<polyline points="20 6 9 17 4 12"></polyline>' +
        '</svg>';
      toastTextEl = document.createElement('span');
      toastEl.appendChild(toastTextEl);
      document.body.appendChild(toastEl);
    }

    toastTextEl.textContent = message;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-show');
    }, 2400);
  };

  window.ramsleyCopyText = function (text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          window.ramsleyToast(successMsg || 'Berhasil disalin ke clipboard');
        },
        function () {
          window.ramsleyToast(successMsg || 'Siap disalin: ' + text);
        }
      );
    } else {
      window.ramsleyToast(successMsg || 'Siap disalin: ' + text);
    }
  };

  // Interactive Workflow Timeline on about.html
  const wfStepper = document.getElementById('workflow-stepper');
  if (wfStepper) {
    const WF_STEPS = [
      {
        badge: '01 — UNDERSTAND',
        title: 'Memahami Masalah & Kebutuhan Pengguna',
        desc: 'Memahami latar belakang masalah, tujuan utama proyek, profil pengunjung, serta batasan teknis sebelum mulai merancang antarmuka maupun kode.',
        tags: ['Analisis Masalah', 'Kebutuhan Pengguna', 'Batasan Teknis']
      },
      {
        badge: '02 — PLAN',
        title: 'Menyusun Arsitektur & Sistem Desain',
        desc: 'Menentukan struktur halaman, pembagian tugas anggota tim, palet warna, tipografi, serta pemisahan data anggota dan proyek agar mudah diperbarui.',
        tags: ['Arsitektur Informasi', 'Design Tokens', 'Pembagian Peran']
      },
      {
        badge: '03 — BUILD',
        title: 'Implementasi Kode Bersih & Responsif',
        desc: 'Membangun halaman menggunakan HTML5 semantik, CSS3 mobile-first bergaya Liquid Glass, serta interaksi JavaScript vanilla tanpa ketergantungan backend.',
        tags: ['HTML5 Semantik', 'CSS3 Liquid Glass', 'JavaScript Vanilla']
      },
      {
        badge: '04 — REVIEW',
        title: 'Audit Kualitas & Kesiapan Presentasi',
        desc: 'Menguji kontras teks, navigasi keyboard, filter kategori proyek, validasi formulir, dan tata letak lintas ukuran layar tanpa horizontal overflow.',
        tags: ['Uji Responsif', 'Aksesibilitas', 'Zero Error Audit']
      }
    ];

    const stepButtons = wfStepper.querySelectorAll('[data-wf-step]');
    const fillEl = document.getElementById('wf-progress-fill');
    const badgeEl = document.getElementById('wf-step-badge');
    const titleEl = document.getElementById('wf-step-title');
    const descEl = document.getElementById('wf-step-desc');
    const tagsEl = document.getElementById('wf-step-tags');

    stepButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = parseInt(btn.dataset.wfStep, 10);
        const step = WF_STEPS[idx];
        if (!step) return;

        stepButtons.forEach(function (b, i) {
          const isCurrent = i === idx;
          b.classList.toggle('is-active', isCurrent);
          b.setAttribute('aria-selected', String(isCurrent));
        });

        if (fillEl) fillEl.style.width = ((idx + 1) * 25) + '%';
        if (badgeEl) badgeEl.textContent = step.badge;
        if (titleEl) titleEl.textContent = step.title;
        if (descEl) descEl.textContent = step.desc;
        if (tagsEl) {
          tagsEl.innerHTML = '';
          step.tags.forEach(function (tagText) {
            const li = document.createElement('li');
            li.className = 'tag';
            li.textContent = tagText;
            tagsEl.appendChild(li);
          });
        }
      });
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero 3D video accessibility & subtle interactive cursor tilt
  const heroVideo = document.getElementById('hero-video');
  const heroVideoStage = document.getElementById('hero-video-stage');
  const heroVideoRig = document.getElementById('hero-video-rig');

  if (heroVideo && prefersReducedMotion) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  }

  if (
    heroVideoStage &&
    heroVideoRig &&
    !prefersReducedMotion &&
    window.matchMedia('(pointer: fine)').matches
  ) {
    heroVideoStage.addEventListener('pointermove', function (event) {
      const rect = heroVideoStage.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      heroVideoRig.style.transform =
        'perspective(1000px) rotateY(' +
        (nx * 10).toFixed(2) +
        'deg) rotateX(' +
        (-ny * 8).toFixed(2) +
        'deg)';
    });

    heroVideoStage.addEventListener('pointerleave', function () {
      heroVideoRig.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
    });
  }

  // Subtle cursor-reactive specular reflection on Liquid Glass cards
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('pointermove', function (event) {
      const card = event.target.closest('.card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
    });
  }

  // Subtle scroll reveal respecting prefers-reduced-motion
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window) || revealEls.length === 0) {
    return;
  }

  document.documentElement.classList.add('js-reveal-ready');

  const observer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ==========================================================================
   Interactive Footer Marquee Controller (Active on All 7 Pages)
   ========================================================================== */
(function () {
  const marquee = document.getElementById('fm-marquee');
  const track = document.getElementById('fm-track');
  const pauseBtn = document.getElementById('fm-pause-btn');
  const topBtn = document.getElementById('fm-top-btn');

  if (!marquee || !track) return;

  const STAR_SVG =
    '<svg class="fm-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M12 1.5C12.9 7.8 16.2 11.1 22.5 12C16.2 12.9 12.9 16.2 12 22.5C11.1 16.2 7.8 12.9 1.5 12C7.8 11.1 11.1 7.8 12 1.5Z"></path>' +
    '</svg>';

  const PAUSE_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
      '<line x1="9" y1="5" x2="9" y2="19"></line>' +
      '<line x1="15" y1="5" x2="15" y2="19"></line>' +
    '</svg>';

  const PLAY_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<polygon points="8 5 19 12 8 19 8 5"></polygon>' +
    '</svg>';

  function buildCopy() {
    return (
      '<div class="fm-copy">' +
        '<span class="fm-word fm-word-solid">RAMSLEY</span>' +
        STAR_SVG +
        '<span class="fm-word fm-word-ghost">RAMSLEY</span>' +
        STAR_SVG +
      '</div>'
    );
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.innerHTML = prefersReduced ? buildCopy() : buildCopy() + buildCopy() + buildCopy();

  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  if (prefersReduced) return;

  const stars = Array.prototype.slice.call(track.querySelectorAll('.fm-star'));
  const firstCopy = track.querySelector('.fm-copy');

  let copyWidth = firstCopy ? firstCopy.getBoundingClientRect().width : 900;
  let offset = 0;
  const baseSpeed = 54;
  let currentSpeed = baseSpeed;
  let scrollBoost = 0;
  let flingVelocity = 0;
  let skew = 0;
  let isHovering = false;
  let isPaused = false;
  let isDragging = false;
  let lastPointerX = 0;
  let lastTime = performance.now();
  let lastScrollY = window.scrollY;

  window.addEventListener('resize', function () {
    if (firstCopy) {
      copyWidth = firstCopy.getBoundingClientRect().width || 900;
    }
  });

  marquee.addEventListener('pointerenter', function () {
    isHovering = true;
  });
  marquee.addEventListener('pointerleave', function () {
    isHovering = false;
  });

  marquee.addEventListener('pointerdown', function (event) {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    isDragging = true;
    lastPointerX = event.clientX;
    flingVelocity = 0;
    marquee.classList.add('is-dragging');
    if (marquee.setPointerCapture) {
      try {
        marquee.setPointerCapture(event.pointerId);
      } catch (_) {
        // Ignore
      }
    }
  });

  marquee.addEventListener('pointermove', function (event) {
    if (!isDragging) return;
    const dx = event.clientX - lastPointerX;
    lastPointerX = event.clientX;
    offset += dx;
    flingVelocity = dx * 36;
    skew = Math.max(-7, Math.min(7, -dx * 0.25));
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    marquee.classList.remove('is-dragging');
  }
  marquee.addEventListener('pointerup', endDrag);
  marquee.addEventListener('pointercancel', endDrag);

  window.addEventListener(
    'scroll',
    function () {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollBoost = Math.max(-280, Math.min(280, scrollBoost - dy * 3.2));
    },
    { passive: true }
  );

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      isPaused = !isPaused;
      pauseBtn.setAttribute('aria-pressed', String(isPaused));
      pauseBtn.setAttribute('aria-label', isPaused ? 'Putar animasi wordmark' : 'Jeda animasi wordmark');
      pauseBtn.innerHTML = isPaused ? PLAY_ICON : PAUSE_ICON;
    });
  }

  function animate(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!isDragging && !isPaused) {
      const targetBase = isHovering ? baseSpeed * 0.22 : baseSpeed;
      currentSpeed += (targetBase - currentSpeed) * 0.08;

      const totalVel = -currentSpeed + scrollBoost + flingVelocity;
      offset += totalVel * dt;

      scrollBoost *= 0.9;
      flingVelocity *= 0.92;

      const targetSkew = isHovering ? 0 : Math.max(-6, Math.min(6, (-scrollBoost - flingVelocity) * 0.015));
      skew += (targetSkew - skew) * 0.1;
    } else if (isPaused) {
      skew += (0 - skew) * 0.14;
    }

    if (copyWidth > 0) {
      while (offset <= -copyWidth) offset += copyWidth;
      while (offset > 0) offset -= copyWidth;
    }

    track.style.transform =
      'translate3d(' + offset.toFixed(2) + 'px, 0, 0) skewX(' + skew.toFixed(2) + 'deg)';

    const starAngle = (offset * 0.22) % 360;
    for (let i = 0; i < stars.length; i++) {
      stars[i].style.transform = 'rotate(' + starAngle.toFixed(2) + 'deg)';
    }

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();
