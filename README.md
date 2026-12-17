# Northfield Tech — Online Course Website

Week 4 Final Project for the **Web Development Internship** (Git, GitHub & Final Responsive Website Project).

Northfield Tech is a fictional institute of technology, also used in Weeks 1 to 3. This project is a complete, responsive five-page website for students who want to explore courses and apply online.

| Item | Link |
|---|---|
| GitHub Repository | https://github.com/Sann123-hub/northfield-tech |
| Live Website (GitHub Pages) | https://sann123-hub.github.io/northfield-tech/ |

**Student:** San  
**Submitted documents:** `docs/task1-project-plan.md`, `docs/task5-presentation-report.md`, `docs/task6-reflection.md`

---

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero, quick facts, features, three featured courses built by JavaScript, campus life and call to action |
| Courses | `courses.html` | All nine courses with live search, category pills, level filter, six sort orders, result count and a saved-course shortlist |
| Course Details | `course.html?slug=...` | Dynamic detail page: description, outcomes, modules and quick facts. Unknown slugs show a friendly "Course not found" panel |
| Admissions | `admissions.html` | Four application steps, an application form with custom validation, help card and the 2027 fee table |
| Contact | `contact.html` | Contact details, a validated message form and a frequently asked questions list |

## Features

- **Semantic HTML**: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `table`, `address`, `footer`, skip link, labelled form fields.
- **Responsive CSS**: Flexbox and CSS Grid layouts, custom properties, `clamp()` headings and media queries at 980px, 900px, 640px and 600px. Tested at 1280px, 768px and 390px wide.
- **Mobile menu**: the navigation folds behind a **Menu** button on screens 900px or narrower. `aria-expanded` and the button label update when it opens or closes. Escape closes it.
- **Colour theme**: a **theme toggle** in the header switches between light and dark mode. The choice is saved in `localStorage` (key `northfield.week4.theme.v1`) and applied on every page.
- **Course catalogue**: search by title, category, level, code or summary; category pills; level filter; sort by popularity, fee, duration, rating or name; empty state with a clear-filters button.
- **Saved courses**: each course card has a **Save** button. Saved slugs are stored as JSON in `localStorage` and stay after a refresh. The **Saved** pill shows only the shortlist.
- **Course comparison**: tick **Compare** on up to three course cards. A sticky bar lists the chosen courses and a **Compare now** button builds a side-by-side comparison table (code, category, level, duration, fee, seats, rating, applicants, intake).
- **Course detail page**: reads `?slug=` with `URLSearchParams`, fills the page from the shared catalogue, updates the page title, and links to admissions with the course pre-selected.
- **Forms**: custom validation on submit and while typing, inline error messages, `aria-invalid`, focus on the first invalid field, character counter, clear-form button and a success card with a reference number.
- **Testimonials**: a three-card testimonial section on the home page with student quotes and roles.
- **FAQ accordion**: the contact page FAQ uses styled `<details>` elements with a plus/minus indicator.
- **Newsletter**: a subscription form in the footer validates the email and stores subscribers in `localStorage`. A toast confirms the subscription.
- **Toast notifications**: small pop-up messages confirm save, subscribe and form success actions.
- **Animated counters**: the home page stats count up when they scroll into view.
- **Back to top**: a floating button appears after scrolling and returns to the top smoothly.
- **Builds DOM safely**: every card and list item is created with `createElement()` and `textContent` — no `innerHTML`. Card buttons use event delegation.
- **No libraries, no build step**: plain HTML, CSS and JavaScript files. No inline styles and no inline scripts.

> **Note:** The forms are demos. They validate input in the browser and do not send data to a server. Northfield Tech, its address, phone number and email address are fictional.

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, custom properties, media queries)
- JavaScript (ES6+, DOM APIs, events, `localStorage`, JSON, `URLSearchParams`)
- Git and GitHub
- GitHub Pages

## Folder Structure

