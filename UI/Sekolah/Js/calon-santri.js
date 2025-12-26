// Dummy Data (Initial Fallback)
const defaultStudents = [
  {
    id: 1,
    name: "Nurul",
    gender: "Perempuan",
    penguji: "",
    tanggal: "26 Januari 2025",
    kategori: "-",
    score: null,
  },
  {
    id: 2,
    name: "Hari",
    gender: "Laki-Laki",
    penguji: "Susanto, S.Pd",
    tanggal: "25 Januari 2025",
    kategori: "-",
    score: null,
  },
  {
    id: 3,
    name: "Aisyah",
    gender: "Perempuan",
    penguji: "Siti, S.Pd",
    tanggal: "24 Januari 2025",
    kategori: "-",
    score: null,
  },
];

// Load Students from LocalStorage or use Dummy
let students = JSON.parse(localStorage.getItem("students")) || defaultStudents;

// Save to LocalStorage helper
function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

// Add Student Manual (Simulation)
function addStudentManual() {
  const name = prompt("Masukkan Nama Santri:");
  if (!name) return;
  const gender = prompt("Masukkan Jenis Kelamin (Laki-Laki / Perempuan):");
  if (!gender) return;

  const newStudent = {
    id: Date.now(),
    name: name,
    gender: gender,
    penguji: "",
    tanggal: new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    kategori: "-",
    progres: "-",
  };

  students.push(newStudent);
  saveStudents();
  renderTable();
}

const examiners = [
  { id: 1, name: "Susanto, S.Pd", gender: "Laki-Laki" },
  { id: 2, name: "Budi, S.Pd", gender: "Laki-Laki" },
  { id: 3, name: "Siti, S.Pd", gender: "Perempuan" },
  { id: 4, name: "Amelia, S.Pd", gender: "Perempuan" },
  { id: 5, name: "Cantika, S.Pd", gender: "Perempuan" },
  { id: 6, name: "Sulastri, S.Pd", gender: "Perempuan" },
];

let currentStudentId = null;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("students")) {
    saveStudents();
  }
  renderTable();
});

// Render Table
function renderTable() {
  const tbody = document.getElementById("tableBody");
  const emptyState = document.getElementById("emptyState");
  tbody.innerHTML = "";

  if (students.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";
  students.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.gender}</td>
            <td>${student.penguji || "-"}</td>
            <td>
                <button class="action-btn edit" onclick="showDetail(${
                  student.id
                })">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
    tbody.appendChild(row);
  });
}

// Show Detail View
function showDetail(id) {
  const student = students.find((s) => s.id === id);
  if (!student) return;

  currentStudentId = id;

  document.getElementById("detailNama").textContent = student.name;
  document.getElementById("detailGender").textContent = student.gender;
  document.getElementById("detailPenguji").textContent = student.penguji || "-";
  document.getElementById("detailTanggal").textContent = student.tanggal;

  document.getElementById("tableView").style.display = "none";
  document.getElementById("detailView").style.display = "block";
}

// Show Table View
function showTable() {
  document.getElementById("tableView").style.display = "block";
  document.getElementById("detailView").style.display = "none";
  currentStudentId = null;
  renderTable();
}

// Sidebar Active State (Duplicate from script.js, or import if modular)
function setActive(element) {
  const items = document.querySelectorAll(".nav-item");
  items.forEach((item) => item.classList.remove("active"));
  element.classList.add("active");
}

// Mobile Sidebar Toggle (Copy from script.js)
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

function toggleDropdown() {
  document.getElementById("dropdownList").classList.toggle("show");
}

function selectPenguji(name) {
  document.getElementById("modalPenguji").value = name;
  document.getElementById("selectedPengujiText").textContent = name;
  document.getElementById("dropdownList").classList.remove("show");

  document.getElementById("dropdownHeader").classList.remove("error");
  document.getElementById("errorPenguji").style.display = "none";
}

// Close dropdown when clicking outside
window.addEventListener("click", (e) => {
  if (!e.target.closest(".custom-dropdown")) {
    const dropdown = document.getElementById("dropdownList");
    if (dropdown) dropdown.classList.remove("show");
  }
});

function openAssignModal() {
  if (!currentStudentId) return;
  const student = students.find((s) => s.id === currentStudentId);

  if (student.penguji) {
    alert("Penguji sudah ditambahkan. Tidak dapat menambah ulang.");
    return;
  }

  document.getElementById("modalNama").value = student.name;
  document.getElementById("modalGender").value = student.gender;
  document.getElementById("studentId").value = student.id;

  const dropdownList = document.getElementById("dropdownList");
  dropdownList.innerHTML = "";
  document.getElementById("modalPenguji").value = "";
  document.getElementById("selectedPengujiText").textContent = "Pilih Penguji";
  document.getElementById("dropdownHeader").classList.remove("error");
  document.getElementById("errorPenguji").style.display = "none";

  const filteredExaminers = examiners.filter(
    (ex) => ex.gender === student.gender
  );

  if (filteredExaminers.length === 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "dropdown-item";
    emptyDiv.textContent = "Tidak ada penguji tersedia";
    emptyDiv.style.color = "#9ca3af";
    dropdownList.appendChild(emptyDiv);
  } else {
    filteredExaminers.forEach((ex) => {
      const item = document.createElement("div");
      item.className = "dropdown-item";
      item.textContent = ex.name;
      item.onclick = () => selectPenguji(ex.name);

      if (student.penguji === ex.name) {
        selectPenguji(ex.name);
        item.classList.add("selected");
      }

      dropdownList.appendChild(item);
    });
  }

  document.getElementById("dropdownHeader").onclick = toggleDropdown;

  const modal = document.getElementById("modal");
  modal.style.display = "flex";
  setTimeout(() => modal.classList.add("active"), 10);
}

function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("active");
  setTimeout(() => {
    modal.style.display = "none";
    document.getElementById("assignForm").reset();
  }, 300);
}

function saveAssignment() {
  const pengujiInput = document.getElementById("modalPenguji");
  const pengujiName = pengujiInput.value;

  if (!pengujiName) {
    document.getElementById("errorPenguji").style.display = "block";
    document.getElementById("dropdownHeader").classList.add("error");
    return;
  }

  const index = students.findIndex((s) => s.id === currentStudentId);
  if (index !== -1) {
    students[index].penguji = pengujiName;
    saveStudents();
  }

  closeModal();

  document.getElementById("detailPenguji").textContent = pengujiName;

  const successModal = document.getElementById("successModal");
  successModal.style.display = "flex";
  setTimeout(() => {
    successModal.style.display = "none";
    showDetail(currentStudentId);
  }, 2000);
}

// Logout Function
function logout() {
  if (confirm("Apakah anda yakin ingin keluar?")) {
    window.location.href = "../UI/login.html";
  }
}
