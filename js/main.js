const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 })
  : null;

document.querySelectorAll(
  ".hero-role, .hero h1, .hero-copy, .hero-actions, .section-heading, " +
  ".profile-summary p, .project-image, .project-content, " +
  ".formation-grid > .eyebrow, .formation-grid h2, .formation-grid p, " +
  ".contact-box > div, .contact-box > a"
).forEach((element) => element.classList.add("reveal"));

document.querySelectorAll(".reveal").forEach((element) => {
  if (revealObserver) {
    revealObserver.observe(element);
  } else {
    element.classList.add("is-visible");
  }
});

const navToggle = document.querySelector(".nav-toggle");
const portfolioNav = document.querySelector("#portfolio-nav");
const sectionLinks = document.querySelectorAll('#portfolio-nav a[href^="#"]');
const pageSections = document.querySelectorAll("main section[id]");
const scrollProgress = document.querySelector(".scroll-progress");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${entry.target.id}`) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  });
}, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });

pageSections.forEach((section) => sectionObserver.observe(section));

let progressFrame = 0;
const updateScrollProgress = () => {
  if (!scrollProgress) return;
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
  progressFrame = 0;
};

window.addEventListener("scroll", () => {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(updateScrollProgress);
}, { passive: true });

updateScrollProgress();

const cursorAura = document.querySelector(".cursor-aura");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (cursorAura && finePointer && !reducedMotion) {
  document.addEventListener("pointermove", (event) => {
    cursorAura.style.setProperty("--cursor-x", `${event.clientX}px`);
    cursorAura.style.setProperty("--cursor-y", `${event.clientY}px`);
    cursorAura.classList.add("is-visible");
  }, { passive: true });

  document.addEventListener("pointerover", (event) => {
    const target = event.target instanceof Element && event.target.closest("a, button, .project-card");
    cursorAura.classList.toggle("is-over-target", Boolean(target));
  });

  document.addEventListener("pointerleave", () => {
    cursorAura.classList.remove("is-visible", "is-over-target");
  });
}

if (navToggle && portfolioNav) {
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    navToggle.setAttribute("aria-label", isExpanded ? "Abrir menú de navegación" : "Cerrar menú de navegación");
    portfolioNav.classList.toggle("is-open", !isExpanded);
  });

  portfolioNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menú de navegación");
      portfolioNav.classList.remove("is-open");
    });
  });
}


