/**
 * Shared scroll-snap strip driver — one script for every [data-carousel] on the
 * page (the photo gallery and the testimonials strip both render the same
 * data-attribute chrome). Imported from each component's <script>; Astro
 * bundles and dedupes it, so the listeners attach exactly once per page.
 */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  for (const carousel of document.querySelectorAll<HTMLElement>("[data-carousel]")) {
    // Each component that renders a strip imports this module, and Astro emits
    // one bundle per importer — on a page with both strips it executes twice.
    // Mark what's wired so the second pass is a no-op instead of a double-bind.
    if (carousel.dataset.carouselInit) continue;
    carousel.dataset.carouselInit = "true";

    const track = carousel.querySelector<HTMLElement>("[data-carousel-track]");
    const slides = Array.from(carousel.querySelectorAll<HTMLElement>("[data-carousel-slide]"));
    const previous = carousel.querySelector<HTMLButtonElement>("[data-carousel-prev]");
    const next = carousel.querySelector<HTMLButtonElement>("[data-carousel-next]");
    const current = carousel.querySelector<HTMLElement>("[data-carousel-current]");
    const progress = carousel.querySelector<HTMLElement>("[data-carousel-progress]");

    if (!track || slides.length < 2) continue;

    /** The slide whose centre sits closest to the centre of the viewport strip. */
    const activeIndex = () => {
      const middle = track.getBoundingClientRect().left + track.clientWidth / 2;
      let closest = 0;
      let smallest = Infinity;

      slides.forEach((slide, index) => {
        const box = slide.getBoundingClientRect();
        const distance = Math.abs(box.left + box.width / 2 - middle);
        if (distance < smallest) {
          smallest = distance;
          closest = index;
        }
      });

      return closest;
    };

    const go = (index: number) => {
      const target = slides[Math.max(0, Math.min(slides.length - 1, index))];
      target?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    };

    const sync = () => {
      const index = activeIndex();

      if (current) current.textContent = String(index + 1).padStart(2, "0");
      if (progress) progress.style.width = `${((index + 1) / slides.length) * 100}%`;

      // Ends are read off the scroll offset, not the index: with three slides in
      // view the last one can never reach the centre, so an index test would
      // leave "next" enabled at the end of the strip. `scrollLeft` runs negative
      // in RTL, hence the abs().
      const offset = Math.abs(track.scrollLeft);
      if (previous) previous.disabled = offset <= 2;
      if (next) next.disabled = offset + track.clientWidth >= track.scrollWidth - 2;
    };

    previous?.addEventListener("click", () => go(activeIndex() - 1));
    next?.addEventListener("click", () => go(activeIndex() + 1));

    let frame = 0;
    track.addEventListener(
      "scroll",
      () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(sync);
      },
      { passive: true },
    );

    window.addEventListener("resize", sync, { passive: true });
    sync();
  }
