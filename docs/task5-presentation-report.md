# Week 4 Final Project — Presentation Report

**Project:** Northfield Tech — Online Course Website  
**Student:** San  
**Internship:** Web Development Internship

## Project Overview

Northfield Tech is a fictional institute of technology. This project is a complete, responsive marketing and admissions website that helps students find a course and apply online. It has five pages: Home, Courses, Course Details, Admissions and Contact. Nine courses are offered across computing, business, design and engineering. Visitors can search and filter the catalogue, save a shortlist, read full course information and submit a demo application form.

## Technologies Used

Semantic HTML5, modern CSS (Flexbox, CSS Grid, custom properties and media queries) and plain JavaScript: DOM creation, event delegation, custom form validation and `localStorage` with JSON. HTML, CSS and JavaScript live in separate files. Git tracks the project in small commits, GitHub hosts the repository, and GitHub Pages serves the live website.

## Main Features

- A course catalogue with live search, category pills, a level filter and six sort orders.
- A saved-course shortlist stored in the browser and kept after a refresh.
- Dynamic detail pages that read a `?slug=` address and show modules, outcomes, fees and intake dates.
- Two validated forms with inline errors, a live character counter and a success card.
- A responsive layout with a fold-out mobile menu for small screens.

## Website Screenshots

![Desktop home page](../screenshots/desktop-home.jpg)
![Course catalogue](../screenshots/desktop-courses.jpg)
![Course detail page](../screenshots/desktop-course-detail.jpg)
![Application form](../screenshots/desktop-admissions.jpg)
![Mobile home page](../screenshots/mobile-home.jpg)

## GitHub Repository

https://github.com/YOUR-USERNAME/northfield-tech

## Live Website

https://YOUR-USERNAME.github.io/northfield-tech/

## Challenges Faced

Keeping one course list in sync across cards, detail pages and the fee table was the first challenge. Long tables could also push the page wider than a phone screen. Training myself to make small Git commits instead of one large final commit took practice.

## Solutions Implemented

The catalogue lives in one data file, so every page builds from the same source. Tables sit inside a scroll wrapper, so every page fits a 390px screen. Validation messages are written next to each field in plain language. Each feature was committed separately with a clear message, and the published site was checked at three screen widths.

## Future Improvements

Add a real back end for applications, a payment gateway for fees and a student login area. I would also add an online chat for admissions and more photographs.
