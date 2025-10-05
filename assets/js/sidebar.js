// assets/js/sidebar.js
function initSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const mainArea = document.querySelector(".main-area");
  const toggleBtn = document.getElementById("sidebarToggle");

  // Sidebar collapse toggle
  toggleBtn?.addEventListener("click", e => {
    e.preventDefault();
    sidebar.classList.toggle("collapsed");
    mainArea.classList.toggle("collapsed");
  });

  // Submenu toggle
  document.querySelectorAll(".nav-item.has-submenu > .nav-link").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const parent = link.parentElement;
      const arrow = link.querySelector(".arrow");
      parent.classList.toggle("menu-open");
      arrow?.classList.toggle("rotated");
    });
  });
}
