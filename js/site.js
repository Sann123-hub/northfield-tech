'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   site.js — shared behaviour for every page: the mobile menu button.

   The navigation bar is always visible on wide screens. On screens 900px or
   narrower it folds behind the "Menu" button. The button updates
   aria-expanded so screen readers know whether the menu is open.
   ========================================================================== */

(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  if (!toggle || !nav) {
    return;
  }

  const label = toggle.querySelector('.nav-toggle__label');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (label) {
      label.textContent = open ? 'Close' : 'Menu';
    }
  }

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  toggle.addEventListener('click', function () {
    setOpen(!isOpen());
  });

  /* Escape closes an open menu and returns focus to the button. */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  /* If the window grows past the mobile breakpoint, reset the menu state. */
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && isOpen()) {
      setOpen(false);
    }
  });
})();
