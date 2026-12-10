const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav nav");
menuButton?.addEventListener("click", () => nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

// Paste the deployed Google Apps Script Web App URL here to enable live survey collection.
const CRAZY_SURVEY_ENDPOINT = "https://script.google.com/macros/s/AKfycbwuD0dCsvUeYXipI2EDCTAZffG46TN2gFh652SxqbzihVjMA6wjj3vEatuNEVcBi9Rp/exec";

const priceSurvey = document.getElementById("priceSurvey");
const surveyStatus = document.getElementById("surveyStatus");
priceSurvey?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!priceSurvey.reportValidity()) return;
  if (!CRAZY_SURVEY_ENDPOINT.startsWith("https://script.google.com/macros/s/")) {
    surveyStatus.textContent = "The survey is ready, but response collection is not connected yet. Please check back soon.";
    return;
  }
  const submitButton = priceSurvey.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  surveyStatus.textContent = "Sending your answers…";
  const answers = Object.fromEntries(new FormData(priceSurvey).entries());
  try {
    await fetch(CRAZY_SURVEY_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(answers)
    });
    surveyStatus.textContent = "Thanks! Your answers have been submitted. You're helping shape CRAZY.";
    priceSurvey.reset();
  } catch (error) {
    surveyStatus.textContent = "We couldn't send your answers right now. Please try again in a moment.";
  } finally {
    submitButton.disabled = false;
  }
});

const signup = document.getElementById("signup");
const message = document.getElementById("formMessage");
signup?.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "Email signups are not connected yet, so your email has not been saved. Please use the customer research survey above.";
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
