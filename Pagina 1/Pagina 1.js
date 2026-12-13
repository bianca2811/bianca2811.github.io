import { URLS, preloadPortfolioImages } from "../URL.js";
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
  preloadPortfolioImages();

  const reconocimientos = URLS.Reconocimiento || URLS.reconocimiento || {};

  const avatarImg = document.querySelector("[data-url-img='perfil']");
  if (avatarImg && URLS.imagenes?.perfil) {
    avatarImg.decoding = "async";
    avatarImg.src = toRawGitHubUrl(URLS.imagenes.perfil);
  }

  const arcImg = document.querySelector("[data-url-img='iconoPag1']");
  if (arcImg && URLS.imagenes?.iconoPag1) {
    arcImg.decoding = "async";
    arcImg.src = toRawGitHubUrl(URLS.imagenes.iconoPag1);
  }

  document.querySelectorAll("[data-url-cv]").forEach((link) => {
    const key = link.getAttribute("data-url-cv");
    if (key && URLS.cv?.[key]) {
      link.href = URLS.cv[key];
    }
  });

  const certPatente = document.querySelector("[data-url-href='patenteUpn']");
  const patenteUrl = reconocimientos.patenteUpn || URLS.certificados?.patenteUpn;
  if (certPatente && patenteUrl) {
    certPatente.href = patenteUrl;
  }

  const certKwia = document.querySelector("[data-url-href='kwiaBronze']");
  const kwiaUrl = reconocimientos.kwiaBronze || URLS.certificados?.kwiaBronze;
  if (certKwia && kwiaUrl) {
    certKwia.href = kwiaUrl;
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
