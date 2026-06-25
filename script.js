/* =============================================
   CLUB ACTIVO — SCRIPT.JS
   Vanilla JS ES6+ · Sin frameworks
   ============================================= */

'use strict';

/* =============================================
   DATA
   ============================================= */

/** @typedef {{ id: number, name: string, category: string, day: string, time: string, instructor: string, slots: number }} Activity */

/** @type {Activity[]} */
const ACTIVITIES = [
  { id: 1,  name: "Boxeo",               category: "combate",   day: "lunes",     time: "08:00", instructor: "Prof. García",    slots: 12 },
  { id: 2,  name: "Boxeo",               category: "combate",   day: "miércoles", time: "18:00", instructor: "Prof. García",    slots: 12 },
  { id: 3,  name: "Boxeo",               category: "combate",   day: "viernes",   time: "07:30", instructor: "Prof. García",    slots: 10 },
  { id: 4,  name: "Pilates",             category: "bienestar", day: "martes",    time: "09:00", instructor: "Prof. López",     slots: 8  },
  { id: 5,  name: "Pilates",             category: "bienestar", day: "jueves",    time: "10:00", instructor: "Prof. López",     slots: 8  },
  { id: 6,  name: "Pilates",             category: "bienestar", day: "sábado",    time: "10:30", instructor: "Prof. López",     slots: 8  },
  { id: 7,  name: "Piscina Adultos",     category: "acuatica",  day: "lunes",     time: "07:00", instructor: "Prof. Martínez",  slots: 20 },
  { id: 8,  name: "Piscina Adultos",     category: "acuatica",  day: "miércoles", time: "07:00", instructor: "Prof. Martínez",  slots: 20 },
  { id: 9,  name: "Piscina Adultos",     category: "acuatica",  day: "viernes",   time: "07:00", instructor: "Prof. Martínez",  slots: 20 },
  { id: 10, name: "Piscina Infantil",    category: "acuatica",  day: "martes",    time: "15:00", instructor: "Prof. Martínez",  slots: 15 },
  { id: 11, name: "Piscina Infantil",    category: "acuatica",  day: "sábado",    time: "09:00", instructor: "Prof. Martínez",  slots: 15 },
  { id: 12, name: "Funcional",           category: "fitness",   day: "lunes",     time: "06:30", instructor: "Prof. Rodríguez", slots: 18 },
  { id: 13, name: "Funcional",           category: "fitness",   day: "miércoles", time: "18:00", instructor: "Prof. Rodríguez", slots: 18 },
  { id: 14, name: "Funcional",           category: "fitness",   day: "viernes",   time: "07:00", instructor: "Prof. Rodríguez", slots: 18 },
  { id: 15, name: "Taekwondo",           category: "combate",   day: "martes",    time: "16:00", instructor: "Prof. Kim",       slots: 10 },
  { id: 16, name: "Taekwondo",           category: "combate",   day: "jueves",    time: "16:00", instructor: "Prof. Kim",       slots: 10 },
  { id: 17, name: "Taekwondo",           category: "combate",   day: "sábado",    time: "10:00", instructor: "Prof. Kim",       slots: 12 },
  { id: 18, name: "Acrobacias en Telas", category: "artistico", day: "martes",    time: "15:00", instructor: "Prof. Vega",      slots: 6  },
  { id: 19, name: "Acrobacias en Telas", category: "artistico", day: "viernes",   time: "17:00", instructor: "Prof. Vega",      slots: 6  },
  { id: 20, name: "Ciclismo Indoor",     category: "fitness",   day: "lunes",     time: "06:00", instructor: "Prof. Torres",    slots: 18 },
  { id: 21, name: "Ciclismo Indoor",     category: "fitness",   day: "miércoles", time: "07:00", instructor: "Prof. Torres",    slots: 18 },
  { id: 22, name: "Ciclismo Indoor",     category: "fitness",   day: "sábado",    time: "08:00", instructor: "Prof. Torres",    slots: 18 },
  { id: 23, name: "Vóley",              category: "deportes",  day: "martes",    time: "19:00", instructor: "Prof. Suárez",    slots: 14 },
  { id: 24, name: "Vóley",              category: "deportes",  day: "jueves",    time: "19:00", instructor: "Prof. Suárez",    slots: 14 },
  { id: 25, name: "GAP",                category: "bienestar", day: "miércoles", time: "09:00", instructor: "Prof. Castro",    slots: 12 },
  { id: 26, name: "GAP",                category: "bienestar", day: "viernes",   time: "10:00", instructor: "Prof. Castro",    slots: 12 },
  { id: 27, name: "GAP",                category: "bienestar", day: "sábado",    time: "09:30", instructor: "Prof. Castro",    slots: 12 },
  { id: 28, name: "Sala de Aparatos",   category: "fitness",   day: "lunes",     time: "06:00", instructor: "Acceso Libre",    slots: 30 },
  { id: 29, name: "Sala de Aparatos",   category: "fitness",   day: "miércoles", time: "06:00", instructor: "Acceso Libre",    slots: 30 },
  { id: 30, name: "Sala de Aparatos",   category: "fitness",   day: "viernes",   time: "06:00", instructor: "Acceso Libre",    slots: 30 },
];

