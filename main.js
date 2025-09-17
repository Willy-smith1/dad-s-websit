// Toggle navigation menu (mobile)
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Scroll to top button
const scrollToTopBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animate on scroll using ScrollReveal
ScrollReveal().reveal(".section__header", {
  delay: 200,
  origin: "bottom",
  distance: "30px",
  duration: 800,
  reset: false,
});

ScrollReveal().reveal(
  ".section__description, .btn, .header__image img, .about__img",
  {
    delay: 400,
    origin: "bottom",
    distance: "30px",
    duration: 1000,
    reset: false,
  }
);

// Reveal each service card one after another
ScrollReveal().reveal(".service__card", {
  delay: 200,
  origin: "bottom",
  distance: "40px",
  duration: 800,
  interval: 200, // sequential reveal
  reset: false,
});

// Reveal each experience card one after another
ScrollReveal().reveal(".experience__card", {
  delay: 200,
  origin: "bottom",
  distance: "40px",
  duration: 800,
  interval: 200,
  reset: false,
});
