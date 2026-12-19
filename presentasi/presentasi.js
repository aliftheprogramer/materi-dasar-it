(() => {
  "use strict";

  const player = document.querySelector("[data-player]");
  const slides = [...document.querySelectorAll(".slide")];
  const links = [...document.querySelectorAll(".outline a")];
  const previous = document.querySelector("[data-prev]");
  const next = document.querySelector("[data-next]");
  const start = document.querySelector("[data-start]");
  const fullscreen = document.querySelector("[data-fullscreen]");
  const fullscreenExit = document.querySelector("[data-fullscreen-exit]");
  const fullscreenLabel = document.querySelector("[data-fullscreen-label]");
  const count = document.querySelector("[data-count]");
  const progress = document.querySelector("[data-progress]");
  let current = 0;

  function show(index, focus = false) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
      if (slide.hidden) links[position].removeAttribute("aria-current");
      else links[position].setAttribute("aria-current", "step");
    });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    count.textContent = `Slide ${current + 1} / ${slides.length}`;
    progress.style.width = `${((current + 1) / slides.length) * 100}%`;
    if (focus) {
      const slide = slides[current];
      slide.querySelector("h2").focus({ preventScroll: true });
      const top = slide.getBoundingClientRect().top;
      if (top < 0 || top > innerHeight) slide.scrollIntoView({ block: "start" });
    }
  }

  function readHash(focus = false) {
    const index = slides.findIndex((slide) => `#${slide.id}` === location.hash);
    show(index, focus);
  }

  function goTo(index) {
    if (index < 0 || index >= slides.length || index === current) return;
    history.pushState(null, "", `#${slides[index].id}`);
    show(index, true);
  }

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (index === current) show(index, true);
      else goTo(index);
    });
  });
  previous.addEventListener("click", () => goTo(current - 1));
  next.addEventListener("click", () => goTo(current + 1));
  start.addEventListener("click", () => goTo(1));
  window.addEventListener("hashchange", () => readHash(true));

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest("input, select, textarea, [contenteditable]")) return;

    let index;
    switch (event.key) {
      case "ArrowRight":
      case "PageDown": index = current + 1; break;
      case "ArrowLeft":
      case "PageUp": index = current - 1; break;
      case "Home": index = 0; break;
      case "End": index = slides.length - 1; break;
      default: return;
    }
    event.preventDefault();
    goTo(index);
  });

  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", async () => {
      try {
        await player.requestFullscreen();
      } catch {
        fullscreenLabel.textContent = "Layar penuh tidak tersedia";
      }
    });
    fullscreenExit.addEventListener("click", () => document.exitFullscreen());
    document.addEventListener("fullscreenchange", () => {
      if (document.fullscreenElement === player) {
        slides[current].querySelector("h2").focus({ preventScroll: true });
      } else {
        fullscreen.focus({ preventScroll: true });
      }
    });
  }

  readHash();
  document.querySelector("[data-toolbar]").hidden = false;
  document.querySelector("[data-keyboard]").hidden = false;
  start.hidden = false;
})();
