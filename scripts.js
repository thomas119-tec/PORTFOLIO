document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      status.textContent = "Please complete all fields before sending.";
      status.style.color = "#dc2626";
      return;
    }

    status.style.color = "#16a34a";
    status.textContent = "Thanks for your message! I’ll reply as soon as possible.";

    form.reset();
  });

  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.style.display === "flex";
    navMenu.style.display = isOpen ? "none" : "flex";
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 880) {
        navMenu.style.display = "none";
      }
    });
  });

  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
