// assets/js/components.js
async function loadComponent(id, url) {
  const res = await fetch(url);
  if (!res.ok) return;
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

async function initLayout() {
  await Promise.all([
    loadComponent("sidebar", "components/sidebar.html"),
    loadComponent("header", "components/header.html"),
    loadComponent("footer", "components/footer.html")
  ]);

  // aktifkan JS dari komponen
  if (typeof initSidebar === "function") initSidebar();
  if (typeof initHeader === "function") initHeader();

  // tandai menu aktif
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link, .nav-sub-link").forEach(link => {
    if (link.getAttribute("href") === path) {
      link.classList.add("active");
      const parent = link.closest(".has-submenu");
      if (parent) parent.classList.add("menu-open");
    }
  });
}

document.addEventListener("DOMContentLoaded", initLayout);
