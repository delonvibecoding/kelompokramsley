/* ==========================================================================
   RAMSLEY Portfolio — Team Data, Renderer, Copy NIM & Arc Focus Morph Modal
   ========================================================================== */

const teamMembers = [
  {
    name: "Dzaky Nur Fadilah",
    nim: "2343094",
    bio: "[Contoh deskripsi] Anggota tim RAMSLEY yang aktif berkolaborasi pada perancangan antarmuka, struktur konten, dan pengujian website portofolio.",
    focus: ["Web Development", "UI/UX", "Kolaborasi"],
    skills: ["RAMSLEY Team"],
    image: "assets/images/team/dzaky.jpg",
    imagePosition: "center 22%",
    profileUrl: ""
  },
  {
    name: "Bagas Aditya Anugrah Ramadhan",
    nim: "2343092",
    bio: "[Contoh deskripsi] Anggota tim RAMSLEY dengan minat pada pengembangan sistem digital, arsitektur web, dan eksplorasi teknologi informasi.",
    focus: ["Information Systems", "Web Tech", "Riset"],
    skills: ["RAMSLEY Team"],
    image: "assets/images/team/bagas.jpg",
    imagePosition: "center 12%",
    profileUrl: ""
  },
  {
    name: "Indra Prayoga",
    nim: "2343089",
    bio: "[Contoh deskripsi] Anggota tim RAMSLEY yang berkontribusi dalam analisis kebutuhan, dokumentasi teknis, serta konsistensi tampilan.",
    focus: ["System Analysis", "Documentation", "IT"],
    skills: ["RAMSLEY Team"],
    image: "assets/images/team/indra.jpg",
    imagePosition: "center 28%",
    profileUrl: ""
  },
  {
    name: "Chornelius Delon",
    nim: "2343087",
    bio: "[Contoh deskripsi] Anggota tim RAMSLEY yang fokus pada koordinasi kerja, presentasi studi kasus, dan kualitas pengalaman pengguna.",
    focus: ["Project Flow", "UI Polish", "Presentation"],
    skills: ["RAMSLEY Team"],
    image: "assets/images/team/delon.jpg",
    imagePosition: "center 26%",
    profileUrl: ""
  },
  {
    name: "Lukas Gun",
    nim: "2243030",
    bio: "[Contoh deskripsi] Anggota tim RAMSLEY yang mendukung pengembangan teknis, pengujian lintas perangkat, dan jaringan komputer.",
    focus: ["Networking", "QA Testing", "Infrastructure"],
    skills: ["RAMSLEY Team"],
    image: "assets/images/team/lukas.jpg",
    imagePosition: "center 70%",
    profileUrl: ""
  },
  {
    name: "Rafi Syahriq Abdillah",
    nim: "2343017",
    bio: "[Contoh deskripsi] Anggota tim RAMSLEY yang berkontribusi dalam pengolahan konten, validasi interaksi, dan pengembangan solusi digital.",
    focus: ["Frontend", "Content", "Collaboration"],
    skills: ["RAMSLEY Team"],
    image: "",
    profileUrl: ""
  }
];

