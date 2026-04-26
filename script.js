const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-links a");
const themeToggle = document.querySelector(".theme-toggle");
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const revealItems = document.querySelectorAll(".reveal");

if (menuToggle && navPanel) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navPanel.classList.remove("is-open");
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Persist the chosen theme between visits.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") {
  body.classList.add("dark-mode");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  });
}

// Animate sections into view with a light reveal effect.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 70}ms`;
  observer.observe(item);
});

function setError(field, message) {
  const row = field.closest(".form-row");
  const errorMessage = row.querySelector(".error-message");
  row.classList.add("error");
  errorMessage.textContent = message;
}

function clearError(field) {
  const row = field.closest(".form-row");
  const errorMessage = row.querySelector(".error-message");
  row.classList.remove("error");
  errorMessage.textContent = "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name;
    const email = form.email;
    const message = form.message;
    let isValid = true;

    [name, email, message].forEach(clearError);
    formStatus.textContent = "";

    if (!name.value.trim()) {
      setError(name, "Please enter your name.");
      isValid = false;
    }

    if (!email.value.trim()) {
      setError(email, "Please enter your email.");
      isValid = false;
    } else if (!validateEmail(email.value.trim())) {
      setError(email, "Please enter a valid email address.");
      isValid = false;
    }

    if (!message.value.trim()) {
      setError(message, "Please enter a message.");
      isValid = false;
    } else if (message.value.trim().length < 10) {
      setError(message, "Your message should be at least 10 characters.");
      isValid = false;
    }

    if (!isValid) {
      formStatus.textContent = "Please fix the highlighted fields and try again.";
      return;
    }

    formStatus.textContent = "Thanks! Your message has been validated successfully.";
    form.reset();
  });
}