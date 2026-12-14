"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const header = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-to-top");

function closeMenu() {
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navMenu.classList.toggle("open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${entry.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function updateScrollControls() {
  const isScrolled = window.scrollY > 24;
  header.classList.toggle("scrolled", isScrolled);
  backToTop.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateScrollControls, { passive: true });
updateScrollControls();

document.getElementById("current-year").textContent = String(new Date().getFullYear());

const projectNote = document.getElementById("project-note");
document.querySelectorAll(".project-placeholder").forEach((button) => {
  button.addEventListener("click", () => {
    projectNote.textContent = `Add a real GitHub repository or demo URL for “${button.dataset.project}” before publishing.`;
  });
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const emailDraftLink = document.getElementById("email-draft-link");
const requiredFields = [...contactForm.querySelectorAll("[required]")];

requiredFields.forEach((field) => {
  field.addEventListener("input", () => {
    field.removeAttribute("aria-invalid");
    emailDraftLink.hidden = true;
    if (formStatus.classList.contains("error") || formStatus.classList.contains("valid")) {
      formStatus.textContent = "A valid message opens as a draft in your email app. This site does not send it automatically.";
      formStatus.className = "form-status";
    }
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalidField = null;
  requiredFields.forEach((field) => {
    const invalid = !field.checkValidity();
    if (invalid) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    if (invalid && !firstInvalidField) firstInvalidField = field;
  });

  if (firstInvalidField) {
    emailDraftLink.hidden = true;
    formStatus.textContent = "Please check the highlighted fields. Enter a valid email and complete each required field.";
    formStatus.className = "form-status error";
    firstInvalidField.focus();
    return;
  }

  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const subject = document.getElementById("contact-subject").value.trim();
  const message = document.getElementById("contact-message").value.trim();
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  emailDraftLink.href = `mailto:loiusealvarado27@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  emailDraftLink.hidden = false;
  formStatus.textContent = "Your email draft is ready. Open it in your email app to review and send; this site has not sent anything.";
  formStatus.className = "form-status valid";
});
