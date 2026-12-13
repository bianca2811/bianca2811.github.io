import { URLS } from "../URL.js";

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
  const iconImg = document.querySelector("[data-url-img='iconoPag3']");
  if (iconImg && URLS?.imagenes?.iconoPag3) {
    iconImg.decoding = "async";
    iconImg.src = toRawGitHubUrl(URLS.imagenes.iconoPag3);
  }

  document.querySelectorAll("[data-url-cv]").forEach((link) => {
    const key = link.getAttribute("data-url-cv");
    if (key && URLS?.cv?.[key]) {
      link.href = URLS.cv[key];
    }
  });

  document.querySelectorAll("[data-url-href]").forEach((link) => {
    const key = link.getAttribute("data-url-href");
    if (key && URLS?.certificados?.[key]) {
      link.href = URLS.certificados[key];
    }
  });

  document.querySelectorAll("[data-url-contact]").forEach((link) => {
    const key = link.getAttribute("data-url-contact");
    if (key && URLS?.contacto?.[key]) {
      link.href = URLS.contacto[key];
    }
  });
}

function updateAllCoursesCount() {
  const countEl = document.getElementById("all-courses-count");
  const totalCourses = document.querySelectorAll(".course-item").length;
  if (countEl) {
    countEl.textContent = String(totalCourses);
  }
}

function setFilterButtonVisual(btn, isActive) {
  btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  if (isActive) {
    btn.classList.remove("course-filter-btn--idle");
    btn.classList.add("course-filter-btn--active");
    btn.style.backgroundColor = "#22C55E";
    btn.style.color = "#052E16";
    btn.style.borderColor = "#22C55E";
  } else {
    btn.classList.remove("course-filter-btn--active");
    btn.classList.add("course-filter-btn--idle");
    btn.style.backgroundColor = "#0D1310";
    btn.style.color = "#9CA3AF";
    btn.style.borderColor = "#1F2E26";
  }
}

function initCourseFilters() {
  const buttons = document.querySelectorAll(".course-filter-btn");
  const items = document.querySelectorAll(".course-item");

  updateAllCoursesCount();

  buttons.forEach((btn, idx) => {
    setFilterButtonVisual(btn, idx === 0);

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      updateAllCoursesCount();
      const provider = (btn.getAttribute("data-filter") || "all").toLowerCase();

      buttons.forEach((b) => setFilterButtonVisual(b, b === btn));

      items.forEach((item) => {
        const itemProvider = (item.getAttribute("data-provider") || "").toLowerCase();
        const shouldShow = provider === "all" || itemProvider === provider;
        item.classList.toggle("course-item--hidden", !shouldShow);
        item.style.display = shouldShow ? "" : "none";
      });
    });
  });
}

