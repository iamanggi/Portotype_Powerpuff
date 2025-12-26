let defaultCategories = [];

let categories =
  JSON.parse(localStorage.getItem("categories")) || defaultCategories;
let nextId =
  categories.length > 0 ? Math.max(...categories.map((c) => c.id)) + 1 : 1;

function saveToLocalStorage() {
  localStorage.setItem("categories", JSON.stringify(categories));
}

const tableBody = document.getElementById("tableBody");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const form = document.getElementById("kategoriForm");
const pembimbingContainer = document.getElementById("pembimbingContainer");
const successModal = document.getElementById("successModal");

const tableView = document.getElementById("tableView");
const detailView = document.getElementById("detailView");

document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("categories")) {
    saveToLocalStorage();
  }
  renderTable();
});

function renderTable() {
  tableBody.innerHTML = "";

  if (categories.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  categories.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td><a href="#" class="category-link" onclick="viewDetail(${
              item.id
            })">${item.nama}</a></td>
            <td>${item.nilai}</td>
            <td>${item.fokus.substring(0, 50)}...</td>
            <td>
                <button class="action-btn edit" onclick="openModal('edit', ${
                  item.id
                })">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete" onclick="deleteCategory(${
                  item.id
                })">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
    tableBody.appendChild(row);
  });
}

function viewDetail(id) {
  const category = categories.find((c) => c.id === id);
  if (!category) return;

  const mainHeader = document.querySelector("header");
  if (mainHeader) mainHeader.style.display = "none";

  document.getElementById("detailNama").innerText = category.nama;
  document.getElementById("detailNilai").innerText = category.nilai;
  document.getElementById("detailCiri").innerText = category.ciri || "-";
  document.getElementById("detailFokus").innerText = category.fokus || "-";

  const pList = document.getElementById("detailPembimbing");
  pList.innerHTML = "";

  if (category.pembimbing && category.pembimbing.length > 0) {
    category.pembimbing.forEach((p) => {
      const li = document.createElement("li");
      li.innerText = p;
      pList.appendChild(li);
    });
  } else {
    pList.innerHTML = "<li>-</li>";
  }

  tableView.style.display = "none";
  detailView.style.display = "block";
}

function showTable() {
  const mainHeader = document.querySelector("header");
  if (mainHeader) mainHeader.style.display = "flex";

  detailView.style.display = "none";
  tableView.style.display = "block";
}

function openModal(mode, id = null) {
  modal.style.display = "flex";
  document.getElementById("errorNama").style.display = "none";
  document.getElementById("errorNilai").style.display = "none";
  document.getElementById("errorPembimbing").style.display = "none";
  document.getElementById("namaKategori").classList.remove("error");

  if (mode === "add") {
    modalTitle.innerText = "Tambah Kategori";
    document.getElementById("kategoriId").value = "";
    form.reset();
    pembimbingContainer.innerHTML = "";
    addMentorInput();
  } else {
    modalTitle.innerText = "Edit Kategori";
    const category = categories.find((c) => c.id === id);

    document.getElementById("kategoriId").value = category.id;
    document.getElementById("namaKategori").value = category.nama;
    document.getElementById("nilaiAmbang").value = category.nilai;
    document.getElementById("ciriCiri").value = category.ciri;
    document.getElementById("fokusPembelajaran").value = category.fokus;

    pembimbingContainer.innerHTML = "";
    if (category.pembimbing && category.pembimbing.length > 0) {
      category.pembimbing.forEach((mentor) => addMentorInput(mentor));
    } else {
      addMentorInput();
    }
  }
}

function closeModal() {
  modal.style.display = "none";
}

function addMentorInput(value = "") {
  const div = document.createElement("div");
  div.className = "mentor-row";
  div.innerHTML = `
        <input type="text" class="mentor-input" placeholder="Nama Pembimbing" value="${value}" required>
        <button type="button" class="delete-mentor-btn" onclick="removeMentorInput(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
  pembimbingContainer.appendChild(div);
}

function removeMentorInput(btn) {
  btn.parentElement.remove();
}

function saveData() {
  const id = document.getElementById("kategoriId").value;
  const name = document.getElementById("namaKategori").value.trim();
  const nilai = document.getElementById("nilaiAmbang").value;
  const ciri = document.getElementById("ciriCiri").value;
  const fokus = document.getElementById("fokusPembelajaran").value;

  let isValid = true;

  if (!name) {
    document.getElementById("errorNama").style.display = "block";
    document.getElementById("namaKategori").classList.add("error");
    isValid = false;
  }

  if (!nilai) {
    document.getElementById("errorNilai").style.display = "block";
    document.getElementById("nilaiAmbang").classList.add("error");
    isValid = false;
  }

  const mentorInputs = document.querySelectorAll(".mentor-input");
  let mentors = [];
  let hasEmptyMentor = false;

  mentorInputs.forEach((input) => {
    const val = input.value.trim();
    if (!val) {
      hasEmptyMentor = true;
      input.classList.add("error");
    } else {
      input.classList.remove("error");
      mentors.push(val);
    }
  });

  if (hasEmptyMentor) {
    document.getElementById("errorPembimbing").style.display = "block";
    isValid = false;
  }

  if (!isValid) return;

  if (id) {
    const index = categories.findIndex((c) => c.id == id);
    categories[index] = {
      id: parseInt(id),
      nama: name,
      nilai: parseInt(nilai),
      ciri,
      fokus,
      pembimbing: mentors,
    };
  } else {
    categories.push({
      id: nextId++,
      nama: name,
      nilai: parseInt(nilai),
      ciri,
      fokus,
      pembimbing: mentors,
    });
  }

  saveToLocalStorage();
  closeModal();
  renderTable();
  showSuccess();
}

function deleteCategory(id) {
  if (confirm("Apakah Anda yakin ingin menghapus kategori ini?")) {
    categories = categories.filter((c) => c.id !== id);
    saveToLocalStorage();
    renderTable();
  }
}

function showSuccess() {
  successModal.style.display = "flex";
  setTimeout(() => {
    successModal.style.display = "none";
    successModal.style.opacity = 0;
  }, 2000);
}

const sidebar = document.querySelector(".sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const overlay = document.getElementById("sidebarOverlay");

if (sidebarToggle) {
  sidebarToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
  });
}

if (overlay) {
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });
}
function setActive(element) {
  document
    .querySelectorAll(".nav-item")
    .forEach((el) => el.classList.remove("active"));
  element.classList.add("active");
}

function logout() {
  if (confirm("Apakah anda yakin ingin keluar?")) {
    window.location.href = "../../login.html";
  }
}
