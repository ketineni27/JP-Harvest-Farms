// JP Harvest Farms — update these details before publishing.
const FARM_WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Replace with the farm WhatsApp number, digits only.
const WHATSAPP_MESSAGE = "Hello JP Harvest Farms! I’m interested in visiting the farm. Could you please share current produce availability and suitable visiting times?";

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = `https://wa.me/${FARM_WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  link.addEventListener("click", (event) => {
    if (FARM_WHATSAPP_NUMBER.includes("X")) {
      event.preventDefault();
      alert("Please add the farm's WhatsApp number in script.js before using this button.");
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

function setMenu(isOpen) {
  nav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
