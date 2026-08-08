const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const toast = document.querySelector(".toast");
const locationButton = document.querySelector("#locationButton");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

locationButton?.addEventListener("click", () => {
  toast.textContent = "Aquí conectaremos el buscador/mapa real de sucursales.";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, {threshold: 0.12});

document.querySelectorAll(".flavor-card, .product, .story, .location").forEach(el => observer.observe(el));
