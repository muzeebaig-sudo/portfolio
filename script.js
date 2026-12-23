document.querySelectorAll(".skills-grid, .services-grid").forEach((grid) => {
  grid.querySelectorAll(".skill-card, .service-card").forEach((card, i) => {
    card.classList.add("reveal");
    card.style.transitionDelay = i * 0.15 + "s";
  });
});
document.querySelectorAll(".project-card").forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.15}s`;
});










const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((el) => observer.observe(el));