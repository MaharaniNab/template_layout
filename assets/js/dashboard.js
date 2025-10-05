async function loadComponent(id, url) {
  const res = await fetch(url);
  if (!res.ok) return;
  const html = await res.text();
  document.getElementById(id).innerHTML = html;
}

async function initDashboard(callback) {
  await Promise.all([
    loadComponent("sidebar", "components/sidebar.html"),
    loadComponent("header", "components/header.html"),
    loadComponent("footer", "components/footer.html")
  ]);

  initSidebarToggle();
  initUserDropdown();

  if (typeof callback === "function") callback();
}

function initSidebarToggle() {
  const sidebar = document.querySelector(".sidebar");
  const mainArea = document.querySelector(".main-area");
  const toggleBtn = document.getElementById("sidebarToggle");

  toggleBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    sidebar.classList.toggle("collapsed");
    mainArea.classList.toggle("collapsed");
  });
}

function initUserDropdown() {
  const dropdownToggle = document.getElementById("userDropdown");
  const dropdownMenu = document.getElementById("userDropdownMenu");
  const logoutBtn = document.getElementById("logoutBtn");

  if (!dropdownToggle || !dropdownMenu) return;

  dropdownToggle.addEventListener("click", (e) => {
    e.preventDefault();
    dropdownMenu.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove("show");
    }
  });

  logoutBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    sessionStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
  });
}
