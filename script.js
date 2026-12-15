const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Keep the navigation usable on small screens and close it after selection.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Type and erase short phrases to add motion without a typing-animation library.
const typingText = document.querySelector("#typing-text");
const phrases = ["digital experiences", "thoughtful interfaces", "things that matter"];
let phraseIndex = 0;
let characterIndex = phrases[0].length;
let deleting = true;

function typeNextCharacter() {
  if (!typingText || prefersReducedMotion) return;

  const phrase = phrases[phraseIndex];
  characterIndex += deleting ? -1 : 1;
  typingText.textContent = phrase.slice(0, characterIndex);

  if (characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    window.setTimeout(typeNextCharacter, 350);
    return;
  }
  if (characterIndex === phrases[phraseIndex].length) {
    deleting = true;
    window.setTimeout(typeNextCharacter, 1700);
    return;
  }
  window.setTimeout(typeNextCharacter, deleting ? 38 : 68);
}

if (!prefersReducedMotion) window.setTimeout(typeNextCharacter, 1700);

// Reveal sections and animate skill bars only when they enter the viewport.
const revealElements = document.querySelectorAll(".reveal, .skill-item");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      if (entry.target.matches(".skill-item")) {
        entry.target.style.setProperty("--progress", `${entry.target.dataset.progress}%`);
      }
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
    if (element.matches(".skill-item")) {
      element.style.setProperty("--progress", `${element.dataset.progress}%`);
    }
  });
}

// Contact form validates locally; connect a service or server endpoint to deliver submissions.
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.className = "form-status";
  formStatus.textContent = "";

  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let firstInvalidField = null;

  fields.forEach((field) => {
    const isValid = field.checkValidity();
    field.setAttribute("aria-invalid", String(!isValid));
    if (!isValid && firstInvalidField === null) firstInvalidField = field;
  });

  if (firstInvalidField) {
    formStatus.textContent = "Please check the highlighted fields and enter a valid email address.";
    formStatus.classList.add("is-error");
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = "Thanks for reaching out! This demo form is validated locally; connect a form service to receive messages.";
  formStatus.classList.add("is-success");
  contactForm.reset();
  fields.forEach((field) => field.removeAttribute("aria-invalid"));
});

contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.removeAttribute("aria-invalid");
    if (formStatus.classList.contains("is-error")) {
      formStatus.textContent = "";
      formStatus.className = "form-status";
    }
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