(function () {
  const teamGrid = document.getElementById('team-grid');
  if (!teamGrid) return;

  const COPY_ICON =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>' +
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>' +
    '</svg>';

  function getInitials(fullName) {
    const clean = fullName.replace(/\[.*?\]/g, '').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'RM';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function copyMemberNim(member) {
    const textToCopy = member.name + ' — ' + member.nim;
    if (typeof window.ramsleyCopyText === 'function') {
      window.ramsleyCopyText(textToCopy, 'NIM disalin: ' + member.nim);
    }
  }

  // Shared Arc Focus Morph Liquid Glass Modal
  let focusOverlay = null;
  let activeMember = null;
  let lastTriggerEl = null;

  function ensureFocusModal() {
    if (focusOverlay) return focusOverlay;

    focusOverlay = document.createElement('div');
    focusOverlay.id = 'team-focus-overlay';
    focusOverlay.className = 'glass-backdrop';
    focusOverlay.setAttribute('role', 'dialog');
    focusOverlay.setAttribute('aria-modal', 'true');
    focusOverlay.setAttribute('aria-labelledby', 'tf-name');

    focusOverlay.innerHTML =
      '<div class="arc-focus-card">' +
        '<div id="tf-media" class="arc-focus-media"></div>' +
        '<div class="arc-focus-body">' +
          '<div class="modal-head" style="margin-bottom: 0;">' +
            '<div>' +
              '<span class="tag" style="margin-bottom: 0.45rem;">RAMSLEY Team</span>' +
              '<h2 id="tf-name" style="margin-bottom: 0.2rem; font-size: 1.4rem;"></h2>' +
              '<p id="tf-nim" class="team-role"></p>' +
            '</div>' +
            '<button type="button" id="tf-close-icon" class="icon-close-btn" aria-label="Tutup detail anggota">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
                '<line x1="18" y1="6" x2="6" y2="18"></line>' +
                '<line x1="6" y1="6" x2="18" y2="18"></line>' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div class="arc-desc-box">' +
            '<span class="arc-desc-label">Profil &amp; Kontribusi</span>' +
            '<p id="tf-bio" class="arc-desc-text"></p>' +
          '</div>' +
          '<ul id="tf-focus" class="tag-list" aria-label="Bidang fokus anggota"></ul>' +
          '<div class="btn-group" style="margin-top: auto; padding-top: 0.4rem;">' +
            '<button type="button" id="tf-copy-btn" class="btn btn-primary btn-sm btn-pill">' + COPY_ICON + '<span>Salin NIM</span></button>' +
            '<button type="button" id="tf-close-btn" class="btn btn-secondary btn-sm btn-pill">Tutup</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(focusOverlay);

    function closeFocusModal() {
      if (!focusOverlay.classList.contains('is-open')) return;
      focusOverlay.classList.remove('is-open');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    document.getElementById('tf-close-icon').addEventListener('click', closeFocusModal);
    document.getElementById('tf-close-btn').addEventListener('click', closeFocusModal);
    document.getElementById('tf-copy-btn').addEventListener('click', function () {
      if (activeMember) copyMemberNim(activeMember);
    });
    focusOverlay.addEventListener('click', function (event) {
      if (event.target === focusOverlay) closeFocusModal();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && focusOverlay.classList.contains('is-open')) {
        closeFocusModal();
      }
    });

    return focusOverlay;
  }

  function openFocusModal(member, triggerEl) {
    ensureFocusModal();
    activeMember = member;
    lastTriggerEl = triggerEl;

    const mediaBox = document.getElementById('tf-media');
    mediaBox.innerHTML = '';
    if (member.image) {
      const img = document.createElement('img');
      img.src = member.image;
      img.alt = 'Foto ' + member.name;
      if (member.imagePosition) img.style.objectPosition = member.imagePosition;
      mediaBox.appendChild(img);
    } else {
      const fallback = document.createElement('div');
      fallback.className = 'team-media-fallback';
      fallback.setAttribute('aria-hidden', 'true');
      fallback.textContent = getInitials(member.name);
      mediaBox.appendChild(fallback);
    }

    document.getElementById('tf-name').textContent = member.name;
    document.getElementById('tf-nim').textContent = 'NIM ' + member.nim;
    document.getElementById('tf-bio').textContent = member.bio || '';

    const focusUl = document.getElementById('tf-focus');
    focusUl.innerHTML = '';
    (member.focus || []).forEach(function (item) {
      const li = document.createElement('li');
      li.className = 'tag tag-muted';
      li.textContent = item;
      focusUl.appendChild(li);
    });

    focusOverlay.classList.add('is-open');
    document.getElementById('tf-close-icon').focus();
  }

  function createTeamCard(member) {
    const article = document.createElement('article');
    article.className = 'card team-card team-card-interactive';
    article.setAttribute('tabindex', '0');
    article.setAttribute('role', 'button');
    article.setAttribute('aria-label', 'Lihat profil ' + member.name);

    const media = document.createElement('div');
    media.className = 'team-media';

    if (member.image) {
      const img = document.createElement('img');
      img.src = member.image;
      img.alt = 'Foto ' + member.name;
      img.loading = 'lazy';
      if (member.imagePosition) {
        img.style.objectPosition = member.imagePosition;
      }
      media.appendChild(img);
    } else {
      const fallback = document.createElement('div');
      fallback.className = 'team-media-fallback';
      fallback.setAttribute('aria-hidden', 'true');
      fallback.textContent = getInitials(member.name);
      media.appendChild(fallback);
    }

    const hintPill = document.createElement('span');
    hintPill.className = 'team-hint-pill';
    hintPill.setAttribute('aria-hidden', 'true');
    hintPill.textContent = 'Klik untuk profil';
    media.appendChild(hintPill);

    const body = document.createElement('div');
    body.className = 'team-body';

    const identity = document.createElement('div');
    const nameEl = document.createElement('h3');
    nameEl.className = 'team-name';
    nameEl.textContent = member.name;

    const nimEl = document.createElement('p');
    nimEl.className = 'team-role';
    nimEl.textContent = 'NIM ' + member.nim;

    identity.appendChild(nameEl);
    identity.appendChild(nimEl);
    body.appendChild(identity);

    const footer = document.createElement('div');
    footer.className = 'team-footer';

    const row = document.createElement('div');
    row.className = 'team-footer-row';

    if (member.skills && member.skills.length > 0) {
      const skillList = document.createElement('ul');
      skillList.className = 'tag-list';
      skillList.setAttribute('aria-label', 'Informasi ' + member.name);

      member.skills.forEach(function (skill) {
        const li = document.createElement('li');
        li.className = 'tag tag-muted';
        li.textContent = skill;
        skillList.appendChild(li);
      });

      row.appendChild(skillList);
    }

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-secondary btn-copy-nim';
    copyBtn.setAttribute('aria-label', 'Salin NIM ' + member.name);
    copyBtn.innerHTML = COPY_ICON + '<span>Salin NIM</span>';
    copyBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      copyMemberNim(member);
    });
    row.appendChild(copyBtn);

    footer.appendChild(row);

    if (member.profileUrl) {
      const link = document.createElement('a');
      link.href = member.profileUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'btn btn-secondary btn-sm btn-pill';
      link.textContent = 'Lihat Profil';
      link.addEventListener('click', function (event) {
        event.stopPropagation();
      });
      footer.appendChild(link);
    }

    body.appendChild(footer);

    article.appendChild(media);
    article.appendChild(body);

    article.addEventListener('click', function () {
      openFocusModal(member, article);
    });

    article.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        if (event.target === copyBtn) return;
        event.preventDefault();
        openFocusModal(member, article);
      }
    });

    return article;
  }

  teamMembers.forEach(function (member) {
    teamGrid.appendChild(createTeamCard(member));
  });
})();
