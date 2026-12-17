'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   courses.js — the course catalogue: search, category and level filters,
                sorting, the saved-course shortlist (localStorage) and the
                new course comparison tool (up to three courses).
   ========================================================================== */

(function () {
  if (!window.NF) {
    return;
  }

  const COMPARE_KEY = 'northfield.week4.compare.v1';
  const MAX_COMPARE = 3;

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

  const compareBar = document.getElementById('compare-bar');
  const compareList = document.getElementById('compare-list');
  const compareOpen = document.getElementById('compare-open');
  const compareClear = document.getElementById('compare-clear');
  const compareTable = document.getElementById('compare-table');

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

  /* ---- Compare store (localStorage + JSON) ---- */
  function readCompare() {
    try {
      const raw = window.localStorage.getItem(COMPARE_KEY);
      if (!raw) { return []; }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) { return []; }
      return parsed.filter(function (slug) {
        return typeof slug === 'string' && NF.getCourse(slug) !== null;
      }).slice(0, MAX_COMPARE);
    } catch (error) {
      return [];
    }
  }

  function writeCompare(list) {
    try {
      window.localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
    } catch (error) { /* ignore */ }
  }

  function isCompared(slug) {
    return readCompare().indexOf(slug) !== -1;
  }

  function toggleCompare(slug) {
    const list = readCompare();
    const index = list.indexOf(slug);
    let added;
    if (index === -1) {
      if (list.length >= MAX_COMPARE) {
        if (window.NF && window.NF.showToast) {
          window.NF.showToast('You can compare up to ' + MAX_COMPARE + ' courses.', 'error');
        }
        return false;
      }
      list.push(slug);
      added = true;
    } else {
      list.splice(index, 1);
      added = false;
    }
    writeCompare(list);
    return added;
  }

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

  function syncCompareCheckboxes() {
    const compared = readCompare();
    grid.querySelectorAll('.compare-checkbox').forEach(function (cb) {
      const slug = cb.getAttribute('data-compare');
      cb.checked = compared.indexOf(slug) !== -1;
    });
  }

  function updateCompareBar() {
    if (!compareBar || !compareList) {
      return;
    }
    const compared = readCompare();
    if (compared.length === 0) {
      compareBar.hidden = true;
      if (compareTable) { compareTable.hidden = true; compareTable.textContent = ''; }
      return;
    }
    compareBar.hidden = false;
    compareList.textContent = '';
    compared.forEach(function (slug) {
      const course = NF.getCourse(slug);
      if (!course) { return; }
      const chip = document.createElement('span');
      chip.className = 'compare-chip';
      chip.textContent = course.title;
      compareList.appendChild(chip);
    });
  }

  function buildCompareTable() {
    if (!compareTable) { return; }
    const compared = readCompare().map(NF.getCourse).filter(Boolean);
    if (compared.length < 2) {
      if (window.NF && window.NF.showToast) {
        window.NF.showToast('Select at least 2 courses to compare.', 'error');
      }
      return;
    }
    compareTable.hidden = false;
    compareTable.textContent = '';

    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const emptyTh = document.createElement('th');
    emptyTh.textContent = 'Feature';
    headRow.appendChild(emptyTh);
    compared.forEach(function (course) {
      const th = document.createElement('th');
      th.textContent = course.title;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const rows = [
      ['Code', function (c) { return c.code; }],
      ['Category', function (c) { return c.category; }],
      ['Level', function (c) { return c.level; }],
      ['Duration', function (c) { return NF.formatDuration(c.weeks); }],
      ['Fee', function (c) { return NF.formatFee(c.fee); }],
      ['Seats', function (c) { return String(c.seats); }],
      ['Rating', function (c) { return '\u2605 ' + c.rating.toFixed(1); }],
      ['Applicants', function (c) { return String(c.applicants); }],
      ['Next intake', function (c) { return c.intake; }]
    ];

    const tbody = document.createElement('tbody');
    rows.forEach(function (row) {
      const tr = document.createElement('tr');
      const label = document.createElement('td');
      label.className = 'compare-row-label';
      label.textContent = row[0];
      tr.appendChild(label);
      compared.forEach(function (course) {
        const td = document.createElement('td');
        td.textContent = row[1](course);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    compareTable.appendChild(table);
    compareTable.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
      grid.appendChild(NF.buildCourseCard(course, { showSave: true, showCompare: true }));
    });

    const isEmpty = list.length === 0;
    grid.hidden = isEmpty;
    emptyEl.hidden = !isEmpty;
    countEl.textContent = 'Showing ' + list.length + ' of ' + NF.COURSES.length + ' courses';

    updatePills();
    updateSavedToggle();
    syncCompareCheckboxes();
    updateCompareBar();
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

  /* Compare checkbox delegation. */
  grid.addEventListener('change', function (event) {
    const cb = event.target.closest('.compare-checkbox');
    if (!cb) { return; }
    const slug = cb.getAttribute('data-compare');
    const added = toggleCompare(slug);
    if (added === false && readCompare().length >= MAX_COMPARE && !isCompared(slug)) {
      cb.checked = false;
    }
    syncCompareCheckboxes();
    updateCompareBar();
  });

  if (compareOpen) {
    compareOpen.addEventListener('click', buildCompareTable);
  }
  if (compareClear) {
    compareClear.addEventListener('click', function () {
      writeCompare([]);
      syncCompareCheckboxes();
      updateCompareBar();
      if (compareTable) { compareTable.hidden = true; compareTable.textContent = ''; }
    });
  }

  render();
})();
