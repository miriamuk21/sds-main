/*
 * The SDS component CSS (button.css, navigation.css, input.css, logo.css …)
 * styles hover and keyboard-focus states through the data attributes that
 * react-aria-components sets in the React app: [data-hovered] and
 * [data-focus-visible]. This script sets the same attributes on the static
 * HTML so those states render exactly as they do in code.
 */
(() => {
  const INTERACTIVE = ".button, .navigation-pill, .input, .logo";
  let keyboardModality = false;

  document.addEventListener("keydown", () => (keyboardModality = true), true);
  document.addEventListener("pointerdown", () => (keyboardModality = false), true);

  document.querySelectorAll(INTERACTIVE).forEach((el) => {
    el.addEventListener("pointerenter", () => el.setAttribute("data-hovered", ""));
    el.addEventListener("pointerleave", () => el.removeAttribute("data-hovered"));
    el.addEventListener("focus", () => {
      if (keyboardModality) el.setAttribute("data-focus-visible", "");
    });
    el.addEventListener("blur", () => el.removeAttribute("data-focus-visible"));
  });

  /*
   * Theme toggle. Sets data-theme="light" | "dark" on <html>; the colour
   * tokens for each mode come from css/theme-modes.css (SDS sds_light /
   * sds_dark). Until the user chooses, the OS preference is followed.
   */
  const toggle = document.querySelector("#theme-toggle");
  if (toggle) {
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    const current = () => root.dataset.theme || (systemDark.matches ? "dark" : "light");

    const sync = () => {
      const isDark = current() === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      toggle.title = toggle.getAttribute("aria-label");
    };

    toggle.addEventListener("click", () => {
      const next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("sds-theme", next);
      } catch {}
      sync();
    });

    systemDark.addEventListener("change", sync);
    sync();
  }

  /* Newsletter form: native email validation, formal confirmation message. */
  const form = document.querySelector("#newsletter-form");
  if (!form) return;
  const input = form.querySelector("input[type=email]");
  const status = document.querySelector("#newsletter-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!input.checkValidity()) {
      input.setAttribute("data-invalid", "");
      status.textContent = "Please enter a valid email address.";
      input.focus();
      return;
    }
    input.removeAttribute("data-invalid");
    status.textContent =
      "Thank you. Your subscription to our quarterly briefing has been received.";
    form.reset();
  });
})();
