// Set current year
document.getElementById("year").textContent = new Date().getFullYear();

// Show success message for Netlify Forms
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function () {
  formMessage.textContent = "Sending...";
  formMessage.style.color = "#555";
});
