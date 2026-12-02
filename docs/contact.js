(() => {
  const contact = document.querySelector('.project-contact');
  const form = contact.querySelector('.inquiry-form');
  const fields = form.querySelector('.inquiry-fields');
  const studioEmail = contact.querySelector('[data-studio-email]').textContent.trim();
  const config = {
    email: studioEmail,
    formats: {
      'JPG/JPEG': ['image/jpeg', 'jpg', 'jpeg'],
      PNG: ['image/png', 'png'],
      WebP: ['image/webp', 'webp'],
      MP4: ['video/mp4', 'mp4'],
      MOV: ['video/quicktime', 'mov'],
      WebM: ['video/webm', 'webm'],
      PDF: ['application/pdf', 'pdf']
    },
    maxFiles: 5,
    maxFileBytes: 25_000_000,
    maxTotalBytes: 50_000_000,
    maxDetails: 5000,
    endpoint: null
  };
  const fileTypes = new Map(Object.values(config.formats).flatMap(([mime, ...extensions]) =>
    extensions.map(extension => [extension, mime])));

  const name = form.elements.namedItem('name');
  const email = form.elements.namedItem('email');
  const details = form.elements.namedItem('details');
  const picker = form.querySelector('#inquiry-files');
  const drop = form.querySelector('.inquiry-drop');
  const fileList = form.querySelector('.inquiry-file-list');
  const fileErrors = form.querySelector('#inquiry-file-errors');
  const clearWarnings = form.querySelector('.inquiry-clear-errors');
  const fileStatus = form.querySelector('[data-file-status]');
  const submitStatus = form.querySelector('.inquiry-submit-status');
  const attachments = [];
  let dragDepth = 0;

  function fileSize(bytes) {
    if (bytes < 1000) return `${bytes} B`;
    if (bytes < 1_000_000) return `${(bytes / 1000).toFixed(1)} KB`;
    return `${+(bytes / 1_000_000).toFixed(1)} MB`;
  }

  function reportFileErrors(errors) {
    fileErrors.textContent = errors.join(' ');
    clearWarnings.hidden = !errors.length;
    if (errors.length) picker.setAttribute('aria-invalid', 'true');
    else picker.removeAttribute('aria-invalid');
  }

  function releasePreview(attachment) {
    if (!attachment.preview) return;
    URL.revokeObjectURL(attachment.preview);
    attachment.preview = '';
  }

  function attachRow(attachment) {
    const { file, extension, type } = attachment;
    const row = document.createElement('li');
    const badge = document.createElement('span');
    badge.className = 'inquiry-file-badge';
    badge.textContent = extension.toUpperCase();
    badge.setAttribute('aria-hidden', 'true');

    if (type.startsWith('image/')) {
      const image = document.createElement('img');
      image.alt = '';
      attachment.preview = URL.createObjectURL(file);
      image.addEventListener('error', () => {
        image.replaceWith(badge);
        releasePreview(attachment);
      }, { once: true });
      image.src = attachment.preview;
      row.append(image);
    } else {
      row.append(badge);
    }

    const summary = document.createElement('p');
    const filename = document.createElement('span');
    const size = document.createElement('small');
    filename.textContent = file.name;
    size.textContent = fileSize(file.size);
    summary.append(filename, size);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', `Remove ${file.name}`);
    remove.addEventListener('click', () => {
      const next = row.nextElementSibling || row.previousElementSibling;
      attachments.splice(attachments.indexOf(attachment), 1);
      row.remove();
      releasePreview(attachment);
      fileList.hidden = !attachments.length;
      fileStatus.textContent = `${file.name} removed. ${attachments.length} selected.`;
      submitStatus.textContent = '';
      (next?.querySelector('button') || picker).focus();
    });

    row.append(summary, remove);
    fileList.append(row);
  }

  function addFiles(files) {
    const errors = [];
    let added = 0;
    let total = attachments.reduce((sum, { file }) => sum + file.size, 0);
    for (const file of files) {
      const extension = file.name.includes('.') ? file.name.split('.').pop().toLowerCase() : '';
      const type = fileTypes.get(extension);
      const existing = attachments.some(({ file: other }) =>
        other.name === file.name && other.size === file.size && other.lastModified === file.lastModified);
      let reason = '';
      if (!type || (file.type && file.type !== 'application/octet-stream' && file.type !== type)) {
        reason = 'unsupported file type.';
      } else if (!file.size) {
        reason = 'this file is empty.';
      } else if (file.size > config.maxFileBytes) {
        reason = `over the ${fileSize(config.maxFileBytes)} per-file limit.`;
      } else if (existing) {
        reason = 'already selected.';
      } else if (attachments.length >= config.maxFiles) {
        reason = `only ${config.maxFiles} files can be selected.`;
      } else if (total + file.size > config.maxTotalBytes) {
        reason = `would exceed ${fileSize(config.maxTotalBytes)} combined.`;
      }

      if (reason) {
        errors.push(`${file.name}: ${reason}`);
      } else {
        const attachment = { file, extension, type };
        attachments.push(attachment);
        attachRow(attachment);
        total += file.size;
        added++;
      }
    }

    reportFileErrors(errors);
    fileList.hidden = !attachments.length;
    fileStatus.textContent = added ? `${added} added. ${attachments.length} selected.` : '';
    submitStatus.textContent = '';
  }

  function fieldError(field) {
    if (!field.value.trim()) {
      if (field === name) return 'Enter your name.';
      if (field === email) return 'Enter your email address.';
      return 'Tell us a bit about your project.';
    }
    if (field === email && field.validity.typeMismatch) return 'Enter an email address in the format you@company.com.';
    if (field === details && field.value.length > config.maxDetails) {
      return `Use ${config.maxDetails.toLocaleString('en-US')} characters or fewer.`;
    }
    return '';
  }

  function validateField(field) {
    const message = fieldError(field);
    const error = form.querySelector(`#${field.id}-error`);
    error.textContent = message;
    error.hidden = !message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  }

  // Replace this handler with an approved transport in the backend milestone.
  // The payload keeps the selected File objects and optional Services context.
  function previewSubmission(inquiry, { endpoint }) {
    const count = inquiry.attachments.length;
    const selection = count ? ` ${count} ${count === 1 ? 'attachment' : 'attachments'} selected locally.` : '';
    return endpoint
      ? 'This preview cannot send to a configured endpoint. Nothing was sent.'
      : `Your inquiry is ready.${selection} Submission is unavailable in this local preview. Nothing was sent.`;
  }

  for (const link of contact.querySelectorAll('[data-studio-email]')) {
    link.textContent = config.email;
    link.href = `mailto:${config.email}`;
  }
  form.querySelector('.inquiry-email-alternative').hidden = false;
  details.maxLength = config.maxDetails;
  picker.accept = [...fileTypes.keys()].map(extension => `.${extension}`).join(',');
  const formatNames = new Intl.ListFormat('en', { type: 'disjunction' }).format(Object.keys(config.formats));
  form.querySelector('#inquiry-file-limits').textContent =
    `${formatNames}. Up to ${config.maxFiles} files, ${fileSize(config.maxFileBytes)} each, ${fileSize(config.maxTotalBytes)} combined.`;

  picker.addEventListener('change', () => {
    if (picker.files.length) addFiles(picker.files);
    picker.value = '';
  });
  clearWarnings.addEventListener('click', () => {
    reportFileErrors([]);
    picker.focus();
  });

  drop.addEventListener('dragenter', event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    dragDepth++;
    drop.dataset.dragging = '';
  });
  drop.addEventListener('dragleave', () => {
    if (dragDepth > 0) dragDepth--;
    if (!dragDepth) delete drop.dataset.dragging;
  });
  form.addEventListener('dragover', event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = drop.contains(event.target) ? 'copy' : 'none';
  });
  form.addEventListener('drop', event => {
    if (!event.dataTransfer.files.length) return;
    event.preventDefault();
    delete drop.dataset.dragging;
    dragDepth = 0;
    if (drop.contains(event.target)) addFiles(event.dataTransfer.files);
  });

  const requiredFields = [name, email, details];
  for (const field of requiredFields) {
    field.addEventListener('input', () => {
      submitStatus.textContent = '';
      if (field.hasAttribute('aria-invalid')) validateField(field);
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    submitStatus.textContent = '';
    const invalid = requiredFields.filter(field => !validateField(field));
    if (picker.hasAttribute('aria-invalid')) invalid.push(picker);
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const inquiry = {
      name: name.value.trim(),
      email: email.value.trim(),
      details: details.value.trim(),
      attachments: attachments.map(({ file }) => file),
      service: contact.dataset.service || null
    };
    submitStatus.textContent = previewSubmission(inquiry, config);
  });

  window.addEventListener('pagehide', event => {
    if (!event.persisted) attachments.forEach(releasePreview);
  });
  fields.disabled = false;
})();
