/* ================================
   DIGITALPRO - SCRIPT PRINCIPAL
   ================================ */

/* ================================
   1. MENU MOBILE INTELLIGENT
   ================================ */
const menuToggle = document.getElementById("menu-toggle");
const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.checked = false;
  });
});

/* ================================
   2. ANIMATION AU SCROLL
   ================================ */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ================================
   3. TRACKING CLIC WHATSAPP
   ================================ */
const whatsappBtn = document.querySelector(".btn-contact");

if (whatsappBtn) {
  whatsappBtn.addEventListener("click", () => {
    console.log("📲 Clic sur le bouton WhatsApp");
  });
}

/* ================================
   4. MESSAGE DYNAMIQUE (OPTIONNEL)
   ================================ */
const heroTitle = document.querySelector(".hero-content h2");

if (heroTitle) {
  const hour = new Date().getHours();

  if (hour < 12) {
    heroTitle.textContent = "Bonjour, développons votre business 🚀";
  } else if (hour < 18) {
    heroTitle.textContent = "Boostez votre activité dès aujourd’hui 💼";
  } else {
    heroTitle.textContent = "Faites grandir votre business dès maintenant 🌙";
  }
}
