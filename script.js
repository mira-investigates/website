// Reveal slides and highlight the active dot as the visitor scrolls.
(function () {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.slide-dots a');

  if (!slides.length) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        const index = Array.from(slides).indexOf(entry.target);
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
      }
    });
  }, { threshold: 0.5 });

  slides.forEach((slide) => revealObserver.observe(slide));

  // Make sure the first slide is visible immediately.
  slides[0].classList.add('is-visible');
})();
