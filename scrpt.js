
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Tutup menu setelah link diklik
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// =========================
// SCROLL ANIMATION
// =========================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  observer.observe(element);
});

// =========================
// AUTOMATIC YEAR
// =========================

document.getElementById("year").textContent =
  new Date().getFullYear();

// =========================
// CONTACT FORM WHATSAPP
// =========================

// GANTI dengan nomor WhatsApp bisnis.
// Format: kode negara + nomor, tanpa tanda + atau spasi.
const whatsappNumber = "6281234567890";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !service || !message) {
    alert("Mohon lengkapi semua kolom.");
    return;
  }

  const whatsappMessage =
    `Halo, saya ingin menghubungi STUDIO.%0A%0A` +
    `Nama: ${encodeURIComponent(name)}%0A` +
    `Email: ${encodeURIComponent(email)}%0A` +
    `Layanan: ${encodeURIComponent(service)}%0A` +
    `Project: ${encodeURIComponent(message)}`;

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
