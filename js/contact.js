'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   contact.js — checks the contact form with custom rules, shows inline
                errors and a success card. Nothing is sent to a server.

   The form loads with novalidate, so these messages appear next to each
   field instead of the browser's own bubbles.
   ========================================================================== */

(function () {
  const form = document.getElementById('contact-form');
  const success = document.getElementById('contact-success');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectSelect = document.getElementById('contact-subject');
  const message = document.getElementById('contact-message');
  const countEl = document.getElementById('message-count');
  const resetButton = document.getElementById('contact-reset');
  const againButton = document.getElementById('contact-again');

  if (!form || !success || !nameInput || !emailInput || !subjectSelect || !message) {
    return;
  }

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const controls = {
    'contact-name': nameInput,
    'contact-email': emailInput,
    'contact-subject': subjectSelect,
    'contact-message': message
  };

  /* ---- Validation rules: each returns an error message or an empty string -- */
  const validators = {
    'contact-name': function () {
      if (nameInput.value.trim().length < 2) {
        return 'Enter your name (at least 2 characters).';
      }
      return '';
    },
    'contact-email': function () {
      const value = emailInput.value.trim();
      if (value === '') {
        return 'Enter your email address.';
      }
      if (!EMAIL_PATTERN.test(value)) {
        return 'Enter a valid email address, for example name@example.com.';
      }
      return '';
    },
    'contact-subject': function () {
      if (subjectSelect.value === '') {
        return 'Choose a subject from the list.';
      }
      return '';
    },
    'contact-message': function () {
      const value = message.value.trim();
      if (value.length < 10) {
        return 'Write at least 10 characters (' + value.length + ' so far).';
      }
      return '';
    }
  };

  function setError(id, errorMessage) {
    const control = controls[id];
    const output = document.getElementById(id + '-error');

    if (output) {
      output.textContent = errorMessage;
    }

    if (control) {
      control.classList.toggle('input--invalid', errorMessage !== '');
      if (errorMessage !== '') {
        control.setAttribute('aria-invalid', 'true');
      } else {
        control.removeAttribute('aria-invalid');
      }
    }
  }

  function validateControl(id) {
    const errorMessage = validators[id]();
    setError(id, errorMessage);
    return errorMessage === '';
  }

  function clearErrors() {
    Object.keys(validators).forEach(function (id) {
      setError(id, '');
    });
  }

  function updateCounter() {
    if (countEl) {
      countEl.textContent = message.value.trim().length + ' characters';
    }
  }

  function showSuccess() {
    document.getElementById('contact-success-name').textContent = nameInput.value.trim();
    document.getElementById('contact-success-subject').textContent = subjectSelect.value;

    form.hidden = true;
    success.hidden = false;
    success.focus();
    if (window.NF && window.NF.showToast) {
      window.NF.showToast('Message recorded. We will reply within two working days.', 'success');
    }
  }

  /* ---- Event listeners ---------------------------------------------------- */

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    let firstInvalid = null;
    Object.keys(validators).forEach(function (id) {
      const valid = validateControl(id);
      if (!valid && firstInvalid === null) {
        firstInvalid = controls[id];
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    showSuccess();
  });

  function revalidate(event) {
    const id = event.target.id;
    if (validators[id] && event.target.getAttribute('aria-invalid') === 'true') {
      validateControl(id);
    }
  }

  form.addEventListener('input', function (event) {
    if (event.target === message) {
      updateCounter();
    }
    revalidate(event);
  });

  form.addEventListener('change', revalidate);

  if (resetButton) {
    resetButton.addEventListener('click', function () {
      form.reset();
      clearErrors();
      updateCounter();
      nameInput.focus();
    });
  }

  if (againButton) {
    againButton.addEventListener('click', function () {
      success.hidden = true;
      form.hidden = false;
      form.reset();
      clearErrors();
      updateCounter();
      nameInput.focus();
    });
  }

  updateCounter();
})();
