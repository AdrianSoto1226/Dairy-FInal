(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) return;

  const textTargets = document.querySelectorAll(
    "main h1, main h2, main h3, main p, main li, main .button, main .operation-tags span"
  );
  const boxTargets = document.querySelectorAll(
    "main .info-card, main .team-card, main .team-photo-tip, main .snapshot-card, " +
    "main .environment-card, main .mission-panel, main .goal-card, main .herd-panel, " +
    "main .management-note, main .calendar-placeholder, main .risk-placeholder, " +
    "main .integration-grid article, main .local-setting-banner, main .closing-grid > div, " +
    "main .hero-note"
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.08 });

  textTargets.forEach((target) => {
    target.classList.add("scroll-reveal");
    observer.observe(target);
  });

  boxTargets.forEach((target) => {
    target.classList.add("scroll-reveal-box");
    observer.observe(target);
  });
})();
