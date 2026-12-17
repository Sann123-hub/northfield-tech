'use strict';

/* ==========================================================================
   Week 4 Final Project: Northfield Tech — Online Course Website
   data.js — the course catalogue, the saved-course store and small shared
             helpers used by the home, courses and course detail pages.

   Loaded first on every page, with defer, before site.js and the page script.
   The catalogue is a plain array of objects, so it is easy to read and edit.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'northfield.week4.savedCourses.v1';

  const COURSE_LIST = [
    {
      slug: 'full-stack-web-development',
      code: 'CS-01',
      title: 'Full-Stack Web Development',
      category: 'Computing',
      level: 'Diploma',
      weeks: 24,
      fee: 48000,
      seats: 40,
      rating: 4.8,
      applicants: 420,
      intake: '11 January 2027',
      summary: 'Build and deploy complete websites, from semantic HTML and responsive CSS to JavaScript apps and databases.',
      description: 'This diploma course follows the full journey of a modern web developer. You start with semantic HTML and responsive CSS, then move on to JavaScript, the DOM, browser storage and a small back end. Every module ends with a project that you can add to your portfolio.',
      outcomes: [
        'Write clean, semantic HTML5 and modern CSS with Flexbox and Grid',
        'Build interactive pages with JavaScript, events and JSON',
        'Use Git and GitHub to track work and publish with GitHub Pages',
        'Create a small REST API and connect it to a front-end form'
      ],
      modules: [
        'HTML, CSS and responsive layout — weeks 1 to 4',
        'JavaScript basics and the DOM — weeks 5 to 9',
        'Events, forms and local storage — weeks 10 to 13',
        'Git, GitHub and deployment — weeks 14 to 16',
        'Node.js, REST APIs and final project — weeks 17 to 24'
      ]
    },
    {
      slug: 'python-data-analytics',
      code: 'CS-02',
      title: 'Python for Data Analytics',
      category: 'Computing',
      level: 'Certificate',
      weeks: 12,
      fee: 24000,
      seats: 60,
      rating: 4.7,
      applicants: 365,
      intake: '18 January 2027',
      summary: 'Clean, analyse and visualise real datasets with Python, pandas and simple charts.',
      description: 'Learn to turn raw spreadsheets and CSV files into clear answers. The course starts with Python basics and grows into data cleaning, summary statistics and visual reports. You finish with a small analysis project on a topic you choose.',
      outcomes: [
        'Write Python scripts with variables, loops, functions and files',
        'Clean and reshape data with the pandas library',
        'Create clear charts that explain a finding',
        'Present an analysis in a short, well-structured report'
      ],
      modules: [
        'Python basics and problem solving — weeks 1 to 3',
        'Working with lists, dictionaries and files — weeks 4 to 5',
        'Data cleaning with pandas — weeks 6 to 8',
        'Charts and visual storytelling — weeks 9 to 10',
        'Final analysis project — weeks 11 to 12'
      ]
    },
    {
      slug: 'cyber-security-essentials',
      code: 'CS-03',
      title: 'Cyber Security Essentials',
      category: 'Computing',
      level: 'Foundation',
      weeks: 8,
      fee: 14000,
      seats: 80,
      rating: 4.6,
      applicants: 290,
      intake: '11 January 2027',
      summary: 'Understand online threats and learn the daily habits that keep accounts and devices safe.',
      description: 'A practical starting point for anyone who wants to work in IT support or security. You learn how passwords, phishing, malware and public Wi-Fi risks work, and how to test and protect a small network in safe lab exercises.',
      outcomes: [
        'Spot phishing emails and other common online threats',
        'Set up strong passwords and multi-factor authentication',
        'Explain how firewalls and antivirus tools protect a network',
        'Follow a simple checklist to secure a home or office device'
      ],
      modules: [
        'Security basics and the CIA triad — weeks 1 to 2',
        'Passwords, accounts and phishing — weeks 3 to 4',
        'Malware, networks and firewalls — weeks 5 to 6',
        'Safe lab exercises and security checklist — weeks 7 to 8'
      ]
    },
    {
      slug: 'digital-marketing-brand-growth',
      code: 'BM-01',
      title: 'Digital Marketing & Brand Growth',
      category: 'Business',
      level: 'Certificate',
      weeks: 12,
      fee: 22000,
      seats: 50,
      rating: 4.5,
      applicants: 310,
      intake: '18 January 2027',
      summary: 'Plan campaigns, write content and read analytics to help a brand grow online.',
      description: 'This certificate covers the full marketing loop: research, planning, content, advertising and measurement. You work on one real brand brief across the course and present a campaign plan at the end.',
      outcomes: [
        'Research an audience and write a simple marketing plan',
        'Create social media posts, emails and landing page copy',
        'Set a small budget for search and social ads',
        'Read basic analytics and report on campaign results'
      ],
      modules: [
        'Audience research and brand voice — weeks 1 to 3',
        'Content and social media planning — weeks 4 to 6',
        'Search, email and paid campaigns — weeks 7 to 9',
        'Analytics and the campaign presentation — weeks 10 to 12'
      ]
    },
    {
      slug: 'startup-finance-accounting',
      code: 'BM-02',
      title: 'Startup Finance & Accounting',
      category: 'Business',
      level: 'Foundation',
      weeks: 8,
      fee: 16000,
      seats: 45,
      rating: 4.4,
      applicants: 180,
      intake: '11 January 2027',
      summary: 'Read a balance sheet, track cash flow and plan costs for a small business.',
      description: 'A short course for future founders and managers. You learn the three main financial statements, how to build a simple budget and how to check whether a business idea can make a profit.',
      outcomes: [
        'Explain profit, cash flow and working capital in simple terms',
        'Read a balance sheet and an income statement',
        'Build a monthly budget and a cash flow forecast',
        'Work out the break-even point for a simple product'
      ],
      modules: [
        'Money basics for a new business — weeks 1 to 2',
        'Income statement and balance sheet — weeks 3 to 4',
        'Budgeting and cash flow planning — weeks 5 to 6',
        'Break-even analysis and final budget — weeks 7 to 8'
      ]
    },
    {
      slug: 'ui-ux-design-figma',
      code: 'DS-01',
      title: 'UI/UX Design with Figma',
      category: 'Design',
      level: 'Certificate',
      weeks: 12,
      fee: 26000,
      seats: 35,
      rating: 4.9,
      applicants: 470,
      intake: '18 January 2027',
      summary: 'Design useful, accessible apps and websites, then build clickable prototypes in Figma.',
      description: 'This course teaches the design process from user research to a polished prototype. You learn layout, colour, type and accessibility, then test your design with real users and improve it.',
      outcomes: [
        'Run simple user interviews and draw a user journey',
        'Create wireframes and high-fidelity screens in Figma',
        'Apply colour, typography and spacing with a clear system',
        'Build and test a clickable prototype with real users'
      ],
      modules: [
        'Design thinking and user research — weeks 1 to 3',
        'Wireframes, layout and visual hierarchy — weeks 4 to 6',
        'Colour, type and accessible components — weeks 7 to 9',
        'Prototyping, user testing and case study — weeks 10 to 12'
      ]
    },
    {
      slug: 'graphic-design-storytelling',
      code: 'DS-02',
      title: 'Graphic Design & Visual Storytelling',
      category: 'Design',
      level: 'Foundation',
      weeks: 8,
      fee: 15000,
      seats: 45,
      rating: 4.5,
      applicants: 205,
      intake: '11 January 2027',
      summary: 'Use composition, colour and type to turn ideas into clear posters, posts and layouts.',
      description: 'A hands-on foundation course in visual design. You practise the core rules of layout and typography, then use them to design posters, social media posts and a small brand identity.',
      outcomes: [
        'Use balance, contrast and alignment with purpose',
        'Pair typefaces and set readable text for print and screen',
        'Choose and combine colours for a mood or brand',
        'Design a poster, a set of social posts and a simple logo'
      ],
      modules: [
        'Elements and principles of design — weeks 1 to 2',
        'Typography and layout basics — weeks 3 to 4',
        'Colour theory and image editing — weeks 5 to 6',
        'Brand identity and portfolio pieces — weeks 7 to 8'
      ]
    },
    {
      slug: 'renewable-energy-systems',
      code: 'EN-01',
      title: 'Renewable Energy Systems',
      category: 'Engineering',
      level: 'Diploma',
      weeks: 24,
      fee: 42000,
      seats: 30,
      rating: 4.6,
      applicants: 150,
      intake: '11 January 2027',
      summary: 'Explore solar, wind and battery systems and learn how a clean power project is planned.',
      description: 'This diploma combines classroom theory with lab work on solar panels, wind models and battery banks. You measure output, estimate energy needs and design a small installation for a home or campus building.',
      outcomes: [
        'Explain how solar, wind and battery systems work',
        'Measure the output of a solar panel in different conditions',
        'Calculate the energy load of a building',
        'Design and present a small renewable power installation'
      ],
      modules: [
        'Energy basics and electrical safety — weeks 1 to 4',
        'Solar power and panel testing — weeks 5 to 9',
        'Wind energy and battery storage — weeks 10 to 14',
        'Load calculation and system design — weeks 15 to 19',
        'Installation project and report — weeks 20 to 24'
      ]
    },
    {
      slug: 'smart-electronics-iot',
      code: 'EN-02',
      title: 'Smart Electronics & IoT',
      category: 'Engineering',
      level: 'Certificate',
      weeks: 12,
      fee: 28000,
      seats: 35,
      rating: 4.7,
      applicants: 240,
      intake: '18 January 2027',
      summary: 'Build small connected devices with sensors, microcontrollers and simple dashboards.',
      description: 'Learn how everyday devices become smart. You wire sensors and a microcontroller, write short programs to read them, and send the readings to a simple dashboard on your phone or laptop.',
      outcomes: [
        'Build and test a basic circuit on a breadboard',
        'Read sensors such as temperature and motion with a microcontroller',
        'Send sensor data over Wi-Fi to a simple cloud dashboard',
        'Plan and present a small smart-device prototype'
      ],
      modules: [
        'Circuits, breadboards and safety — weeks 1 to 2',
        'Microcontroller programming basics — weeks 3 to 5',
        'Sensors, displays and actuators — weeks 6 to 8',
        'Wi-Fi, cloud dashboards and final prototype — weeks 9 to 12'
      ]
    }
  ];

  const CATEGORY_CLASS = {
    Computing: 'computing',
    Business: 'business',
    Design: 'design',
    Engineering: 'engineering'
  };

  /* Create an element with an optional class and text. */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    return node;
  }

  /* 48000 -> "₹48,000" (Indian number grouping). */
  function formatFee(amount) {
    return '\u20B9' + amount.toLocaleString('en-IN');
  }

  /* 8 -> "8 weeks", 12 -> "12 weeks", 24 -> "6 months". */
  function formatDuration(weeks) {
    if (weeks >= 16) {
      return (weeks / 4) + ' months';
    }
    return weeks + ' weeks';
  }

  function getCourse(slug) {
    return COURSE_LIST.find(function (course) {
      return course.slug === slug;
    }) || null;
  }

  function categoryClass(category) {
    return CATEGORY_CLASS[category] || 'computing';
  }

  /* ---- Saved courses (localStorage + JSON) -------------------------------- */

  function readSaved() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(function (slug) {
        return typeof slug === 'string' && getCourse(slug) !== null;
      });
    } catch (error) {
      return [];
    }
  }

  function writeSaved(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (error) {
      /* Storage may be blocked in some private windows. The page still works. */
    }
  }

  function isSaved(slug) {
    return readSaved().indexOf(slug) !== -1;
  }

  function toggleSaved(slug) {
    const list = readSaved();
    const index = list.indexOf(slug);
    let saved;
    if (index === -1) {
      list.push(slug);
      saved = true;
    } else {
      list.splice(index, 1);
      saved = false;
    }
    writeSaved(list);
    return saved;
  }

  /* Update a Save button's text, pressed state and accessible state. */
  function updateSaveButton(button, saved) {
    const baseLabel = button.getAttribute('data-label') || 'Save';
    button.setAttribute('aria-pressed', String(saved));
    button.textContent = saved ? 'Saved' : baseLabel;
  }

  /* ---- Course card builder (used on the home and courses pages) ----------- */

  function buildCourseCard(course, options) {
    const settings = options || {};
    const linkHref = 'course.html?slug=' + encodeURIComponent(course.slug);

    const card = el('article', 'course-card');
    card.setAttribute('data-slug', course.slug);

    const banner = el('div', 'course-banner cat--' + categoryClass(course.category));
    banner.appendChild(el('span', 'course-banner__cat', course.category));
    banner.appendChild(el('span', 'course-banner__code', course.code));
    card.appendChild(banner);

    const body = el('div', 'course-card__body');

    const tags = el('div', 'course-card__tags');
    tags.appendChild(el('span', 'tag tag--navy', course.level));
    tags.appendChild(el('span', 'tag tag--teal', formatDuration(course.weeks)));
    body.appendChild(tags);

    const heading = el('h3', 'course-card__title');
    const titleLink = el('a', null, course.title);
    titleLink.href = linkHref;
    heading.appendChild(titleLink);
    body.appendChild(heading);

    body.appendChild(el('p', 'course-card__summary', course.summary));

    const facts = el('dl', 'course-card__facts');
    const factList = [
      ['Fee', formatFee(course.fee)],
      ['Seats', String(course.seats)],
      ['Rating', '\u2605 ' + course.rating.toFixed(1)]
    ];
    factList.forEach(function (pair) {
      const group = el('div', 'course-card__fact');
      group.appendChild(el('dt', null, pair[0]));
      group.appendChild(el('dd', null, pair[1]));
      facts.appendChild(group);
    });
    body.appendChild(facts);

    const footer = el('div', 'course-card__footer');
    const viewLink = el('a', 'btn btn--sm btn--primary', 'View course');
    viewLink.href = linkHref;
    footer.appendChild(viewLink);

    if (settings.showSave !== false) {
      const saveButton = el('button', 'btn btn--sm btn--quiet save-btn', 'Save');
      saveButton.type = 'button';
      saveButton.setAttribute('data-save', course.slug);
      saveButton.setAttribute('data-label', 'Save');
      updateSaveButton(saveButton, isSaved(course.slug));
      footer.appendChild(saveButton);
    }

    if (settings.showCompare) {
      const compareLabel = el('label', 'compare-toggle');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'compare-checkbox';
      cb.setAttribute('data-compare', course.slug);
      compareLabel.appendChild(cb);
      compareLabel.appendChild(document.createTextNode(' Compare'));
      footer.appendChild(compareLabel);
    }

    body.appendChild(footer);
    card.appendChild(body);
    return card;
  }

  /* Public namespace shared by all page scripts. */
  window.NF = {
    STORAGE_KEY: STORAGE_KEY,
    COURSES: COURSE_LIST,
    CATEGORIES: ['Computing', 'Business', 'Design', 'Engineering'],
    LEVELS: ['Foundation', 'Certificate', 'Diploma'],
    formatFee: formatFee,
    formatDuration: formatDuration,
    getCourse: getCourse,
    categoryClass: categoryClass,
    getSaved: readSaved,
    isSaved: isSaved,
    toggleSaved: toggleSaved,
    updateSaveButton: updateSaveButton,
    buildCourseCard: buildCourseCard
  };
})();
