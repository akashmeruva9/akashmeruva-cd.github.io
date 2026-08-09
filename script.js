// ================================
// Mobile Navigation
// ================================

const header = document.querySelector(".site-header");
const menuBtn = document.querySelector(".menu-btn");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    header.classList.toggle("menu-open");

    if (header.classList.contains("menu-open")) {
      menuBtn.textContent = "×";
    } else {
      menuBtn.textContent = "☰";
    }
  });
}


// ================================
// Close Mobile Menu
// When a navigation link is clicked
// ================================

document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");

    if (menuBtn) {
      menuBtn.textContent = "☰";
    }
  });
});


// ================================
// Scroll Reveal Animation
// ================================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Stop observing after animation
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);


// Elements that should animate
const revealElements = document.querySelectorAll(
  ".timeline-item, .win-card, .education-card, .project-card, .split-section"
);


// Add reveal class and observe
revealElements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});


// ================================
// Smooth Scroll
// ================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// ================================
// Header Background on Scroll
// ================================

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


// ================================
// Typing Effect for Hero
// ================================

const heroText = document.querySelector(".hero-copy");

if (heroText) {
  heroText.style.opacity = "0";

  setTimeout(() => {
    heroText.style.transition = "opacity 1s ease";
    heroText.style.opacity = "1";
  }, 400);
}


// ================================
// Current Year in Footer
// ================================

const footer = document.querySelector("footer");

if (footer) {
  const year = new Date().getFullYear();

  footer.innerHTML = `
    <span>© ${year} Akash Meruva</span>
    <span>Designed & built with intent.</span>
  `;
}