// Load Students from LocalStorage
let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

let currentStudentId = null;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderTable();
  setupScoreListener();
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
  students.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.score !== null ? student.score : "-"}</td>
            <td>${student.penguji}</td>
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
  document.getElementById("detailScore").textContent =
    student.score !== null ? student.score : "-";
  document.getElementById("detailCategory").textContent = student.category;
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

function openScoreModal() {
  if (!currentStudentId) return;
  const student = students.find((s) => s.id === currentStudentId);

  if (student.score !== null) {
    alert("Nilai sudah ada. Tidak dapat mengubah nilai yang sudah tersimpan.");
    return;
  }

  document.getElementById("inputScore").value = "";
  document.getElementById("inputCategory").value = "";

  document.getElementById("modalNama").value = student.name;
  document.getElementById("modalGender").value = student.gender;
  document.getElementById("studentId").value = student.id;

  document.getElementById("errorScore").style.display = "none";
  document.getElementById("inputScore").classList.remove("error");

  const modal = document.getElementById("modal");
  modal.style.display = "flex";
  setTimeout(() => modal.classList.add("active"), 10);
}

function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("active");
  setTimeout(() => {
    modal.style.display = "none";
    document.getElementById("scoreForm").reset();
  }, 300);
}

function setupScoreListener() {
  const scoreInput = document.getElementById("inputScore");
  const categoryInput = document.getElementById("inputCategory");

  scoreInput.addEventListener("input", (e) => {
    const score = parseInt(e.target.value);
    if (isNaN(score)) {
      categoryInput.value = "";
      return;
    }

    const storedCategories = localStorage.getItem("categories");
    if (!storedCategories) {
      categoryInput.value = "Belum ada kategori";
      return;
    }

    const categories = JSON.parse(storedCategories);

    categories.sort((a, b) => a.nilai - b.nilai);

    let match = null;

    if (categories.length > 0) {
      match = categories[0].nama;
      for (let i = 0; i < categories.length; i++) {
        if (score >= categories[i].nilai) {
          match = categories[i].nama;
        }
      }
    }

    categoryInput.value = match || "-";
  });
}

function saveScore() {
  const scoreInput = document.getElementById("inputScore");
  const categoryInput = document.getElementById("inputCategory");
  const score = parseInt(scoreInput.value);

  if (isNaN(score) || scoreInput.value === "") {
    document.getElementById("errorScore").style.display = "block";
    scoreInput.classList.add("error");
    return;
  }

  const index = students.findIndex((s) => s.id === currentStudentId);
  if (index !== -1) {
    students[index].score = score;
    students[index].category = categoryInput.value;
    saveStudents();
  }

  closeModal();

  document.getElementById("detailScore").textContent = score;
  document.getElementById("detailCategory").textContent = categoryInput.value;

  const successModal = document.getElementById("successModal");
  successModal.style.display = "flex";
  setTimeout(() => {
    successModal.style.display = "none";
  }, 2000);
}

// Mobile Sidebar Toggle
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

function setActive(element) {
  const items = document.querySelectorAll(".nav-item");
  items.forEach((item) => item.classList.remove("active"));
  element.classList.add("active");
}

function logout() {
  if (confirm("Apakah anda yakin ingin keluar?")) {
    window.location.href = "../../login.html";
  }
}
