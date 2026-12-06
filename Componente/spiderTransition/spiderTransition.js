const STORAGE_KEY = "bianca_spider_transition_v2";
const WELCOME_SHOWN_KEY = "bianca_spider_welcome_shown_v1";

const PAGE_META = new Map([
  [
    "pagina 1.html",
    {
      rank: 1,
      arrivingText: "REGRESANDO A PÁGINA PRINCIPAL",
      leavingText: "REGRESANDO A PÁGINA PRINCIPAL",
      minHoldMs: 100,
    },
  ],
  [
    "pagina 2.html",
    {
      rank: 2,
      arrivingText: "DIRIGIENDO A LA PÁGINA PROYECTOS Y TRAYECTORIA",
      leavingText: "DIRIGIENDO A LA PÁGINA PROYECTOS Y TRAYECTORIA",
      minHoldMs: 100,
    },
  ],
  [
    "pagina 3.html",
    {
      rank: 3,
      arrivingText: "DIRIGIENDO A LA PÁGINA STACK Y CONTACTO",
      leavingText: "DIRIGIENDO A LA PÁGINA STACK Y CONTACTO",
      minHoldMs: 100,
    },
  ],
]);

let isInitialized = false;

function getCurrentFileName(urlObj = new URL(window.location.href)) {
  return decodeURIComponent(urlObj.pathname.split("/").pop() || "").toLowerCase();
}

function getPageInfo(urlObj) {
  return PAGE_META.get(getCurrentFileName(urlObj)) ?? null;
}

function ensureStylesheet() {
  const href = new URL("./spiderTransition.css", import.meta.url).href;
  const exists = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
    (link) => link.href === href
  );
  if (exists) return;

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

