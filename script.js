const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav nav");
menuButton?.addEventListener("click", () => nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const signup = document.getElementById("signup");
const message = document.getElementById("formMessage");
signup?.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "Thanks for the interest! This is a demo — connect a mailing-list service to collect signups.";
  signup.reset();
});

// Small reveal effect for section content.
const revealItems = document.querySelectorAll(".manifesto-grid, .format-card, .flavour, .mix-option");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}
