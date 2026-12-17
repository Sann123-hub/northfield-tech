'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   course.js — fills the course detail page from the ?slug= address.

   Example: course.html?slug=ui-ux-design-figma
   If the slug is missing or unknown, the page hides the detail content and
   shows the "Course not found" panel instead.
   ========================================================================== */

(function () {
  const content = document.getElementById('course-content');
  const errorEl = document.getElementById('course-error');

  if (!content || !errorEl || !window.NF) {
    return;
  }

  function setText(id, text) {
    const node = document.getElementById(id);
    if (node) {
      node.textContent = text;
    }
    return node;
  }

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug') || '';
  const course = NF.getCourse(slug);

  /* ---- Unknown or missing course ----------------------------------------- */
  if (!course) {
    content.hidden = true;
    errorEl.hidden = false;
    setText('crumb-title', 'Course not found');
    document.title = 'Course not found | Northfield Tech';
    return;
  }

  /* ---- Page title and banner --------------------------------------------- */
  document.title = course.title + ' | Northfield Tech';

  const meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute('content', course.summary);
  }

  const hero = document.getElementById('detail-hero');
  if (hero) {
    hero.classList.remove('cat--computing', 'cat--business', 'cat--design', 'cat--engineering');
    hero.classList.add('cat--' + NF.categoryClass(course.category));
  }

  setText('crumb-title', course.title);
  setText('course-category', course.category);
  setText('course-code', course.code);
  setText('course-title', course.title);
  setText('course-summary', course.summary);
  setText('course-level', course.level);
  setText('course-duration', NF.formatDuration(course.weeks));
  setText('course-intake-tag', 'Next intake: ' + course.intake);
  setText('course-description', course.description);

  /* ---- Outcomes and modules as lists -------------------------------------- */
  const outcomes = document.getElementById('course-outcomes');
  if (outcomes) {
    outcomes.textContent = '';
    course.outcomes.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      outcomes.appendChild(li);
    });
  }

  const modules = document.getElementById('course-modules');
  if (modules) {
    modules.textContent = '';
    course.modules.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      modules.appendChild(li);
    });
  }

  /* ---- Quick facts -------------------------------------------------------- */
  setText('fact-code', course.code);
  setText('fact-category', course.category);
  setText('fact-level', course.level);
  setText('fact-duration', NF.formatDuration(course.weeks));
  setText('fact-fee', NF.formatFee(course.fee));
  setText('fact-seats', course.seats + ' seats');
  setText('fact-intake', course.intake);
  setText('fact-rating', '\u2605 ' + course.rating.toFixed(1) + ' / 5');

  /* ---- Apply link and Save button ----------------------------------------- */
  const applyLink = document.getElementById('apply-link');
  if (applyLink) {
    applyLink.href = 'admissions.html?course=' + encodeURIComponent(course.slug);
  }

  const saveButton = document.getElementById('save-btn');
  if (saveButton) {
    saveButton.setAttribute('data-save', course.slug);
    NF.updateSaveButton(saveButton, NF.isSaved(course.slug));
    saveButton.addEventListener('click', function () {
      const saved = NF.toggleSaved(course.slug);
      NF.updateSaveButton(saveButton, saved);
    });
  }

  /* ---- Show the page ------------------------------------------------------ */
  content.hidden = false;
  errorEl.hidden = true;
})();
