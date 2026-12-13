import { URLS } from "../../URL.js";

const DEFAULT_ICON_URL =
  "https://raw.githubusercontent.com/bianca2811/bianca2811/e9cd4ac21e6b084fe53152e7abb01d53954cd569/IMG/Icon.jpg";

function toRawGitHubUrl(url) {
  if (typeof url !== "string") return url;
  return url
    .replace(
      "https://github.com/bianca2811/bianca2811/blob/",
      "https://raw.githubusercontent.com/bianca2811/bianca2811/"
    )
    .replace(/\?raw=1$/, "");
}

function applyFavicon() {
  const rawUrl = toRawGitHubUrl(URLS?.imagenes?.icon) || DEFAULT_ICON_URL;
  let link = document.querySelector("link[rel~='icon']");

  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }

  link.type = "image/jpeg";
  link.href = rawUrl;
}

export function initHeader() {
  applyFavicon();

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
