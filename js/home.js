'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   home.js — builds the three "Featured courses" cards on the home page.

   The three courses with the most applications are picked from the shared
   catalogue in data.js and added to #featured-courses with createElement().
   ========================================================================== */

(function () {
  const grid = document.getElementById('featured-courses');

  if (!grid || !window.NF) {
    return;
  }

  const featured = NF.COURSES
    .slice()
    .sort(function (a, b) {
      return b.applicants - a.applicants;
    })
    .slice(0, 3);

  featured.forEach(function (course) {
    grid.appendChild(NF.buildCourseCard(course, { showSave: false }));
  });
})();
