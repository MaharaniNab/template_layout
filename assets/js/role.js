document.addEventListener("DOMContentLoaded", () => {
  initDashboard(initRoleTable); // panggil dashboard + halaman spesifik
});

function initRoleTable() {
  const tbody = document.querySelector("#roleTable tbody");
  const entriesSelect = document.getElementById("entriesSelect");
  const entryInfo = document.getElementById("entryInfo");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const openModal = document.getElementById("openModal");
  const addModal = document.getElementById("addModal");
  const cancelModal = document.getElementById("cancelModal");
  const saveRole = document.getElementById("saveRole");
  const roleName = document.getElementById("roleName");
  const searchInput = document.getElementById("searchInput");

  let roles = [];
  let filtered = roles;
  let currentPage = 1;
  let perPage = 10;

  function computePerPage() {
    if (entriesSelect.value === "all") return Math.max(1, filtered.length);
    const v = parseInt(entriesSelect.value, 10);
    return isNaN(v) ? 10 : v;
  }

  function updateTable() {
    perPage = computePerPage();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    const pageItems = filtered.slice(start, end);

    tbody.innerHTML = pageItems
      .map(
        (r, i) => `
        <tr>
          <td>${start + i + 1}</td>
          <td>${escapeHtml(r)}</td>
          <td><button class="btn-action"><i class="fa fa-gear"></i> Atur</button></td>
        </tr>`
      )
      .join("");

    entryInfo.textContent =
      total === 0
        ? "Showing 0 entries"
        : `Showing ${start + 1} to ${Math.min(end, total)} of ${total} entries`;

    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      updateTable();
    }
  });

  nextBtn.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (currentPage < totalPages) {
      currentPage++;
      updateTable();
    }
  });

  entriesSelect.addEventListener("change", () => {
    currentPage = 1;
    updateTable();
  });

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    filtered = q ? roles.filter((r) => r.toLowerCase().includes(q)) : roles.slice();
    currentPage = 1;
    updateTable();
  });

  openModal.addEventListener("click", () => {
    addModal.style.display = "flex";
    roleName.value = "";
    roleName.focus();
  });

  cancelModal.addEventListener("click", () => (addModal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === addModal) addModal.style.display = "none";
  });

  saveRole.addEventListener("click", () => {
    const name = roleName.value.trim();
    if (!name) return alert("Nama role tidak boleh kosong!");
    roles.push(name);
    filtered = roles.slice();
    currentPage = Math.ceil(filtered.length / computePerPage());
    addModal.style.display = "none";
    updateTable();
  });

  updateTable();
}
