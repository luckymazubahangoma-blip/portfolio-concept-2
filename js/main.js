// Shared page shell: load the standalone navbar and footer fragments.
document.addEventListener("DOMContentLoaded", async () => {
  const fragments = [
    ["site-navbar", "sections/navbar/navbar.html"],
    ["site-footer", "sections/footer/footer.html"]
  ];

  await Promise.all(fragments.map(async ([targetId, path]) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Could not load ${path}`);
      target.innerHTML = await response.text();
      target.dispatchEvent(new CustomEvent("fragment:loaded", { bubbles: true }));
    } catch (error) {
      console.error(error);
    }
  }));
});