const CATEGORY_LABELS = {
  fitness:   "Fitness",
  combate:   "Artes Marciales",
  acuatica:  "Acuática",
  bienestar: "Bienestar",
  artistico: "Artístico",
  deportes:  "Deportes",
};

const DAY_ORDER = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

const BLOG_POSTS = [
  {
    id: 1,
    title: "Nueva Temporada de Boxeo: Inscripciones Abiertas",
    excerpt: "El equipo del Prof. García prepara la mejor temporada de la historia. Cupos limitados — anotate antes del 30 de enero y recibí el primer mes bonificado.",
    tag: "Actividades",
    date: "15 Ene 2025",
    datetime: "2025-01-15",
    img: "https://placehold.co/560x300/201f1e/e52a21?text=Boxeo+2025",
  },
  {
    id: 2,
    title: "Día de Oxígeno: Jornada de Puertas Abiertas",
    excerpt: "Este sábado abrimos las puertas para que toda tu familia conozca el club. Clases de muestra, sorteos y actividades gratuitas para chicos y grandes.",
    tag: "Eventos",
    date: "10 Ene 2025",
    datetime: "2025-01-10",
    img: "https://placehold.co/560x300/201f1e/e52a21?text=Día+de+Oxígeno",
  },
  {
    id: 3,
    title: "Remodelación de la Piscina: Todo lo que Tenés que Saber",
    excerpt: "Finalizamos la refacción completa de las piletas. Nuevos vestuarios, temperatura regulada y acceso renovado para socios de todas las categorías.",
    tag: "Novedades",
    date: "5 Ene 2025",
    datetime: "2025-01-05",
    img: "https://placehold.co/560x300/201f1e/e52a21?text=Piscina+Renovada",
  },
];

/* =============================================
   DOM REFERENCES
   ============================================= */
const header       = document.getElementById("header");
const navToggle    = document.getElementById("navToggle");
const navMenu      = document.getElementById("navMenu");
const navLinks     = navMenu.querySelectorAll(".nav__link");
const filterCat    = document.getElementById("filterCategory");
const filterDay    = document.getElementById("filterDay");
const resetBtn     = document.getElementById("resetFilters");
const resetEmpty   = document.getElementById("resetEmpty");
const activGrid    = document.getElementById("activitiesGrid");
const emptyState   = document.getElementById("emptyState");
const blogGrid     = document.getElementById("blogGrid");

/* =============================================
   MOBILE NAV — HAMBURGER MENU
   ============================================= */

/**
 * Toggles the mobile navigation open/closed.
 * @param {boolean} [force] - Force open (true) or closed (false). Omit to toggle.
 */
function setMenuOpen(force) {
  const willOpen = force !== undefined ? force : !navMenu.classList.contains("is-open");

  navMenu.classList.toggle("is-open", willOpen);
  navToggle.classList.toggle("is-active", willOpen);
  navToggle.setAttribute("aria-expanded", String(willOpen));

  // Prevent body scroll while menu is open
  document.body.style.overflow = willOpen ? "hidden" : "";
}

navToggle.addEventListener("click", () => setMenuOpen());

// Close when a nav link is clicked (smooth scroll destination)
navLinks.forEach(link => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("is-open")) {
    setMenuOpen(false);
    navToggle.focus();
  }
});

// Close if viewport exceeds mobile breakpoint (e.g., window resized)
const desktopMq = window.matchMedia("(min-width: 768px)");
desktopMq.addEventListener("change", (e) => {
  if (e.matches) setMenuOpen(false);
});

/* =============================================
   HEADER — SCROLL BEHAVIOR
   ============================================= */
function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 60);
}

window.addEventListener("scroll", updateHeader, { passive: true });

/* =============================================
   ACTIVITIES — HELPERS
   ============================================= */

/**
 * Sort activities by day order, then alphabetically by time.
 * @param {Activity[]} list
 * @returns {Activity[]}
 */
function sortActivities(list) {
  return [...list].sort((a, b) => {
    const dayDiff = DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day);
    if (dayDiff !== 0) return dayDiff;
    return a.time.localeCompare(b.time);
  });
}

/**
 * Build a single activity card DOM element.
 * @param {Activity} act
 * @returns {HTMLElement}
 */
function buildActivityCard(act) {
  const article = document.createElement("article");
  article.className = `activity-card cat-${act.category} reveal`;
  article.setAttribute("aria-label", `${act.name} — ${act.day} ${act.time}`);

  article.innerHTML = `
    <div class="activity-card__time-block">
      <span class="activity-card__time">${act.time}</span>
      <span class="activity-card__day">${capitalize(act.day)}</span>
    </div>
    <div class="activity-card__info">
      <div class="activity-card__name">${act.name}</div>
      <div class="activity-card__instructor">${act.instructor}</div>
    </div>
    <div class="activity-card__meta">
      <span class="activity-card__badge">${CATEGORY_LABELS[act.category]}</span>
      <span class="activity-card__slots">${act.slots} cupos</span>
    </div>
  `;

  return article;
}

