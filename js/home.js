// Home-page interactions: restrained pointer tilt, disabled for touch and reduced motion.
document.addEventListener("DOMContentLoaded", () => {
  const art = document.querySelector(".hero-art");
  const card = document.querySelector(".float-card--main");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!art || !card || reduceMotion || !finePointer) return;

  art.addEventListener("pointermove", (event) => {
    const bounds = art.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty("--pointer-x", (x * 3).toFixed(2) + "deg");
    card.style.setProperty("--pointer-y", (y * -3).toFixed(2) + "deg");
    card.style.animationPlayState = "paused";
    card.style.transform = `translate3d(${x * 5}px, ${y * 5}px, 0) rotate(${-7 + x * 3}deg) rotateX(${y * -3}deg)`;
  });

  art.addEventListener("pointerleave", () => {
    card.style.removeProperty("transform");
    card.style.animationPlayState = "running";
  });
});