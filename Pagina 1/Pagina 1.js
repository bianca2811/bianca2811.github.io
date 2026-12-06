import { URLS, preloadPortfolioImages } from "../URL.js";
import { initHeader } from "../Componente/header/header.js";
import { initFooter } from "../Componente/footer/footer.js";
import { initButtons } from "../Componente/botones/botones.js";
import { initModal } from "../Componente/modal/modal.js";
import { initToast } from "../Componente/toast/toast.js";
import { initSpiderTransition } from "../Componente/spiderTransition/spiderTransition.js";

function applyUrlsFromConfig() {
  preloadPortfolioImages();

  const avatarImg = document.querySelector("[data-url-img='perfil']");
  if (avatarImg && URLS.imagenes?.perfil) {
    avatarImg.decoding = "async";
    avatarImg.src = URLS.imagenes.perfil;
  }

  const arcImg = document.querySelector("[data-url-img='iconoPag1']");
  if (arcImg && URLS.imagenes?.iconoPag1) {
    arcImg.decoding = "async";
    arcImg.src = URLS.imagenes.iconoPag1;
  }

  document.querySelectorAll("[data-url-cv]").forEach((link) => {
    const key = link.getAttribute("data-url-cv");
    if (key && URLS.cv?.[key]) {
      link.href = URLS.cv[key];
    }
  });

  const certPatente = document.querySelector("[data-url-href='patenteUpn']");
  if (certPatente && URLS.certificados?.patenteUpn) {
    certPatente.href = URLS.certificados.patenteUpn;
  }

  const certKwia = document.querySelector("[data-url-href='kwiaBronze']");
  if (certKwia && URLS.certificados?.kwiaBronze) {
    certKwia.href = URLS.certificados.kwiaBronze;
  }
}

const pagina1Modals = {
  cv: {
    eyebrow: "CURRICULUM VITAE // BIANCA ORIHUELA",
    title: "Perfil Profesional Ejecutivo",
    body: "Estudiante de 7mo ciclo de Ingeniería de Sistemas Computacionales (UPN) y Técnica en Electrónica Industrial (I.E.S.P. Simón Bolívar). Experiencia en desarrollo Fullstack, Frontend, diseño UI/UX, automatización industrial y soporte técnico. Contacto: valeria_28125@hotmail.com | +51 926990522.",
  },
};

function bootPagina1() {
  applyUrlsFromConfig();
  initSpiderTransition();
  initHeader();
  initFooter();
  initButtons();
  initModal(pagina1Modals);
  initToast();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootPagina1, { once: true });
} else {
  bootPagina1();
}