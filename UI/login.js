function handleLogin(event) {
  event.preventDefault();

  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  let isValid = true;

  removeError(usernameInput);
  removeError(passwordInput);

  if (!usernameInput.value.trim()) {
    showError(usernameInput, "Username wajib diisi");
    isValid = false;
  }

  if (!passwordInput.value.trim()) {
    showError(passwordInput, "Password wajib diisi");
    isValid = false;
  }

  if (isValid) {
    if (usernameInput.value === "admin" && passwordInput.value === "123") {
      window.location.href = "Sekolah/Html/kategori.html";
    } else if (
      usernameInput.value === "susanto" &&
      passwordInput.value === "123"
    ) {
      window.location.href = "Sekolah/Html/hasil-placement.html";
    } else {
      showError(passwordInput, "Username atau password salah");
      passwordInput.classList.add("error");
    }
  }
}

function showError(input, message) {
  input.classList.add("error");

  let msg = input.parentElement.querySelector(".error-msg");

  if (input.type === "password") {
    msg = input.parentElement.parentElement.querySelector(".error-msg");
    if (!msg) {
      msg = document.createElement("div");
      msg.className = "error-msg";
      input.parentElement.parentElement.appendChild(msg);
    }
  } else {
    if (!msg) {
      msg = document.createElement("div");
      msg.className = "error-msg";
      input.parentElement.appendChild(msg);
    }
  }

  msg.innerText = message;
  msg.style.display = "block";
}

function removeError(input) {
  input.classList.remove("error");
  let msg;
  if (input.type === "password") {
    msg = input.parentElement.parentElement.querySelector(".error-msg");
  } else {
    msg = input.parentElement.querySelector(".error-msg");
  }
  if (msg) msg.style.display = "none";
}

function togglePassword() {
  const input = document.getElementById("password");
  const icon = document.querySelector(".toggle-password");

  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  }
}

function forgotPassword() {
  alert("Silahkan hubungi admin untuk mereset password anda: 081234567890");
}
