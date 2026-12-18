(() => {
  const sidebar = document.querySelector("#mdbook-sidebar");
  const toggle = document.querySelector("#mdbook-sidebar-toggle");
  const checkbox = document.querySelector("#mdbook-sidebar-toggle-anchor");
  if (!sidebar || !toggle || !checkbox) return;

  const narrow = window.matchMedia("(max-width: 899px)");
  const activeLink = sidebar.querySelector("a.active");
  activeLink?.setAttribute("aria-current", "page");
  sidebar.setAttribute("aria-label", "Daftar isi buku");
  toggle.setAttribute("aria-label", "Daftar isi");
  toggle.setAttribute("aria-expanded", String(checkbox.checked));
  toggle.setAttribute("title", "Daftar isi");
  toggle.setAttribute("role", "button");
  toggle.tabIndex = 0;

  function closeSidebar(restoreFocus = false) {
    if (!narrow.matches || !checkbox.checked) return;
    toggle.click();
    if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggle.click();
    if (narrow.matches && checkbox.checked) {
      (activeLink || sidebar.querySelector("a"))?.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSidebar(true);
    }
  });
  document.addEventListener("click", (event) => {
    if (event.target !== checkbox && !sidebar.contains(event.target) && !toggle.contains(event.target)) {
      closeSidebar();
    }
  });
  narrow.addEventListener("change", () => closeSidebar(sidebar.contains(document.activeElement)));
  closeSidebar();
})();
