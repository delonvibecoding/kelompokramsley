/* ==========================================================================
   RAMSLEY Portfolio — Projects Data, Renderer, Category Filter & Quick-View
   Perbarui array `projects` di bawah ini dengan proyek nyata tim RAMSLEY.
   ========================================================================== */

const projects = [
  {
    title: "Website Portofolio Tim RAMSLEY [Contoh]",
    category: "Web Development",
    summary: "Website statis multi-page sebagai profil digital tim dengan sistem desain Liquid Glass dan tata letak responsif.",
    highlights: "Dibangun murni menggunakan HTML5 semantik, CSS3 Dark Espresso Liquid Glass, dan JavaScript vanilla tanpa framework dengan data anggota/proyek terpisah.",
    image: "assets/images/projects/project-01.svg",
    imageAlt: "Pratinjau arsitektur antarmuka Website Portofolio Tim RAMSLEY",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    detailUrl: "project-detail/project-1.html",
    featured: true
  },
  {
    title: "Perancangan Sistem Desain & Prototipe [Contoh]",
    category: "UI/UX Design",
    summary: "Penyusunan panduan komponen antarmuka, hierarki tipografi, dan wireframe untuk konsistensi tampilan lintas halaman.",
    highlights: "Menyatukan token warna, skala tipografi Sora + Plus Jakarta Sans, komponen tombol/kartu, serta standar aksesibilitas keyboard.",
    image: "assets/images/projects/project-02.svg",
    imageAlt: "Pratinjau sistem desain antarmuka dan komponen UI/UX",
    technologies: ["Figma", "Design System", "Accessibility"],
    detailUrl: "project-detail/project-2.html",
    featured: true
  },
  {
    title: "Analisis Alur Sistem Informasi Akademik [Contoh]",
    category: "Information Systems",
    summary: "Pemodelan proses pencatatan tugas dan kolaborasi kelompok untuk mempermudah pelacakan progres proyek.",
    highlights: "Mencakup pemetaan kebutuhan pengguna, diagram alur proses, dan rancangan struktur data yang siap dikembangkan lebih lanjut.",
    image: "assets/images/projects/project-03.svg",
    imageAlt: "Pratinjau diagram alur sistem informasi",
    technologies: ["System Analysis", "ERD", "Documentation"],
    detailUrl: "project-detail/project-1.html",
    featured: true
  },
  {
    title: "Dokumentasi Topologi Jaringan Kampus [Contoh]",
    category: "Networking",
    summary: "Perancangan skema segmentasi jaringan dasar beserta panduan konfigurasi dan pengujian konektivitas.",
    highlights: "Menyajikan pembagian subnet, diagram koneksi antar perangkat, serta langkah pengujian konektivitas dasar secara terstruktur.",
    image: "assets/images/projects/project-03.svg",
    imageAlt: "Pratinjau topologi jaringan komputer",
    technologies: ["Networking", "Subnetting", "Topology"],
    detailUrl: "project-detail/project-2.html",
    featured: false
  }
];

