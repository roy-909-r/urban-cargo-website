const BUSINESS_WHATSAPP = "916202924099";
const menu = document.querySelector(".hamb");
const links = document.querySelector(".links");
menu.addEventListener("click", () => {
  const isOpen = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("quoteForm").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  const msg = [
    "Hello Urban Cargo Packers & Movers, I would like to enquire about a move.",
    `Name: ${d.get("name")}`, `Phone: ${d.get("phone")}`,
    `Moving from: ${d.get("from")}`, `Moving to: ${d.get("to")}`,
    `Moving date: ${d.get("date") || "Not specified"}`,
    `Service: ${d.get("service")}`, `Details: ${d.get("details") || "Not specified"}`
  ].join("\\n");
  window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

// Reveal service cards smoothly as they enter the viewport.
const serviceCards = document.querySelectorAll('.services .service');
if ('IntersectionObserver' in window) {
  const serviceObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  serviceCards.forEach(card => serviceObserver.observe(card));
} else {
  serviceCards.forEach(card => card.classList.add('is-visible'));
}
