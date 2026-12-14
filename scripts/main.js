const ThemeManager = {
  storageKey: "theme-preference",
  preference: null,

  init() {
    this.toggle = document.getElementById("theme-toggle");
    if (!this.toggle) return;
    this.toggle.hidden = false;
    this.media = window.matchMedia("(prefers-color-scheme: dark)");
    try {
      const saved = localStorage.getItem(this.storageKey);
      this.preference = ["dark", "light"].includes(saved) ? saved : null;
    } catch {
      this.preference = null;
    }
    this.setTheme(this.preference || (this.media.matches ? "dark" : "light"));
    this.toggle.addEventListener("click", () => {
      const next =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      this.preference = next;
      try {
        localStorage.setItem(this.storageKey, next);
      } catch {
        /* Session-only preference. */
      }
      this.setTheme(next);
    });
    this.media.addEventListener("change", (event) => {
      if (!this.preference) this.setTheme(event.matches ? "dark" : "light");
    });
  },

  setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    this.toggle.setAttribute(
      "aria-label",
      `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
    );
  },
};

function initNavigation() {
  const nav = document.querySelector(".globalnav");
  const menu = document.querySelector(".menu-toggle");
  const links = document.getElementById("nav-links");
  if (!nav || !menu || !links) return;

  const items = links.querySelectorAll(".nav-link");
  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("menu-open", open);
  }
  nav.classList.add("nav-ready");
  menu.hidden = false;
  menu.addEventListener("click", () => {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menu.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false);
      menu.focus();
    }
  });
  function closeOutside(event) {
    if (!nav.contains(event.target)) setMenu(false);
  }
  document.addEventListener("click", closeOutside);
  document.addEventListener("focusin", closeOutside);
  window
    .matchMedia("(min-width: 761px)")
    .addEventListener("change", () => setMenu(false));

  // A short footer can share its scroll position with Experience. Use the
  // selected fragment so both destinations work with browser history.
  function markDestination() {
    items.forEach((item) => {
      if (item.hash === window.location.hash)
        item.setAttribute("aria-current", "location");
      else item.removeAttribute("aria-current");
    });
  }
  items.forEach((item) => item.addEventListener("click", () => setMenu(false)));
  window.addEventListener("hashchange", markDestination);
  markDestination();
}

function initRecording() {
  const dialog = document.getElementById("maps-demo");
  if (!dialog?.showModal) return;
  const video = dialog.querySelector("video");
  let opener;
  document.querySelectorAll("[data-watch]").forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      event.preventDefault();
      opener = link;
      dialog.showModal();
      // Keep the native controls and download link available if playback is blocked.
      video.play().catch(() => {});
    });
  });
  dialog
    .querySelector(".close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    video.pause();
    opener?.focus({ preventScroll: true });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  ThemeManager.init();
  initNavigation();
  initRecording();
});
