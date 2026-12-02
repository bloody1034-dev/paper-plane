/*
  PAPER PLANE WEBSITE SETTINGS
  Add your WhatsApp number below when you're ready.
  Use country code + number, with no + sign, spaces, or dashes.
  Example format for Pakistan: 923001234567
*/
const WHATSAPP_NUMBER = ""; // Example: "923001234567"

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappMessage = encodeURIComponent("Hi Paper Plane! I'd like to get in touch with the studio.");
document.querySelectorAll(".whatsapp-link").forEach(link => {
  if (WHATSAPP_NUMBER.trim()) {
    link.href = `https://wa.me/${WHATSAPP_NUMBER.trim()}?text=${whatsappMessage}`;
    link.setAttribute("aria-label", "Chat with Paper Plane on WhatsApp");
  } else {
    link.href = "#contact";
    link.removeAttribute("target");
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("The WhatsApp number has not been added yet. Send the studio number to connect this button.");
    });
  }
});
