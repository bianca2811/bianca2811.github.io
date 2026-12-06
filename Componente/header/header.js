export function initHeader() {
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const navMenu = document.querySelector("[data-mobile-nav]");

  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
      const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isExpanded));
      navMenu.classList.toggle("hidden");
    });
  }

  const currentPath = decodeURIComponent(window.location.pathname).split("/").pop();
  document.querySelectorAll("header nav a").forEach((link) => {
    const hrefFile = decodeURIComponent(link.getAttribute("href") || "").split("/").pop();
    if (hrefFile && hrefFile === currentPath) {
      link.setAttribute("aria-current", "page");
    }
  });
}