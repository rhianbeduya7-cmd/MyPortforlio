const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    const isOpen = navLinks.classList.contains("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

document.querySelectorAll("#year").forEach((yearElement) => {
  yearElement.textContent = new Date().getFullYear();
});


const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const formMessage = document.querySelector("#formMessage");

    if (name) {
      formMessage.textContent = `Thank you, ${name}! Your message form was submitted.`;
      contactForm.reset();
    }
  });
}