(function () {
  const ARROW_SVG =
    '<svg class="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<line x1="7" y1="17" x2="17" y2="7"></line>' +
    '<polyline points="7 7 17 7 17 17"></polyline>' +
    '</svg>';

  const EYE_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>' +
    '<circle cx="12" cy="12" r="3"></circle>' +
    '</svg>';

  const FOLDER_SVG =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>' +
    '</svg>';

  // Shared Liquid Glass Quick-View Modal
  let modalOverlay = null;
  let lastTriggerEl = null;

  function ensureQuickViewModal() {
    if (modalOverlay) return modalOverlay;

    modalOverlay = document.createElement('div');
    modalOverlay.id = 'project-quickview-overlay';
    modalOverlay.className = 'glass-backdrop';
    modalOverlay.setAttribute('role', 'dialog');
    modalOverlay.setAttribute('aria-modal', 'true');
    modalOverlay.setAttribute('aria-labelledby', 'qv-title');

    modalOverlay.innerHTML =
      '<div class="glass-modal">' +
        '<div class="modal-head">' +
          '<div>' +
            '<span id="qv-category" class="tag" style="margin-bottom: 0.5rem;"></span>' +
            '<h2 id="qv-title" style="margin-bottom: 0.2rem; font-size: 1.45rem;"></h2>' +
          '</div>' +
          '<button type="button" id="qv-close-icon" class="icon-close-btn" aria-label="Tutup pratinjau proyek">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
              '<line x1="18" y1="6" x2="6" y2="18"></line>' +
              '<line x1="6" y1="6" x2="18" y2="18"></line>' +
            '</svg>' +
          '</button>' +
        '</div>' +
        '<div class="modal-thumb"><img id="qv-img" src="" alt=""></div>' +
        '<p id="qv-summary"></p>' +
        '<p id="qv-highlights" style="font-size: 0.9rem;"></p>' +
        '<ul id="qv-tech" class="tag-list" style="margin-bottom: 1.25rem;" aria-label="Teknologi proyek"></ul>' +
        '<div class="btn-group">' +
          '<a id="qv-detail-link" href="#" class="btn btn-primary btn-sm btn-pill"><span>Buka Studi Kasus Penuh</span>' + ARROW_SVG + '</a>' +
          '<button type="button" id="qv-close-btn" class="btn btn-secondary btn-sm btn-pill">Tutup</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modalOverlay);

    function closeModal() {
      if (!modalOverlay.classList.contains('is-open')) return;
      modalOverlay.classList.remove('is-open');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    document.getElementById('qv-close-icon').addEventListener('click', closeModal);
    document.getElementById('qv-close-btn').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', function (event) {
      if (event.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modalOverlay.classList.contains('is-open')) {
        closeModal();
      }
    });

    return modalOverlay;
  }

  function openQuickView(project, triggerEl) {
    ensureQuickViewModal();
    lastTriggerEl = triggerEl;

    document.getElementById('qv-category').textContent = project.category;
    document.getElementById('qv-title').textContent = project.title;
    const imgEl = document.getElementById('qv-img');
    imgEl.src = project.image;
    imgEl.alt = project.imageAlt || project.title;
    document.getElementById('qv-summary').textContent = project.summary;
    document.getElementById('qv-highlights').textContent = project.highlights || '';
    document.getElementById('qv-detail-link').href = project.detailUrl;

    const techUl = document.getElementById('qv-tech');
    techUl.innerHTML = '';
    project.technologies.forEach(function (t) {
      const li = document.createElement('li');
      li.className = 'tag tag-muted';
      li.textContent = t;
      techUl.appendChild(li);
    });

    modalOverlay.classList.add('is-open');
    document.getElementById('qv-close-icon').focus();
  }

  function createProjectCard(project) {
    const article = document.createElement('article');
    article.className = 'card project-card';
    article.dataset.category = project.category;

    const thumb = document.createElement('div');
    thumb.className = 'project-thumb';

    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.imageAlt || project.title;
    img.loading = 'lazy';
    thumb.appendChild(img);

    const body = document.createElement('div');
    body.className = 'project-body';

    const categoryTag = document.createElement('span');
    categoryTag.className = 'tag';
    categoryTag.style.alignSelf = 'flex-start';
    categoryTag.textContent = project.category;

    const titleEl = document.createElement('h3');
    titleEl.textContent = project.title;

    const summaryEl = document.createElement('p');
    summaryEl.textContent = project.summary;

    const techList = document.createElement('ul');
    techList.className = 'tag-list';
    techList.setAttribute('aria-label', 'Teknologi yang digunakan');
    project.technologies.forEach(function (tech) {
      const li = document.createElement('li');
      li.className = 'tag tag-muted';
      li.textContent = tech;
      techList.appendChild(li);
    });

    const actions = document.createElement('div');
    actions.className = 'project-actions btn-group';

    const detailLink = document.createElement('a');
    detailLink.href = project.detailUrl;
    detailLink.className = 'btn btn-primary btn-sm btn-pill';
    detailLink.innerHTML = '<span>View Case Study</span>' + ARROW_SVG;

    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'btn btn-secondary btn-sm btn-pill';
    previewBtn.innerHTML = EYE_SVG + '<span>Quick Preview</span>';
    previewBtn.addEventListener('click', function () {
      openQuickView(project, previewBtn);
    });

    actions.appendChild(detailLink);
    actions.appendChild(previewBtn);

    body.appendChild(categoryTag);
    body.appendChild(titleEl);
    body.appendChild(summaryEl);
    body.appendChild(techList);
    body.appendChild(actions);

    article.appendChild(thumb);
    article.appendChild(body);

    return article;
  }

  // Render Featured Projects on Home page
  const featuredGrid = document.getElementById('featured-projects-grid');
  if (featuredGrid) {
    const featuredItems = projects.filter(function (item) {
      return item.featured;
    });
    featuredItems.forEach(function (project) {
      featuredGrid.appendChild(createProjectCard(project));
    });
  }

  // Render Filterable Projects on Projects page
  const projectsGrid = document.getElementById('projects-grid');
  const filterContainer = document.getElementById('project-filters');
  const statusEl = document.getElementById('projects-status');

  if (projectsGrid) {
    function renderProjects(category) {
      projectsGrid.innerHTML = '';

      const filtered =
        category === 'All'
          ? projects
          : projects.filter(function (item) {
              return item.category === category;
            });

      if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.style.gridColumn = '1 / -1';

        const iconWrap = document.createElement('div');
        iconWrap.className = 'empty-state-icon';
        iconWrap.innerHTML = FOLDER_SVG;

        const heading = document.createElement('h3');
        heading.textContent = 'Belum ada proyek pada kategori "' + category + '"';

        const text = document.createElement('p');
        text.textContent = 'Pilih kategori lain atau tambahkan data proyek pada file js/projects.js.';

        empty.appendChild(iconWrap);
        empty.appendChild(heading);
        empty.appendChild(text);
        projectsGrid.appendChild(empty);
      } else {
        filtered.forEach(function (project) {
          projectsGrid.appendChild(createProjectCard(project));
        });
      }

      if (statusEl) {
        statusEl.textContent =
          'Menampilkan ' + filtered.length + ' proyek untuk kategori ' + category + '.';
      }
    }

    renderProjects('All');

    if (filterContainer) {
      const buttons = filterContainer.querySelectorAll('.filter-btn');
      buttons.forEach(function (button) {
        button.addEventListener('click', function () {
          const selectedCategory = button.dataset.category || 'All';

          buttons.forEach(function (btn) {
            const isSelected = btn === button;
            btn.classList.toggle('is-active', isSelected);
            btn.setAttribute('aria-pressed', String(isSelected));
          });

          renderProjects(selectedCategory);
        });
      });
    }
  }
})();
