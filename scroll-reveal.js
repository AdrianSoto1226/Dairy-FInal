(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    "main h1, main h2, main h3, main p, main li, main .button, main .operation-tags span"
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.1 });

  targets.forEach((target) => {
    target.classList.add("scroll-reveal");
    observer.observe(target);
  });
})();
