// -------------------------------------------------------------
// Utility: helper to select multiple elements
// -------------------------------------------------------------
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

// -------------------------------------------------------------
// Navigation: mobile toggle + close on link interaction
// -------------------------------------------------------------
const nav = document.getElementById("primary-nav");
const toggle = document.getElementById("nav-toggle");
const body = document.body;

const toggleNav = () => {
  nav.classList.toggle("open");
  const isOpen = nav.classList.contains("open");
  toggle.setAttribute("aria-expanded", isOpen);
  body.classList.toggle("nav-open", isOpen);
};

toggle.addEventListener("click", toggleNav);
$$(".nav a").forEach((link) =>
  link.addEventListener("click", () => {
    if (nav.classList.contains("open")) {
      toggleNav();
    }
  })
);

// -------------------------------------------------------------
// Brand: return to the top of the homepage
// -------------------------------------------------------------
const brand = document.querySelector(".brand");
if (brand) {
  brand.addEventListener("click", (event) => {
    const destination = new URL(brand.href, window.location.href);
    const normalize = (path) =>
      path.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";
    if (normalize(destination.pathname) !== normalize(window.location.pathname)) {
      return;
    }
    event.preventDefault();
    history.pushState(null, "", `${destination.pathname}${destination.search}#top`);
    window.scrollTo(0, 0);
  });
}

// -------------------------------------------------------------
// Animation: fade elements in on scroll
// -------------------------------------------------------------
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

$$("[data-animate]").forEach((el) => observer.observe(el));

// -------------------------------------------------------------
// Footer: dynamic year
// -------------------------------------------------------------
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

