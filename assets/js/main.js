document.addEventListener("DOMContentLoaded", function () {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("name")?.value;
      const email = document.getElementById("email")?.value;
      const feedback = document.getElementById("formFeedback");
      if (name && email) {
        feedback.innerHTML =
          "✅ Thank you! Our team will contact you within 24 hours.";
        feedback.style.color = "#1E5AA8";
        contactForm.reset();
      } else {
        feedback.innerHTML = "⚠️ Please fill required fields.";
        feedback.style.color = "#c0392b";
      }
    });
  }
});
