const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email").value.trim();

  if (!email) {
    formMessage.textContent = "Please enter your email address.";
    return;
  }

  // Demo-only behavior: connect this form to a mailing-list service for real sign-ups.
  formMessage.textContent = "Thanks for your interest! This demo form is working.";
  signupForm.reset();
});

// Subtle parallax movement for the pixel sky, disabled for reduced-motion users.
const sky = document.querySelector(".pixel-sky");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("scroll", () => {
    const offset = Math.min(window.scrollY * 0.12, 90);
    sky.style.backgroundPosition = `center ${offset}px`;
  }, { passive: true });
}