function createOverlay() {
  let overlay = document.getElementById("spider-page-transition");
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.id = "spider-page-transition";
  overlay.className = "spider-transition is-forward";
  overlay.setAttribute("aria-hidden", "true");

  overlay.innerHTML = `
    <div class="spider-transition__curtain">
      <div class="spider-transition__stage">
        <div class="spider-transition__rig">
          <svg class="spider-transition__web" viewBox="0 0 200 16" fill="none" aria-hidden="true">
            <line x1="0" y1="8" x2="200" y2="8" stroke="#F8FAFC" stroke-width="2.5" stroke-dasharray="6 3" />
            <line x1="25" y1="2" x2="45" y2="14" stroke="#E2E8F0" stroke-width="1.5" />
            <line x1="70" y1="2" x2="90" y2="14" stroke="#E2E8F0" stroke-width="1.5" />
            <line x1="115" y1="2" x2="135" y2="14" stroke="#E2E8F0" stroke-width="1.5" />
          </svg>

          <svg class="spider-transition__spiderman" viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <ellipse cx="64" cy="64" rx="22" ry="15" fill="#DC2626" stroke="#111827" stroke-width="2.5" />
            <path d="M46 58 Q64 52 82 58 L80 72 Q64 76 48 72 Z" fill="#1D4ED8" stroke="#111827" stroke-width="2" />
            <path d="M48 56 L22 48 L12 54" stroke="#DC2626" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M48 56 L22 48 L12 54" stroke="#111827" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M76 58 L98 46" stroke="#DC2626" stroke-width="7.5" stroke-linecap="round" />
            <path d="M78 72 L102 82 L108 94" stroke="#1D4ED8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M68 75 L86 92 L94 104" stroke="#DC2626" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="44" cy="48" r="14" fill="#DC2626" stroke="#111827" stroke-width="2.5" />
            <path d="M32 45 L42 47 L36 53 Z" fill="#FFFFFF" stroke="#111827" stroke-width="1.8" />
            <path d="M55 44 L46 47 L51 53 Z" fill="#FFFFFF" stroke="#111827" stroke-width="1.8" />
          </svg>
        </div>

        <div id="spider-transition-banner" class="spider-transition__banner">
          BIENVENIDO A MI PORTAFOLIO
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  return overlay;
}

function resolveDirection(targetUrl) {
  const currentInfo = getPageInfo(new URL(window.location.href));
  const nextInfo = getPageInfo(targetUrl);

  if (currentInfo && nextInfo) {
    return nextInfo.rank < currentInfo.rank ? "backward" : "forward";
  }
  return "forward";
}

function shouldInterceptLink(anchor, event) {
  if (!anchor) return false;
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (anchor.hasAttribute("download")) return false;
  if (anchor.getAttribute("target") === "_blank") return false;
  if (anchor.hasAttribute("data-no-spider")) return false;

  const rawHref = anchor.getAttribute("href");
  if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
    return false;
  }

  let targetUrl;
  try {
    targetUrl = new URL(anchor.href, window.location.href);
  } catch {
    return false;
  }

  if (targetUrl.origin !== window.location.origin) return false;

  const isSamePageHash =
    targetUrl.pathname === window.location.pathname &&
    targetUrl.search === window.location.search &&
    Boolean(targetUrl.hash);

  return !isSamePageHash;
}

function waitForImageElement(img, timeoutMs = 3500) {
  return new Promise((resolve) => {
    if (!img || !img.getAttribute("src")) {
      resolve();
      return;
    }

    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const timer = window.setTimeout(done, timeoutMs);

    const decodeWhenReady = () => {
      if (typeof img.decode === "function") {
        img
          .decode()
          .catch(() => {})
          .finally(() => {
            window.clearTimeout(timer);
            done();
          });
      } else {
        window.clearTimeout(timer);
        done();
      }
    };

    if (img.complete) {
      decodeWhenReady();
    } else {
      img.addEventListener("load", decodeWhenReady, { once: true });
      img.addEventListener(
        "error",
        () => {
          window.clearTimeout(timer);
          done();
        },
        { once: true }
      );
    }
  });
}

function waitForImagesReady(timeoutMs = 3500) {
  const priorityImgs = Array.from(document.querySelectorAll("img[data-url-img]"));
  const targets = priorityImgs.length > 0 ? priorityImgs : Array.from(document.querySelectorAll("img"));

  if (targets.length === 0) {
    return Promise.resolve();
  }

  return Promise.race([
    Promise.all(targets.map((img) => waitForImageElement(img, timeoutMs))),
    new Promise((resolve) => window.setTimeout(resolve, timeoutMs)),
  ]);
}

function showOverlay(overlay, bannerEl, { direction, bannerText }) {
  overlay.classList.remove("is-forward", "is-backward", "is-pulling");
  overlay.classList.add(direction === "backward" ? "is-backward" : "is-forward");

  if (bannerEl) bannerEl.textContent = bannerText;

  overlay.classList.add("is-active");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      overlay.classList.add("is-pulling");
    });
  });
}

export function initSpiderTransition() {
  if (isInitialized) return;
  isInitialized = true;

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  ensureStylesheet();
  const overlay = createOverlay();
  const bannerEl = overlay.querySelector("#spider-transition-banner");
  const currentFile = getCurrentFileName();
  const currentInfo = getPageInfo(new URL(window.location.href));
  let isNavigating = false;
  let hasPlayedArrival = false;

  const playArrivalOnce = (direction, bannerText, minHoldMs) => {
    if (hasPlayedArrival) return;
    hasPlayedArrival = true;

    const startTime = Date.now();
    showOverlay(overlay, bannerEl, { direction, bannerText });

    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      const remainingHold = Math.max(0, minHoldMs - (Date.now() - startTime));
      window.setTimeout(() => {
        overlay.classList.remove("is-active", "is-pulling");
      }, remainingHold + 120);
    };

    if (document.readyState === "complete") {
      waitForImagesReady(3500).then(release);
    } else {
      window.addEventListener("load", () => waitForImagesReady(3500).then(release), {
        once: true,
      });
      window.setTimeout(release, minHoldMs + 2200);
    }
  };

  try {
    const savedRaw = window.sessionStorage.getItem(STORAGE_KEY);
    const hasSeenWelcome = window.sessionStorage.getItem(WELCOME_SHOWN_KEY) === "1";

    if (savedRaw) {
      window.sessionStorage.removeItem(STORAGE_KEY);
      const saved = JSON.parse(savedRaw);
      const direction = saved?.direction === "backward" ? "backward" : "forward";
      const isFirstEntryToPage1 = currentFile === "pagina 1.html" && !hasSeenWelcome;

      if (isFirstEntryToPage1) {
        window.sessionStorage.setItem(WELCOME_SHOWN_KEY, "1");
      }

      const bannerText = isFirstEntryToPage1
        ? "BIENVENIDO A MI PORTAFOLIO"
        : currentInfo?.arrivingText || saved?.bannerText || "CARGANDO PÁGINA...";

      const minHoldMs = isFirstEntryToPage1 ? 2000 : currentInfo?.minHoldMs ?? 800;
      playArrivalOnce(direction, bannerText, minHoldMs);
    } else if (currentFile === "pagina 1.html" && !hasSeenWelcome) {
      window.sessionStorage.setItem(WELCOME_SHOWN_KEY, "1");
      playArrivalOnce("forward", "BIENVENIDO A MI PORTAFOLIO", 2000);
    }
  } catch {
    // Ignorar errores de sessionStorage si está bloqueado
  }

  document.addEventListener(
    "click",
    (event) => {
      const anchor = event.target.closest("a[href]");
      if (!shouldInterceptLink(anchor, event)) return;

      event.preventDefault();
      if (isNavigating) return;
      isNavigating = true;

      const targetUrl = new URL(anchor.href, window.location.href);
      const direction = resolveDirection(targetUrl);
      const targetInfo = getPageInfo(targetUrl);

      const bannerText =
        targetInfo?.leavingText ||
        (direction === "backward"
          ? "REGRESANDO A PÁGINA PRINCIPAL"
          : "DIRIGIENDO A LA SIGUIENTE PÁGINA");

      try {
        window.sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ direction, bannerText, ts: Date.now() })
        );
      } catch {
        // Ignorar errores de sessionStorage
      }

      showOverlay(overlay, bannerEl, { direction, bannerText });

      window.setTimeout(() => {
        window.location.href = targetUrl.href;
      }, 480);
    },
    true
  );

  window.addEventListener("pageshow", (event) => {
    isNavigating = false;
    if (event.persisted) {
      overlay.classList.remove("is-active", "is-pulling");
    }
  });
}