```text
northfield-tech/
├── index.html                  Home page
├── courses.html                Course catalogue
├── course.html                 Course detail page (?slug=)
├── admissions.html             Steps, application form and fee table
├── contact.html                Contact details, form and FAQ
├── css/
│   ├── base.css                Shared tokens, header/nav, footer, buttons, forms, cards, tables
│   ├── home.css                Home page only
│   ├── courses.css             Course catalogue only
│   ├── course.css              Course detail page only
│   ├── admissions.css          Admissions page only
│   └── contact.css             Contact page only
├── js/
│   ├── data.js                 Course catalogue, saved-course store, shared card builder
│   ├── site.js                 Mobile menu button
│   ├── home.js                 Featured course cards
│   ├── courses.js              Search, filters, sorting, saved shortlist
│   ├── course.js               Course detail page
│   ├── admissions.js           Application form validation
│   └── contact.js              Contact form validation
├── images/
│   ├── campus.jpg
│   └── library.jpg
├── screenshots/                13 JPEG screenshots (desktop, tablet, mobile)
├── docs/
│   ├── task1-project-plan.md   Task 1 — Final Project Planning
│   ├── task5-presentation-report.md  Task 5 — Presentation Report (300–400 words)
│   └── task6-reflection.md     Task 6 — Final Reflection (150–200 words)
├── .nojekyll                   Tells GitHub Pages to serve files as they are
└── README.md                   This file
```

## Run Locally

1. Download or unzip the project folder.
2. Double-click `index.html`, or right-click it and choose **Open with** your browser.
3. Use the top navigation to move between pages. Every page also links to the others from the footer.

No server, no installation and no internet connection are needed. The project works from `file://` and from any static host.

## Screenshots

All screenshots were captured in Microsoft Edge (headless) as full-page JPEGs.

| Desktop (1280px) | Tablet (768px) | Mobile (390px) |
|---|---|---|
| `desktop-home.jpg` | `tablet-home.jpg` | `mobile-home.jpg`, `mobile-menu-open.jpg` |
| `desktop-courses.jpg` | `tablet-courses.jpg` | `mobile-courses.jpg` |
| `desktop-course-detail.jpg` | | `mobile-course-detail.jpg` |
| `desktop-admissions.jpg` | | `mobile-admissions.jpg` |
| `desktop-contact.jpg` | | `mobile-contact.jpg` |

## Git Workflow

The repository history is split into small commits, one per feature:

1. Initial commit: project folders, shared stylesheet and images
2. Add course data module and shared navigation script
3. Build home page with hero, highlights and featured courses
4. Build course catalogue with search, filters, sorting and saved courses
5. Add dynamic course detail page
6. Add admissions page with fee table and validated application form
7. Add contact page with validated form and FAQ
8. Add planning documents, report, reflection and README
9. Add screenshots
10. Use the real repository and live website links

## Publish with GitHub Pages

1. Create a new **public** repository named `northfield-tech` on GitHub.
2. In the project folder, connect the remote and push the `main` branch:

   ```bash
   git remote add origin https://github.com/Sann123-hub/northfield-tech.git
   git push -u origin main
   ```

   Or, with the GitHub CLI installed and logged in:

   ```bash
   gh auth login
   gh repo create northfield-tech --public --source=. --remote=origin --push
   ```

3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then click **Save**.
5. Wait about one minute. The site is live at `https://sann123-hub.github.io/northfield-tech/`. The `.nojekyll` file at the root tells GitHub Pages to serve the files without running Jekyll.

## Testing

- Every page and script was tested in headless Microsoft Edge: navigation, mobile menu, catalogue search and filters, all sort orders, saved courses after reload, detail page with valid, missing and unknown slugs, both forms with empty and invalid input, FAQ toggle and the full click-through journey from the catalogue to admissions.
- Layout was checked for horizontal overflow at 1280px, 768px and 390px wide on all five pages. The fee table scrolls inside its own wrapper on small screens.

---

Fictional institute for coursework. Final project by San — Web Development Internship, Week 4.
