(function () {
  "use strict";

  const THEME_STORAGE_KEY = "gc-theme";
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
    });
  }

  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight the current page in the nav
  const currentPath = window.location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll("[data-path]").forEach((link) => {
    const linkPath = link.getAttribute("data-path");
    const isHome = linkPath === "/";
    const matches = isHome ? currentPath === "/" : currentPath.indexOf(linkPath) === 0;
    if (matches) link.classList.add("active");
  });

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Order form: AJAX submit to Formspree (falls back to normal POST if JS fails)
  const form = document.getElementById("order-form");
  const status = document.getElementById("form-status");

  if (form && status) {
    const messages = {
      sending: "Wird gesendet…",
      success: "Danke für Ihre Anfrage! Ich melde mich schnellstmöglich bei Ihnen.",
      error: "Da ist etwas schiefgelaufen. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt eine E-Mail."
    };

    form.addEventListener("submit", async (e) => {
      const actionUrl = form.getAttribute("action") || "";
      e.preventDefault();
      status.textContent = messages.sending;
      status.className = "form-status";

      try {
        const response = await fetch(actionUrl, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          status.textContent = messages.success;
          status.className = "form-status success";
          form.reset();
        } else {
          status.textContent = messages.error;
          status.className = "form-status error";
        }
      } catch (err) {
        status.textContent = messages.error;
        status.className = "form-status error";
      }
    });
  }
})();
