function initHeader() {
  const userDropdown = document.getElementById("userDropdown");
  const dropdownMenu = document.getElementById("userMenuDropdown");

  if (userDropdown && dropdownMenu) {
    userDropdown.addEventListener("click", (e) => {
      e.preventDefault();
      dropdownMenu.classList.toggle("show");
    });

    // Tutup dropdown jika klik di luar
    document.addEventListener("click", (e) => {
      if (!userDropdown.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove("show");
      }
    });
  }

  // Tombol keluar
  const logoutBtn = document.querySelector(".btn.logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      sessionStorage.clear();
      window.location.href = "login.html";
    });
  }
}
