const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const inquiryForm = document.querySelector(".inquiry-form");
const formStatus = document.querySelector(".form-status");
const loginTrigger = document.querySelector(".login-trigger");
const loginModal = document.querySelector(".login-modal");
const loginForm = document.querySelector(".login-form");
const loginStatus = document.querySelector(".login-status");

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Thank you. Your Pahadi Naturals inquiry has been prepared.";
  inquiryForm.reset();
});

const openLogin = () => {
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  loginForm.querySelector("input").focus();
};

const closeLogin = () => {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  loginStatus.textContent = "";
};

loginTrigger.addEventListener("click", openLogin);

loginModal.querySelectorAll("[data-close-login]").forEach((control) => {
  control.addEventListener("click", closeLogin);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && loginModal.classList.contains("open")) {
    closeLogin();
  }
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loginStatus.textContent = "Login successful. Welcome to Pahadi Naturals.";
  loginForm.reset();
});
