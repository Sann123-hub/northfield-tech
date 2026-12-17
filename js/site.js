'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   site.js — shared behaviour for every page:
     - mobile menu button
     - colour theme toggle (light / dark) with localStorage
     - back-to-top button
     - toast notifications (window.NF.showToast)
     - animated stat counters ([data-count])
     - newsletter subscription form (any .newsletter-form)
   ========================================================================== */

(function () {
  const THEME_KEY = 'northfield.week4.theme.v1';
  const NEWSLETTER_KEY = 'northfield.week4.newsletter.v1';

  /* ---------- Theme ---------- */
  function getTheme() {
    try {
      return window.localStorage.getItem(THEME_KEY) || 'light';
    } catch (error) {
      return 'light';
    }
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* Storage may be blocked. The page still works. */
    }
    updateThemeToggle(theme);
  }

  function updateThemeToggle(theme) {
    const btn = document.querySelector('.theme-toggle');
    if (!btn) {
      return;
    }
    const icon = btn.querySelector('.theme-toggle__icon');
    const isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    if (icon) {
      icon.textContent = isDark ? '☀' : '☾';
    }
  }

  setTheme(getTheme());

  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- Mobile menu (original behaviour) ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  if (toggle && nav) {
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

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && isOpen()) {
        setOpen(false);
      }
    });
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    function updateBackToTop() {
      const show = window.scrollY > 420;
      backToTop.classList.toggle('is-visible', show);
    }
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Toast notifications ---------- */
  function showToast(message, type) {
    const host = document.getElementById('toast-host');
    if (!host) {
      return;
    }
    const toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'info');
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    host.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add('is-visible');
    });
    window.setTimeout(function () {
      toast.classList.remove('is-visible');
      window.setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 260);
    }, 2600);
  }

  window.NF = window.NF || {};
  window.NF.showToast = showToast;

  /* ---------- Animated stat counters ---------- */
  function animateCounter(element) {
    const target = Number(element.getAttribute('data-count'));
    if (!Number.isFinite(target)) {
      return;
    }
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      element.textContent = value.toLocaleString('en-IN') + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------- Newsletter forms ---------- */
  function handleNewsletter(form) {
    const input = form.querySelector('input[type="email"]');
    const error = form.querySelector('.newsletter-error');
    if (!input) {
      return;
    }
    const value = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!valid) {
      if (error) {
        error.textContent = 'Enter a valid email address.';
      }
      input.classList.add('input--invalid');
      return;
    }
    if (error) {
      error.textContent = '';
    }
    input.classList.remove('input--invalid');
    try {
      const list = JSON.parse(window.localStorage.getItem(NEWSLETTER_KEY) || '[]');
      if (list.indexOf(value) === -1) {
        list.push(value);
        window.localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(list));
      }
    } catch (e) {
      /* ignore */
    }
    showToast('Thanks! You are subscribed to the newsletter.', 'success');
    form.reset();
  }

  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      handleNewsletter(form);
    });
  });
})();
