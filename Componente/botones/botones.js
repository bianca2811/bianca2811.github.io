export function initButtons() {
  document.querySelectorAll("[data-btn-cooldown]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.hasAttribute("disabled")) return;
      btn.setAttribute("disabled", "true");
      btn.classList.add("hud-btn--loading");

      window.setTimeout(() => {
        btn.removeAttribute("disabled");
        btn.classList.remove("hud-btn--loading");
      }, 800);
    });
  });
}