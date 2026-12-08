"use strict";

const THEME_STORAGE_KEY = "lensfolio-theme";
const MOBILE_BREAKPOINT_PX = 680;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Initialize mobile navigation drawer behavior:
 * toggle button, nav link clicks, Escape key, outside clicks, and resize cleanup.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!menuToggle || !navLinks) return;

  const menuIcon = menuToggle.querySelector("i");

  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

    if (menuIcon) {
      menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    }
  }

  menuToggle.addEventListener("click", () => {
    const isCurrentlyOpen = navLinks.classList.contains("open");
    setMenuOpen(!isCurrentlyOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.classList.contains("open")) return;
    const clickedInsideNav = navLinks.contains(event.target) || menuToggle.contains(event.target);
    if (!clickedInsideNav) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > MOBILE_BREAKPOINT_PX && navLinks.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/**
 * Initialize category filter buttons for the selected work gallery.
 */
function initGalleryFilters() {
  const filterButtons = document.querySelectorAll(".filter-button");
  const galleryCards = document.querySelectorAll(".gallery-card");
  if (filterButtons.length === 0 || galleryCards.length === 0) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter || "all";

      filterButtons.forEach((item) => {
        const isSelected = item === button;
        item.classList.toggle("active", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      });

      galleryCards.forEach((card) => {
        const matches = selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.classList.toggle("hide", !matches);
      });
    });
  });
}

/**
 * Safely read the saved theme from localStorage (returns null if unavailable).
 */
function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

/**
 * Safely persist the selected theme to localStorage.
 */
function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

/**
 * Initialize light/dark theme toggle with localStorage and system preference fallback.
 */
function initThemeToggle() {
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  const themeIcon = themeToggle.querySelector("i");

  function applyTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );

    if (themeIcon) {
      themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  }

  const savedTheme = getSavedTheme();
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;

  applyTheme(initialDark);

  themeToggle.addEventListener("click", () => {
    const nextIsDark = !document.body.classList.contains("dark-theme");
    applyTheme(nextIsDark);
    saveTheme(nextIsDark ? "dark" : "light");
  });
}

/**
 * Initialize client-side validation for the demo contact form.
 */
function initContactForm() {
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  if (!contactForm || !formFeedback) return;

  const fields = [
    {
      id: "name",
      validate: (value) =>
        value.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).",
    },
    {
      id: "email",
      validate: (value) =>
        EMAIL_PATTERN.test(value.trim()) ? "" : "Please enter a valid email address.",
    },
    {
      id: "service",
      validate: (value) => (value !== "" ? "" : "Please choose a service."),
    },
    {
      id: "message",
      validate: (value) =>
        value.trim().length >= 10 ? "" : "Please write at least 10 characters.",
    },
  ];

  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}Error`);
    const hasError = message !== "";

    if (errorEl) {
      errorEl.textContent = message;
    }

    if (field) {
      field.classList.toggle("input-error", hasError);
      field.setAttribute("aria-invalid", String(hasError));
    }
  }

  // Clear or re-validate a field as the user edits it after a failed submit.
  fields.forEach(({ id, validate }) => {
    const field = document.getElementById(id);
    if (!field) return;

    const eventName = field.tagName === "SELECT" ? "change" : "input";
    field.addEventListener(eventName, () => {
      if (field.classList.contains("input-error")) {
        setFieldError(id, validate(field.value));
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.textContent = "";

    let formIsValid = true;
    let firstInvalidField = null;

    fields.forEach(({ id, validate }) => {
      const field = document.getElementById(id);
      if (!field) return;

      const errorMessage = validate(field.value);
      setFieldError(id, errorMessage);

      if (errorMessage !== "") {
        formIsValid = false;
        if (!firstInvalidField) {
          firstInvalidField = field;
        }
      }
    });

    if (!formIsValid) {
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    formFeedback.textContent =
      "Thanks! Your details look good. Please connect a form service to receive messages.";
    contactForm.reset();
    fields.forEach(({ id }) => setFieldError(id, ""));
  });
}

/**
 * Set the current copyright year in the footer.
 */
function initFooterYear() {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initGalleryFilters();
  initThemeToggle();
  initContactForm();
  initFooterYear();
});
