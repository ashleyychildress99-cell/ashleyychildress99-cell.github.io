(() => {
  const forms = document.querySelectorAll('#contact-form, #application-form, form.quote-form');

  forms.forEach((form) => {
    const name = form.querySelector('[autocomplete="name"]');
    const phone = form.querySelector('[type="tel"]');
    const email = form.querySelector('[type="email"]');
    if (!name || !phone || !email) return;

    const fields = [name, email, phone];
    const extraNumbers = [...form.querySelectorAll('input[type="number"]')];
    const summary = form.querySelector('.application-errors');
    // Native required/email validation remains available if JavaScript is unavailable.
    form.noValidate = true;

    const validate = (field) => {
      let message = '';
      const value = field.value.trim();
      if (field.required && !value) {
        message = field === name ? 'Please enter your name.' : 'Please enter your phone number.';
      } else if (field === email && value && field.validity.typeMismatch) {
        message = 'Please enter a valid email address.';
      } else if (field === phone && value) {
        const match = value.match(/^(\+?[0-9 ().-]+?)(?:\s*(?:ext\.?|x)\s*\d{1,8})?$/i);
        const digits = match ? match[1].replace(/\D/g, '') : '';
        if (!match || digits.length < 10 || digits.length > 15) {
          message = 'Please enter a valid phone number with 10 to 15 digits, plus an optional extension.';
        }
      } else if (field.type === 'number' && !field.validity.valid) {
        message = 'Please enter a valid, non-negative number.';
      }

      let error = document.getElementById(`${field.id}-error`);
      if (!error && message) {
        error = document.createElement('span');
        error.id = `${field.id}-error`;
        error.className = 'form-error';
        field.insertAdjacentElement('afterend', error);
        field.setAttribute('aria-describedby', error.id);
      }
      if (error) {
        error.textContent = message;
        error.hidden = !message;
      }
      if (message) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
      return !message;
    };

    [...fields, ...extraNumbers].forEach((field) => {
      const updateIfInvalid = () => {
        if (field.hasAttribute('aria-invalid')) validate(field);
      };
      field.addEventListener('input', updateIfInvalid);
      field.addEventListener('change', updateIfInvalid);
    });

    form.addEventListener('submit', (event) => {
      const invalid = [...fields, ...extraNumbers]
        .filter((field) => !validate(field))
        .sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
      if (summary) summary.hidden = invalid.length === 0;
      if (invalid.length) {
        event.preventDefault();
        invalid[0].focus();
      }
    });
  });
})();
