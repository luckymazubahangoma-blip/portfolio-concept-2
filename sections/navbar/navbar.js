// Navbar behaviour is delegated so it also works after the HTML fragment is injected.
document.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-nav-toggle]");
  if (!toggle) {
    if (!event.target.closest(".primary-navigation")) {
      document.querySelector(".primary-navigation")?.classList.remove("is-open");
      document.querySelector("[data-nav-toggle]")?.setAttribute("aria-expanded", "false");
    }
    return;
  }

  const navigation = document.getElementById(toggle.getAttribute("aria-controls"));
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation?.classList.toggle("is-open", !isOpen);
});