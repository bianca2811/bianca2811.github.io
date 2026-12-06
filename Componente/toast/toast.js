export function initToast() {
  const toast = document.getElementById("copy-toast");
  const toastText = document.getElementById("copy-toast-text");

  function showToast(message, duration = 2400) {
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.remove("hidden");
    window.setTimeout(() => {
      toast.classList.add("hidden");
    }, duration);
  }

  function copyContact(value, label = "Copiado") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    showToast(`${label}: ${value}`);
  }

  document.querySelectorAll("[data-copy-value]").forEach((el) => {
    el.addEventListener("click", () => {
      const value = el.getAttribute("data-copy-value");
      const label = el.getAttribute("data-copy-label") || "Copiado";
      if (value) copyContact(value, label);
    });
  });

  return { showToast, copyContact };
}