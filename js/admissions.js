'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   admissions.js — fills the course list on the application form, checks every
                   field with custom validation rules, and shows a success card
                   with a reference number. Nothing is sent to a server.

   The form loads with the novalidate attribute, so the browser does not show
   its own bubbles; the messages below appear next to each field instead.
   ========================================================================== */

(function () {
  if (!window.NF) {
    return;
  }

  const form = document.getElementById('application-form');
  const success = document.getElementById('apply-success');
  const courseSelect = document.getElementById('app-course');
  const nameInput = document.getElementById('app-name');
  const emailInput = document.getElementById('app-email');
  const phoneInput = document.getElementById('app-phone');
  const intakeSelect = document.getElementById('app-intake');
  const statement = document.getElementById('app-statement');
  const agree = document.getElementById('app-agree');
  const countEl = document.getElementById('statement-count');
  const resetButton = document.getElementById('app-reset');
  const againButton = document.getElementById('apply-again');

  if (!form || !success || !courseSelect || !nameInput || !emailInput || !phoneInput || !intakeSelect || !statement || !agree) {
    return;
  }

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const NAME_PATTERN = /^[A-Za-z][A-Za-z .'-]*$/;
  const PHONE_PATTERN = /^\d{10}$/;

  const controls = {
    'app-name': nameInput,
    'app-email': emailInput,
    'app-phone': phoneInput,
    'app-course': courseSelect,
    'app-intake': intakeSelect,
    'app-statement': statement,
    'app-agree': agree
  };

  /* ---- Fill the course select from the catalogue -------------------------- */
  NF.COURSES.forEach(function (course) {
    const option = document.createElement('option');
    option.value = course.slug;
    option.textContent = course.title + ' (' + course.level + ')';
    courseSelect.appendChild(option);
  });

  /* Pre-select a course when the page is opened from a detail page link. */
  const requestedSlug = new URLSearchParams(window.location.search).get('course');
  if (requestedSlug && NF.getCourse(requestedSlug)) {
    courseSelect.value = requestedSlug;
  }

  /* ---- Validation rules: each returns an error message or an empty string -- */
  const validators = {
    'app-name': function () {
      const value = nameInput.value.trim();
      if (value.length < 3) {
        return 'Enter your full name (at least 3 letters).';
      }
      if (!NAME_PATTERN.test(value)) {
        return 'Use letters, spaces, dots, apostrophes or hyphens only.';
      }
      return '';
    },
    'app-email': function () {
      const value = emailInput.value.trim();
      if (value === '') {
        return 'Enter your email address.';
      }
      if (!EMAIL_PATTERN.test(value)) {
        return 'Enter a valid email address, for example name@example.com.';
      }
      return '';
    },
    'app-phone': function () {
      const value = phoneInput.value.trim();
      if (!PHONE_PATTERN.test(value)) {
        return 'Enter a 10-digit mobile number with no spaces or dashes.';
      }
      return '';
    },
    'app-course': function () {
      if (!courseSelect.value || !NF.getCourse(courseSelect.value)) {
        return 'Choose a course from the list.';
      }
      return '';
    },
    'app-intake': function () {
      if (intakeSelect.value === '') {
        return 'Choose a preferred intake.';
      }
      return '';
    },
    'app-statement': function () {
      const value = statement.value.trim();
      if (value.length < 20) {
        return 'Write at least 20 characters (' + value.length + ' so far).';
      }
      return '';
    },
    'app-agree': function () {
      if (!agree.checked) {
        return 'Tick the box to confirm your details are correct.';
      }
      return '';
    }
  };

  function setError(id, message) {
    const control = controls[id];
    const output = document.getElementById(id + '-error');

    if (output) {
      output.textContent = message;
    }

    if (control) {
      if (control.type !== 'checkbox') {
        control.classList.toggle('input--invalid', message !== '');
      }
      if (message !== '') {
        control.setAttribute('aria-invalid', 'true');
      } else {
        control.removeAttribute('aria-invalid');
      }
    }
  }

  function validateControl(id) {
    const message = validators[id]();
    setError(id, message);
    return message === '';
  }

  function clearErrors() {
    Object.keys(validators).forEach(function (id) {
      setError(id, '');
    });
  }

  function updateCounter() {
    if (countEl) {
      countEl.textContent = statement.value.trim().length + ' characters';
    }
  }

  function showSuccess() {
    const course = NF.getCourse(courseSelect.value);
    const reference = 'NIT-2027-' + Math.floor(1000 + Math.random() * 9000);

    document.getElementById('success-name').textContent = nameInput.value.trim();
    document.getElementById('success-course').textContent = course ? course.title : 'the course';
    document.getElementById('success-intake').textContent = intakeSelect.value;
    document.getElementById('success-ref').textContent = reference;

    form.hidden = true;
    success.hidden = false;
    success.focus();
    if (window.NF && window.NF.showToast) {
      window.NF.showToast('Application received. Keep your reference number.', 'success');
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

  /* After a field has shown an error, check it again as the user types. */
  function revalidate(event) {
    const id = event.target.id;
    if (validators[id] && event.target.getAttribute('aria-invalid') === 'true') {
      validateControl(id);
    }
  }

  form.addEventListener('input', function (event) {
    if (event.target === statement) {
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
