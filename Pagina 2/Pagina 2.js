import { URLS } from "../URL.js";
import { initHeader } from "../Componente/header/header.js";
import { initFooter } from "../Componente/footer/footer.js";
import { initButtons } from "../Componente/botones/botones.js";
import { initModal } from "../Componente/modal/modal.js";
import { initToast } from "../Componente/toast/toast.js";
import { initSpiderTransition } from "../Componente/spiderTransition/spiderTransition.js";

function toRawGitHubUrl(url) {
  if (typeof url !== "string") return url;
  return url
    .replace(
      "https://github.com/bianca2811/bianca2811/blob/",
      "https://raw.githubusercontent.com/bianca2811/bianca2811/"
    )
    .replace(/\?raw=1$/, "");
}

function applyUrlsFromConfig() {
  const reconocimientos = URLS.Reconocimiento || URLS.reconocimiento || {};

  const iconImg = document.querySelector("[data-url-img='iconoPag2']");
  if (iconImg && URLS.imagenes?.iconoPag2) {
    iconImg.decoding = "async";
    iconImg.src = toRawGitHubUrl(URLS.imagenes.iconoPag2);
  }

  document.querySelectorAll("[data-url-cv]").forEach((link) => {
    const key = link.getAttribute("data-url-cv");
    if (key && URLS.cv?.[key]) {
      link.href = URLS.cv[key];
    }
  });

  const linkMap = {
    patenteUpn: reconocimientos.patenteUpn || URLS.certificados?.patenteUpn,
    istpSimonBolivar: reconocimientos.istpSimonBolivar || URLS.certificados?.istpSimonBolivar,
    teleperformance: URLS.constancia?.teleperformance,
    colegioPolitecnico: URLS.constancia?.colegioPolitecnico,
    github: URLS.contacto?.github,
  };

  Object.entries(linkMap).forEach(([key, url]) => {
    if (!url) return;
    document.querySelectorAll(`[data-url-href='${key}']`).forEach((el) => {
      el.href = url;
    });
  });
}

function updateAllProjectsCount() {
  const countEl = document.getElementById("all-projects-count");
  const totalProjects = document.querySelectorAll(".project-card").length;
  if (countEl) {
    countEl.textContent = String(totalProjects);
  }
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  updateAllProjectsCount();

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      updateAllProjectsCount();
      const category = btn.getAttribute("data-filter") || "all";

      buttons.forEach((b) => {
        b.setAttribute("aria-pressed", "false");
        b.classList.remove("filter-btn--active");
        b.classList.add("filter-btn--idle");
      });

      btn.setAttribute("aria-pressed", "true");
      btn.classList.remove("filter-btn--idle");
      btn.classList.add("filter-btn--active");

      cards.forEach((card) => {
        const cardCategory = card.getAttribute("data-category");
        if (category === "all" || cardCategory === category) {
          card.classList.remove("project-card--hidden");
        } else {
          card.classList.add("project-card--hidden");
        }
      });
    });
  });
}

const pagina2Modals = {
  cv: {
    eyebrow: "EXPEDIENTE CV // BIANCA ORIHUELA",
    title: "Perfil Profesional Ejecutivo",
    body: "Estudiante de 7mo ciclo de Ingeniería de Sistemas Computacionales (UPN) y Técnica en Electrónica Industrial (I.E.S.P. Simón Bolívar). Experiencia en desarrollo Fullstack, Frontend, diseño UI/UX, automatización industrial y soporte técnico. Contacto: valeria_28125@hotmail.com | +51 926990522.",
  },
};

function bootPagina2() {
  applyUrlsFromConfig();
  initHeader();
  initFooter();
  initButtons();
  initModal(pagina2Modals);
  initToast();
  initProjectFilters();
  updateAllProjectsCount();
  initSpiderTransition();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootPagina2, { once: true });
} else {
  bootPagina2();
}
