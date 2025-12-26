// Dummy Data
let categories = [
  {
    id: 1,
    name: "Juz Amma",
    nilai: 65,
    ciri: "Bisa membaca mushaf lancar, hafal surat-surat pendek (An-Nas-An-Naba)",
    fokus: "Mulai tahfidz teratur, perkuat tajwid",
    pembimbing: ["Sulastri, S.Pd", "Susanto, S.Pd"],
  },
];
let currentId = 2;
let isEditing = false;
let editId = null;

document.addEventListener("DOMContentLoaded", () => {
  renderTable();
});

// Logout Function
function logout() {
  if (confirm("Apakah anda yakin ingin keluar?")) {
    window.location.href = "login.html";
  }
}

// Render Table
function renderTable() {
  const tableBody = document.getElementById("tableBody");
  const emptyState = document.getElementById("emptyState");

  tableBody.innerHTML = "";

  if (categories.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td colspan="4" style="text-align: center; color: #6b7280; padding: 40px;">
                Belum ada data kategori
            </td>
        `;
    tableBody.appendChild(row);
    if (emptyState) emptyState.style.display = "none";
  } else {
    if (emptyState) emptyState.style.display = "none";

    categories.forEach((cat) => {
      const row = document.createElement("tr");
      row.innerHTML = `
                <td><a href="#" class="category-link" onclick="showDetail(${cat.id})">${cat.name}</a></td>
                <td>${cat.nilai}</td>
                <td>${cat.fokus}</td>
                <td>
                    <button class="action-btn edit" onclick="openModal('edit', ${cat.id})">
                        <i class="fas fa-pen"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteData(${cat.id})">
                        <i class="fas fa-trash-can"></i>
                    </button>
                </td>
            `;
      tableBody.appendChild(row);
    });
  }
}

// View Switching
function showDetail(id) {
  const cat = categories.find((c) => c.id === id);
  if (!cat) return;

  document.getElementById("detailNama").innerText = cat.name;
  document.getElementById("detailNilai").innerText = cat.nilai;
  document.getElementById("detailCiri").innerText = cat.ciri;
  document.getElementById("detailFokus").innerText = cat.fokus;

  const pembimbingList = document.getElementById("detailPembimbing");
  pembimbingList.innerHTML = "";
  cat.pembimbing.forEach((p) => {
    const li = document.createElement("li");
    li.innerText = p;
    pembimbingList.appendChild(li);
  });

  document.getElementById("tableView").style.display = "none";
  document.getElementById("detailView").style.display = "block";
  document.querySelector(".fab").style.display = "none";
}

function showTable() {
  document.getElementById("tableView").style.display = "block";
  document.getElementById("detailView").style.display = "none";
  document.querySelector(".fab").style.display = "flex";
}

// Dynamic Mentors in Modal
function addMentorInput(value = "") {
  const container = document.getElementById("pembimbingContainer");
  const div = document.createElement("div");
  div.className = "mentor-row";
  div.innerHTML = `
        <input type="text" class="mentor-input" value="${value}" placeholder="Nama Pembimbing">
        <button type="button" class="delete-mentor-btn" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
  container.appendChild(div);
}

// Open Modal
function openModal(mode, id = null) {
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const form = document.getElementById("kategoriForm");
  const container = document.getElementById("pembimbingContainer");

  document
    .querySelectorAll(".error-text")
    .forEach((el) => (el.style.display = "none"));
  document
    .querySelectorAll("input.error")
    .forEach((el) => el.classList.remove("error"));

  modal.style.display = "flex";
  container.innerHTML = "";

  if (mode === "edit") {
    isEditing = true;
    editId = id;
    modalTitle.innerText = "Edit Kategori";

    const cat = categories.find((c) => c.id === id);
    if (cat) {
      document.getElementById("namaKategori").value = cat.name;
      document.getElementById("nilaiAmbang").value = cat.nilai;
      document.getElementById("ciriCiri").value = cat.ciri;
      document.getElementById("fokusPembelajaran").value = cat.fokus;

      if (cat.pembimbing && cat.pembimbing.length > 0) {
        cat.pembimbing.forEach((p) => addMentorInput(p));
      } else {
        addMentorInput();
      }
    }
  } else {
    isEditing = false;
    editId = null;
    modalTitle.innerText = "Tambah Kategori";
    form.reset();
    addMentorInput();
  }
}

// Close Modal
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

window.onclick = function (event) {
  const modal = document.getElementById("modal");
  if (event.target == modal) {
    closeModal();
  }
};

// Save Data
function saveData() {
  const nameInput = document.getElementById("namaKategori");
  const nilaiInput = document.getElementById("nilaiAmbang");
  const ciri = document.getElementById("ciriCiri").value;
  const fokus = document.getElementById("fokusPembelajaran").value;

  document.getElementById("errorNama").style.display = "none";
  document.getElementById("errorNilai").style.display = "none";
  nameInput.classList.remove("error");
  nilaiInput.classList.remove("error");

  let isValid = true;

  if (!nameInput.value.trim()) {
    document.getElementById("errorNama").style.display = "block";
    nameInput.classList.add("error");
    isValid = false;
  }

  if (!nilaiInput.value.trim()) {
    document.getElementById("errorNilai").style.display = "block";
    nilaiInput.classList.add("error");
    isValid = false;
  }

  if (!isValid) return;

  const mentorInputs = document.querySelectorAll(".mentor-input");
  const pembimbing = Array.from(mentorInputs)
    .map((input) => input.value.trim())
    .filter((val) => val !== "");

  const name = nameInput.value;
  const nilai = nilaiInput.value;

  if (isEditing) {
    const index = categories.findIndex((c) => c.id === editId);
    if (index !== -1) {
      categories[index] = { id: editId, name, nilai, ciri, fokus, pembimbing };
    }
  } else {
    categories.push({ id: currentId++, name, nilai, ciri, fokus, pembimbing });
  }

  closeModal();
  renderTable();

  const successModal = document.getElementById("successModal");
  successModal.style.display = "flex";

  setTimeout(() => {
    successModal.style.display = "none";
  }, 2000);
}

// Delete Data
function deleteData(id) {
  if (confirm("Apakah anda yakin ingin menghapus data ini?")) {
    categories = categories.filter((c) => c.id !== id);
    renderTable();
  }
}

function setActive(element) {
  const items = document.querySelectorAll(".nav-item");
  items.forEach((item) => item.classList.remove("active"));
  element.classList.add("active");
}

// Sidebar Toggle Logic
document.addEventListener("DOMContentLoaded", () => {
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebar = document.querySelector(".sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  if (sidebarToggle && sidebar && sidebarOverlay) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.add("active");
      sidebarOverlay.classList.add("active");
    });

    sidebarOverlay.addEventListener("click", () => {
      sidebar.classList.remove("active");
      sidebarOverlay.classList.remove("active");
    });
  }
});
