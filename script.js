const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Maak kieslys oop");
  mobileMenu.classList.remove("is-open");
  mobileMenu.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Maak kieslys oop" : "Maak kieslys toe");
  mobileMenu.classList.toggle("is-open", !open);
  mobileMenu.setAttribute("aria-hidden", String(open));
  document.body.style.overflow = open ? "" : "hidden";
});

mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

document.getElementById("whatsapp-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = `Hallo Sawwelyf, ek is ${data.get("name")}. ${data.get("message")}`;
  document.getElementById("form-note").textContent = "Dankie! WhatsApp maak nou oop.";
  window.open(`https://wa.me/27724879463?text=${encodeURIComponent(message)}`, "_blank");
});

document.getElementById("year").textContent = new Date().getFullYear();
