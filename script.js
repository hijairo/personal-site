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
// In-page links: scroll without leaving a hash in the address bar
// -------------------------------------------------------------
const inPageHashes = new Set(["#top", "#portfolio", "#contact"]);

const normalizePath = (path) =>
  path.replace(/\/index\.html$/, "").replace(/\/$/, "") || "/";

const scrollToInPageTarget = (hash) => {
  if (hash === "#top") {
    window.scrollTo(0, 0);
    return;
  }
  const section = document.getElementById(hash.slice(1));
  if (section) {
    section.scrollIntoView();
  }
};

const clearHash = () => {
  history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}`
  );
};

$$("a[href]").forEach((link) => {
  const destination = new URL(link.href, window.location.href);
  if (!inPageHashes.has(destination.hash)) {
    return;
  }
  link.addEventListener("click", (event) => {
    if (normalizePath(destination.pathname) !== normalizePath(window.location.pathname)) {
      return;
    }
    event.preventDefault();
    scrollToInPageTarget(destination.hash);
    history.replaceState(
      null,
      "",
      `${destination.pathname}${destination.search}`
    );
  });
});

const settleInPageHash = () => {
  if (!inPageHashes.has(window.location.hash)) {
    return;
  }
  scrollToInPageTarget(window.location.hash);
  clearHash();
};

settleInPageHash();
window.addEventListener("load", settleInPageHash);
window.addEventListener("hashchange", settleInPageHash);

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