function ensureElectricRainStyles() {
  if (document.getElementById("electric-component-rain-style")) return;

  const style = document.createElement("style");
  style.id = "electric-component-rain-style";
  style.textContent = `
    #electric-component-rain {
      position: fixed;
      inset: 0;
      z-index: 9990;
      pointer-events: none;
      overflow: hidden;
    }

    .elec-drop {
      position: absolute;
      top: -64px;
      will-change: transform, opacity;
      animation: elec-fall var(--fall-dur, 1800ms) cubic-bezier(0.22, 0.85, 0.36, 1) forwards;
      filter: drop-shadow(0 0 10px var(--glow, rgba(34, 197, 94, 0.65)));
    }

    .elec-bolt {
      width: 2px;
      height: var(--bolt-h, 34px);
      background: linear-gradient(180deg, rgba(125, 211, 252, 0), #38bdf8 45%, #fde047 100%);
      border-radius: 999px;
      opacity: 0.9;
    }

    .elec-part {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 4px 7px;
      border-radius: 6px;
      font-family: "Space Mono", monospace;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: #ecfdf5;
      background: rgba(9, 13, 18, 0.88);
      border: 1px solid var(--border-c, rgba(34, 197, 94, 0.7));
    }

    @keyframes elec-fall {
      0% {
        transform: translate3d(0, 0, 0) rotate(var(--rot-start, -10deg));
        opacity: 0;
      }
      12% {
        opacity: 1;
      }
      85% {
        opacity: 0.95;
      }
      100% {
        transform: translate3d(var(--drift-x, 24px), calc(100vh + 90px), 0) rotate(var(--rot-end, 18deg));
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #electric-component-rain {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);
}

function createComponentSvg(type) {
  if (type === "resistor") {
    return `
      <svg width="34" height="16" viewBox="0 0 34 16" fill="none" aria-hidden="true">
        <line x1="0" y1="8" x2="7" y2="8" stroke="#cbd5e1" stroke-width="2" />
        <rect x="7" y="3" width="20" height="10" rx="3" fill="#d97706" stroke="#fef3c7" stroke-width="1.3" />
        <line x1="12" y1="3" x2="12" y2="13" stroke="#dc2626" stroke-width="2" />
        <line x1="17" y1="3" x2="17" y2="13" stroke="#2563eb" stroke-width="2" />
        <line x1="22" y1="3" x2="22" y2="13" stroke="#eab308" stroke-width="2" />
        <line x1="27" y1="8" x2="34" y2="8" stroke="#cbd5e1" stroke-width="2" />
      </svg>
    `;
  }

  if (type === "capacitor") {
    return `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <line x1="12" y1="0" x2="12" y2="8" stroke="#cbd5e1" stroke-width="2" />
        <line x1="5" y1="8" x2="19" y2="8" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" />
        <line x1="5" y1="15" x2="19" y2="15" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" />
        <line x1="12" y1="15" x2="12" y2="24" stroke="#cbd5e1" stroke-width="2" />
      </svg>
    `;
  }

  if (type === "led") {
    return `
      <svg width="22" height="26" viewBox="0 0 22 26" fill="none" aria-hidden="true">
        <path d="M5 13V9a6 6 0 0 1 12 0v4H5Z" fill="#22c55e" fill-opacity="0.35" stroke="#4ade80" stroke-width="1.8" />
        <line x1="4" y1="13" x2="18" y2="13" stroke="#bbf7d0" stroke-width="2" />
        <line x1="8" y1="13" x2="8" y2="25" stroke="#cbd5e1" stroke-width="1.8" />
        <line x1="14" y1="13" x2="14" y2="25" stroke="#cbd5e1" stroke-width="1.8" />
      </svg>
    `;
  }

  return `
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="14" height="14" rx="2.5" fill="#111827" stroke="#facc15" stroke-width="1.8" />
      <line x1="9" y1="1" x2="9" y2="6" stroke="#e2e8f0" stroke-width="1.6" />
      <line x1="17" y1="1" x2="17" y2="6" stroke="#e2e8f0" stroke-width="1.6" />
      <line x1="9" y1="20" x2="9" y2="25" stroke="#e2e8f0" stroke-width="1.6" />
      <line x1="17" y1="20" x2="17" y2="25" stroke="#e2e8f0" stroke-width="1.6" />
      <line x1="1" y1="9" x2="6" y2="9" stroke="#e2e8f0" stroke-width="1.6" />
      <line x1="1" y1="17" x2="6" y2="17" stroke="#e2e8f0" stroke-width="1.6" />
      <line x1="20" y1="9" x2="25" y2="9" stroke="#e2e8f0" stroke-width="1.6" />
      <line x1="20" y1="17" x2="25" y2="17" stroke="#e2e8f0" stroke-width="1.6" />
    </svg>
  `;
}

function triggerElectricComponentRain() {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  ensureElectricRainStyles();

  let container = document.getElementById("electric-component-rain");
  if (!container) {
    container = document.createElement("div");
    container.id = "electric-component-rain";
    container.setAttribute("aria-hidden", "true");
    document.body.appendChild(container);
  }

  const componentTypes = ["resistor", "capacitor", "led", "ic"];
  const tags = ["⚡ Vcc", "Ω", "μF", "GPIO", "PWM", "GND"];
  const totalParticles = 50;

  for (let i = 0; i < totalParticles; i += 1) {
    const el = document.createElement("div");
    el.className = "elec-drop";

    const leftPct = Math.random() * 96;
    const delayMs = Math.random() * 650;
    const fallDurMs = 2400 + Math.random() * 1400;
    const driftPx = (Math.random() - 0.5) * 90;

    el.style.left = `${leftPct}%`;
    el.style.animationDelay = `${delayMs}ms`;
    el.style.setProperty("--fall-dur", `${fallDurMs}ms`);
    el.style.setProperty("--drift-x", `${driftPx.toFixed(1)}px`);
    el.style.setProperty("--rot-start", `${(-18 + Math.random() * 12).toFixed(1)}deg`);
    el.style.setProperty("--rot-end", `${(12 + Math.random() * 24).toFixed(1)}deg`);

    if (i % 2 === 0) {
      el.style.setProperty("--glow", "rgba(56, 189, 248, 0.75)");
      el.style.setProperty("--bolt-h", `${24 + Math.floor(Math.random() * 24)}px`);
      const bolt = document.createElement("div");
      bolt.className = "elec-bolt";
      el.appendChild(bolt);
    } else if (i % 4 === 1) {
      const partType = componentTypes[i % componentTypes.length];
      el.style.setProperty("--glow", "rgba(250, 204, 21, 0.65)");
      el.innerHTML = createComponentSvg(partType);
    } else {
      const badge = document.createElement("span");
      badge.className = "elec-part";
      badge.textContent = tags[i % tags.length];
      el.appendChild(badge);
    }

    container.appendChild(el);

    window.setTimeout(() => {
      el.remove();
    }, delayMs + fallDurMs + 120);
  }
}

function initBottomElectricRain() {
  let hasTriggeredAtBottom = false;

  const checkScrollBottom = () => {
    const scrollPosition = window.scrollY + window.innerHeight;
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    const nearBottom = docHeight > window.innerHeight + 80 && scrollPosition >= docHeight - 24;

    if (nearBottom && !hasTriggeredAtBottom) {
      hasTriggeredAtBottom = true;
      triggerElectricComponentRain();
    } else if (scrollPosition < docHeight - 180) {
      hasTriggeredAtBottom = false;
    }
  };

  window.addEventListener("scroll", checkScrollBottom, { passive: true });
  window.addEventListener("resize", checkScrollBottom, { passive: true });

  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  sentinel.style.cssText = "width:100%;height:1px;pointer-events:none;";
  document.body.appendChild(sentinel);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredAtBottom) {
            hasTriggeredAtBottom = true;
            triggerElectricComponentRain();
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(sentinel);
  }
}

async function safeInitComponent(modulePath, fnName) {
  try {
    const mod = await import(modulePath);
    if (typeof mod[fnName] === "function") {
      mod[fnName]();
    }
  } catch (err) {
    console.warn(`No se pudo cargar ${modulePath}:`, err);
  }
}

function initPage3() {
  applyUrlsFromConfig();
  initCourseFilters();
  initBottomElectricRain();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPage3, { once: true });
} else {
  initPage3();
}

Promise.all([
  safeInitComponent("../Componente/header/header.js", "initHeader"),
  safeInitComponent("../Componente/footer/footer.js", "initFooter"),
  safeInitComponent("../Componente/botones/botones.js", "initButtons"),
  safeInitComponent("../Componente/toast/toast.js", "initToast"),
  safeInitComponent("../Componente/spiderTransition/spiderTransition.js", "initSpiderTransition"),
]).then(() => {
  applyUrlsFromConfig();
  updateAllCoursesCount();
});
