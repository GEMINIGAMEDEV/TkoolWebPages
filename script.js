document.addEventListener("DOMContentLoaded", () => {
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  let current = 0;

  const openAt = (index) => {
    current = (index + items.length) % items.length;
    img.src = items[current].src;
    img.alt = items[current].alt;
    box.hidden = false;
  };
  const closeBox = () => { box.hidden = true; };

  items.forEach((el, idx) => el.addEventListener("click", () => openAt(idx)));
  document.getElementById("lb-close").addEventListener("click", closeBox);
  document.getElementById("lb-prev").addEventListener("click", () => openAt(current - 1));
  document.getElementById("lb-next").addEventListener("click", () => openAt(current + 1));
  box.addEventListener("click", (e) => { if (e.target === box) closeBox(); });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") closeBox();
    if (e.key === "ArrowLeft") openAt(current - 1);
    if (e.key === "ArrowRight") openAt(current + 1);
  });
});