/* =============================================
   ACTIVITIES — RENDER
   ============================================= */

/**
 * Render a list of activities into the grid.
 * Shows empty state if list is empty.
 * @param {Activity[]} list
 */
function renderActivities(list) {
  activGrid.innerHTML = "";

  if (list.length === 0) {
    activGrid.hidden = true;
    emptyState.hidden = false;
    return;
  }

  activGrid.hidden = false;
  emptyState.hidden = true;

  const sorted   = sortActivities(list);
  const fragment = document.createDocumentFragment();

  sorted.forEach(act => fragment.appendChild(buildActivityCard(act)));
  activGrid.appendChild(fragment);

  // Trigger reveal animation for newly added cards
  scheduleReveal(activGrid.querySelectorAll(".reveal"));
}

/* =============================================
   ACTIVITIES — FILTER
   ============================================= */

/**
 * Read current filter values and re-render.
 */
function applyFilters() {
  const cat = filterCat.value;
  const day = filterDay.value;

  const filtered = ACTIVITIES.filter(act => {
    const matchCat = cat === "all" || act.category === cat;
    const matchDay = day === "all" || act.day === day;
    return matchCat && matchDay;
  });

  renderActivities(filtered);
}

/**
 * Reset both selects to "all" and re-render the full list.
 */
function resetFilters() {
  filterCat.value = "all";
  filterDay.value = "all";
  renderActivities(ACTIVITIES);
}

filterCat.addEventListener("change", applyFilters);
filterDay.addEventListener("change", applyFilters);
resetBtn.addEventListener("click", resetFilters);
resetEmpty.addEventListener("click", resetFilters);

/* =============================================
   BLOG — RENDER
   ============================================= */

/**
 * Build a single blog post card DOM element.
 * @param {{ id: number, title: string, excerpt: string, tag: string, date: string, datetime: string, img: string }} post
 * @returns {HTMLElement}
 */
function buildBlogCard(post) {
  const article = document.createElement("article");
  article.className = "blog-card reveal";

  article.innerHTML = `
    <div class="blog-card__img-wrapper">
      <img class="blog-card__img"
           src="${post.img}"
           alt="${escapeHtml(post.title)}"
           loading="lazy"
           width="560"
           height="300">
    </div>
    <div class="blog-card__content">
      <div class="blog-card__meta">
        <span class="blog-card__tag">${post.tag}</span>
        <time class="blog-card__date" datetime="${post.datetime}">${post.date}</time>
      </div>
      <h3 class="blog-card__title">${post.title}</h3>
      <p class="blog-card__excerpt">${post.excerpt}</p>
      <a href="#" class="blog-card__link" aria-label="Leer: ${escapeHtml(post.title)}">Leer más</a>
    </div>
  `;

  return article;
}

/**
 * Render all blog posts into #blogGrid.
 */
function renderBlog() {
  const fragment = document.createDocumentFragment();
  BLOG_POSTS.forEach(post => fragment.appendChild(buildBlogCard(post)));
  blogGrid.appendChild(fragment);
}

/* =============================================
   SCROLL REVEAL — INTERSECTION OBSERVER
   ============================================= */
let revealObserver = null;

/**
 * Creates (or reuses) the IntersectionObserver and observes given elements.
 * @param {NodeList|Element[]} elements
 */
function scheduleReveal(elements) {
  // Respect reduced-motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(el => el.classList.add("is-revealed"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;

          // Stagger delay for groups of cards
          const delay = Math.min(i * 55, 350);
          setTimeout(() => {
            entry.target.classList.add("is-revealed");
          }, delay);

          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
  }

  elements.forEach(el => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });
}

/**
 * Initialize scroll reveal for static elements (not dynamically rendered ones).
 */
function initStaticReveal() {
  const staticTargets = document.querySelectorAll(
    ".gallery-item, .event-card, .stat, .section__header"
  );
  scheduleReveal(staticTargets);
}

/* =============================================
   SMOOTH ACTIVE NAV LINK
   ============================================= */

/**
 * Highlights the nav link corresponding to the visible section.
 */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id], footer[id]");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute("href").replace("#", "");
          link.classList.toggle("is-active", href === id);
        });
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => sectionObserver.observe(s));
}

/* =============================================
   UTILITIES
   ============================================= */

/**
 * Capitalize first letter of a string.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Escape HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
  return str.replace(/[&<>"']/g, m => map[m]);
}

/* =============================================
   INIT
   ============================================= */
function init() {
  // 1. Render dynamic content
  renderActivities(ACTIVITIES);
  renderBlog();

  // 2. Set initial header state (in case page is loaded mid-scroll)
  updateHeader();

  // 3. Set up intersection observers after first paint
  requestAnimationFrame(() => {
    initStaticReveal();
    initActiveNav();
  });
}

document.addEventListener("DOMContentLoaded", init);
