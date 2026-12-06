export function initModal(modalData = {}) {
  const modal = document.getElementById("info-modal");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");

  function openModal(key) {
    const data = modalData[key];
    if (!data || !modal || !eyebrow || !title || !body) return;

    eyebrow.textContent = data.eyebrow;
    title.textContent = data.title;
    body.textContent = data.body;
    modal.classList.remove("hidden");
  }

  function closeModal() {
    if (modal) {
      modal.classList.add("hidden");
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-open-modal");
      if (key) openModal(key);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  return { openModal, closeModal };
}