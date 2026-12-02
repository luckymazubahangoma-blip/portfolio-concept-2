// Keep the footer year current without requiring a build step.
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("fragment:loaded", (event) => {
    if (event.target.id !== "site-footer") return;
    const year = event.target.querySelector("[data-current-year]");
    if (year) year.textContent = new Date().getFullYear();
  });
});