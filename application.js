(() => {
  const form = document.querySelector('#application-form');
  if (!form) return;

  const success = document.querySelector('#application-status');
  if (new URLSearchParams(window.location.search).get('application') === 'success') {
    success.hidden = false;
    success.focus();
  }

  const summary = form.querySelector('.application-errors');
  const fields = [...form.querySelectorAll('[required]')];
  // Keep native validation as a fallback when JavaScript is unavailable.
  form.noValidate = true;

  const updateField = (field) => {
    const error = document.getElementById(`${field.id}-error`);
    let message = '';
    if (!field.value.trim()) {
      message = 'This field is required.';
    } else if (field.validity.typeMismatch) {
      message = 'Enter a valid email address.';
    }
    error.textContent = message;
    error.hidden = !message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    return !message;
  };

  fields.forEach((field) => {
    const updateIfInvalid = () => {
      if (field.hasAttribute('aria-invalid')) updateField(field);
    };
    field.addEventListener('input', updateIfInvalid);
    field.addEventListener('change', updateIfInvalid);
  });

  form.addEventListener('submit', (event) => {
    const invalid = fields.filter((field) => !updateField(field));
    summary.hidden = invalid.length === 0;
    if (invalid.length) {
      event.preventDefault();
      invalid[0].focus();
    }
  });
})();
