'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   courses.js — the course catalogue: search, category and level filters,
                sorting, and the saved-course shortlist (localStorage).

   Cards are built with NF.buildCourseCard() from data.js. Save buttons use
   event delegation: one click listener on the grid handles every card.
   ========================================================================== */

(function () {
  if (!window.NF) {
    return;
  }

  const grid = document.getElementById('course-grid');
  const countEl = document.getElementById('results-count');
  const emptyEl = document.getElementById('courses-empty');
  const searchInput = document.getElementById('search-input');
  const levelSelect = document.getElementById('level-select');
  const sortSelect = document.getElementById('sort-select');
  const pillsWrap = document.getElementById('category-pills');
  const savedToggle = document.getElementById('saved-toggle');
  const srStatus = document.getElementById('sr-status');
  const clearButtons = [
    document.getElementById('clear-filters'),
    document.getElementById('clear-empty')
  ].filter(Boolean);

  if (!grid || !countEl || !emptyEl || !searchInput || !levelSelect || !sortSelect || !pillsWrap || !savedToggle) {
    return;
  }

  const state = {
    query: '',
    category: 'All',
    level: 'All',
    sort: 'popular',
    savedOnly: false
  };

  const SORTERS = {
    popular: function (a, b) { return b.applicants - a.applicants; },
    'fee-asc': function (a, b) { return a.fee - b.fee; },
    'fee-desc': function (a, b) { return b.fee - a.fee; },
    duration: function (a, b) { return a.weeks - b.weeks; },
    rating: function (a, b) { return b.rating - a.rating; },
    name: function (a, b) { return a.title.localeCompare(b.title); }
  };

  function updatePills() {
    const pills = pillsWrap.querySelectorAll('[data-category]');
    pills.forEach(function (pill) {
      const active = pill.getAttribute('data-category') === state.category;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-pressed', String(active));
    });
  }

  function updateSavedToggle() {
    const count = NF.getSaved().length;
    savedToggle.textContent = 'Saved (' + count + ')';
    savedToggle.setAttribute('aria-pressed', String(state.savedOnly));
    savedToggle.classList.toggle('is-active', state.savedOnly);
  }

  function render() {
    const savedSet = NF.getSaved();
    const query = state.query.trim().toLowerCase();

    const list = NF.COURSES.filter(function (course) {
      const haystack = [
        course.title,
        course.category,
        course.level,
        course.code,
        course.summary
      ].join(' ').toLowerCase();

      const matchQuery = query === '' || haystack.indexOf(query) !== -1;
      const matchCategory = state.category === 'All' || course.category === state.category;
      const matchLevel = state.level === 'All' || course.level === state.level;
      const matchSaved = !state.savedOnly || savedSet.indexOf(course.slug) !== -1;

      return matchQuery && matchCategory && matchLevel && matchSaved;
    });

    list.sort(SORTERS[state.sort] || SORTERS.popular);

    grid.textContent = '';
    list.forEach(function (course) {
      grid.appendChild(NF.buildCourseCard(course, { showSave: true }));
    });

    const isEmpty = list.length === 0;
    grid.hidden = isEmpty;
    emptyEl.hidden = !isEmpty;
    countEl.textContent = 'Showing ' + list.length + ' of ' + NF.COURSES.length + ' courses';

    updatePills();
    updateSavedToggle();
  }

  function clearFilters() {
    state.query = '';
    state.category = 'All';
    state.level = 'All';
    state.sort = 'popular';
    state.savedOnly = false;
    searchInput.value = '';
    levelSelect.value = 'All';
    sortSelect.value = 'popular';
    render();
    searchInput.focus();
  }

  /* ---- Event listeners ---------------------------------------------------- */

  searchInput.addEventListener('input', function () {
    state.query = searchInput.value;
    render();
  });

  levelSelect.addEventListener('change', function () {
    state.level = levelSelect.value;
    render();
  });

  sortSelect.addEventListener('change', function () {
    state.sort = sortSelect.value;
    render();
  });

  pillsWrap.addEventListener('click', function (event) {
    const pill = event.target.closest('[data-category]');
    if (!pill) {
      return;
    }
    state.category = pill.getAttribute('data-category');
    render();
  });

  savedToggle.addEventListener('click', function () {
    state.savedOnly = !state.savedOnly;
    render();
  });

  clearButtons.forEach(function (button) {
    button.addEventListener('click', clearFilters);
  });

  /* One listener handles every Save button inside the grid. */
  grid.addEventListener('click', function (event) {
    const button = event.target.closest('.save-btn');
    if (!button) {
      return;
    }

    const slug = button.getAttribute('data-save');
    const course = NF.getCourse(slug);

    if (state.savedOnly) {
      /* In "Saved" view, unsaving removes the card, so re-render the grid. */
      const saved = NF.toggleSaved(slug);
      if (srStatus && course) {
        srStatus.textContent = (saved ? 'Saved ' : 'Removed ') + course.title + (saved ? '.' : ' from your saved list.');
      }
      render();
      return;
    }

    const saved = NF.toggleSaved(slug);
    NF.updateSaveButton(button, saved);
    updateSavedToggle();
    if (srStatus && course) {
      srStatus.textContent = (saved ? 'Saved ' : 'Removed ') + course.title + (saved ? '.' : ' from your saved list.');
    }
  });

  render();
})();
