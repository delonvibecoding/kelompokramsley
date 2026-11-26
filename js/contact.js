/* ==========================================================================
   RAMSLEY Portfolio — Contact Form Validation, Smart Mailto & Copy Draft
   Catatan: Website ini statis tanpa backend; validasi tidak mengirim data ke server.
   ========================================================================== */

(function () {
  const form = document.getElementById('contact-form');
  const statusBox = document.getElementById('form-status');
  const draftActions = document.getElementById('form-draft-actions');

  if (!form || !statusBox) return;

  // Ganti alamat email di bawah ini dengan email resmi tim RAMSLEY sebelum publikasi
  const TEAM_EMAIL = 'email-tim-ramsley@contoh.ac.id';

  const SUCCESS_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>' +
    '<polyline points="22 4 12 14.01 9 11.01"></polyline>' +
    '</svg>';

  const ERROR_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="10"></circle>' +
    '<line x1="12" y1="8" x2="12" y2="12"></line>' +
    '<line x1="12" y1="16" x2="12.01" y2="16"></line>' +
    '</svg>';

  const MAIL_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>' +
    '<polyline points="22,6 12,13 2,6"></polyline>' +
    '</svg>';

  const COPY_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>' +
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>' +
    '</svg>';

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('error-name'),
      validate: function (val) {
        if (!val) return 'Nama lengkap wajib diisi.';
        if (val.length < 2) return 'Nama minimal terdiri dari 2 karakter.';
        return '';
      }
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('error-email'),
      validate: function (val) {
        if (!val) return 'Alamat email wajib diisi.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(val)) return 'Format alamat email tidak valid.';
        return '';
      }
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('error-subject'),
      validate: function (val) {
        if (!val) return 'Subjek pesan wajib diisi.';
        if (val.length < 3) return 'Subjek minimal terdiri dari 3 karakter.';
        return '';
      }
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('error-message'),
      validate: function (val) {
        if (!val) return 'Pesan wajib diisi.';
        if (val.length < 10) return 'Pesan minimal terdiri dari 10 karakter.';
        return '';
      }
    }
  };

  function setFieldError(fieldObj, message) {
    if (!fieldObj.input || !fieldObj.error) return;
    fieldObj.error.textContent = message;
    const isInvalid = Boolean(message);
    fieldObj.input.classList.toggle('is-invalid', isInvalid);
    fieldObj.input.setAttribute('aria-invalid', String(isInvalid));
  }

  function showStatus(type, message) {
    statusBox.className = 'form-status is-visible ' + (type === 'success' ? 'is-success' : 'is-error');
    statusBox.innerHTML = '';
    const iconWrapper = document.createElement('span');
    iconWrapper.innerHTML = type === 'success' ? SUCCESS_ICON : ERROR_ICON;
    const textEl = document.createElement('span');
    textEl.textContent = message;
    statusBox.appendChild(iconWrapper.firstChild);
    statusBox.appendChild(textEl);
  }

  function clearStatus() {
    statusBox.className = 'form-status';
    statusBox.textContent = '';
    if (draftActions) {
      draftActions.className = 'form-draft-actions';
      draftActions.innerHTML = '';
    }
  }

  function showDraftActions(data) {
    if (!draftActions) return;

    const fullDraft =
      'Nama: ' + data.name + '\n' +
      'Email: ' + data.email + '\n' +
      'Subjek: ' + data.subject + '\n\n' +
      data.message;

    const mailtoHref =
      'mailto:' + TEAM_EMAIL +
      '?subject=' + encodeURIComponent(data.subject) +
      '&body=' + encodeURIComponent(fullDraft);

    draftActions.innerHTML = '';

    const mailLink = document.createElement('a');
    mailLink.href = mailtoHref;
    mailLink.className = 'btn btn-primary btn-sm btn-pill';
    mailLink.innerHTML = MAIL_ICON + '<span>Buka di Aplikasi Email (mailto:)</span>';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-secondary btn-sm btn-pill';
    copyBtn.innerHTML = COPY_ICON + '<span>Salin Draf Pesan</span>';
    copyBtn.addEventListener('click', function () {
      if (typeof window.ramsleyCopyText === 'function') {
        window.ramsleyCopyText(fullDraft, 'Draf pesan berhasil disalin ke clipboard');
      }
    });

    draftActions.appendChild(mailLink);
    draftActions.appendChild(copyBtn);
    draftActions.classList.add('is-visible');
  }

  Object.keys(fields).forEach(function (key) {
    const field = fields[key];
    if (!field.input) return;

    field.input.addEventListener('blur', function () {
      const value = field.input.value.trim();
      setFieldError(field, field.validate(value));
    });

    field.input.addEventListener('input', function () {
      if (field.input.classList.contains('is-invalid')) {
        const value = field.input.value.trim();
        setFieldError(field, field.validate(value));
      }
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearStatus();

    let firstInvalidInput = null;
    const values = {};

    Object.keys(fields).forEach(function (key) {
      const field = fields[key];
      const value = field.input ? field.input.value.trim() : '';
      values[key] = value;
      const errorMessage = field.validate(value);
      setFieldError(field, errorMessage);

      if (errorMessage && !firstInvalidInput) {
        firstInvalidInput = field.input;
      }
    });

    if (firstInvalidInput) {
      showStatus('error', 'Mohon periksa kembali kolom yang ditandai sebelum melanjutkan.');
      firstInvalidInput.focus();
      return;
    }

    showStatus(
      'success',
      'Validasi formulir berhasil. Karena website ini bersifat statis tanpa backend, pesan tidak dikirim otomatis — gunakan tombol di bawah untuk membuka aplikasi email atau menyalin draf pesan.'
    );
    showDraftActions(values);
  });

  form.addEventListener('reset', function () {
    clearStatus();
    Object.keys(fields).forEach(function (key) {
      setFieldError(fields[key], '');
    });
  });
})();
