let form = document.getElementById("formRegister");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Biar halaman tidak refresh

  // Ambil elemen input
  let nameEl = document.getElementById("inputName");
  let emailEl = document.getElementById("inputEmail");
  let passwordEl = document.getElementById("inputPassword");
  let retypeEl = document.getElementById("inputRetype");
  let termsEl = document.getElementById("inputTerms");

  // Ambil elemen untuk teks error
  let errorName = document.getElementById("errorName");
  let errorEmail = document.getElementById("errorEmail");
  let errorPassword = document.getElementById("errorPassword");
  let errorRetype = document.getElementById("errorRetype");
  let errorTerms = document.getElementById("errorTerms");

  // Reset semua error setiap kali tombol diklik
  errorName.innerText = "";
  errorEmail.innerText = "";
  errorPassword.innerText = "";
  errorRetype.innerText = "";
  errorTerms.innerText = "";

  nameEl.classList.remove("input-error");
  emailEl.classList.remove("input-error");
  passwordEl.classList.remove("input-error");
  retypeEl.classList.remove("input-error");

  let formValid = true;

  // 1. Cek Nama Kosong
  if (nameEl.value === "") {
    errorName.innerText = "This field can't be empty";
    nameEl.classList.add("input-error");
    formValid = false;
  }

  // 2. Cek Email Kosong
  if (emailEl.value === "") {
    errorEmail.innerText = "This field can't be empty";
    emailEl.classList.add("input-error");
    formValid = false;
  }

  // 3. Cek Password Kosong dan Kriteria (Minimal 8 huruf, 1 huruf besar, 1 simbol)
  let regexPassword = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
  if (passwordEl.value === "") {
    errorPassword.innerText = "This field can't be empty";
    passwordEl.classList.add("input-error");
    formValid = false;
  } else if (regexPassword.test(passwordEl.value) === false) {
    errorPassword.innerText =
      "Password needs to have a minimal of 8 characters, 1 uppercase and 1 symbol";
    passwordEl.classList.add("input-error");
    formValid = false;
  }

  // 4. Cek Retype Password
  if (retypeEl.value === "") {
    errorRetype.innerText = "This field can't be empty";
    retypeEl.classList.add("input-error");
    formValid = false;
  } else if (retypeEl.value !== passwordEl.value) {
    errorRetype.innerText = "Passwords do not match";
    retypeEl.classList.add("input-error");
    formValid = false;
  }

  // 5. Cek Checkbox
  if (termsEl.checked === false) {
    errorTerms.innerText = "You must agree to the terms";
    formValid = false;
  }

  // Kalau ada input yang salah, proses dihentikan
  if (formValid === false) {
    return;
  }

  // Ambil data lama dari Local Storage
  let dataDatabase = localStorage.getItem("dataUser");
  let arrayUser = [];

  if (dataDatabase !== null) {
    arrayUser = JSON.parse(dataDatabase);
  }

  // ARRAY METHOD 1: Menggunakan "find" untuk cek apakah email sudah ada [cite: 15, 19]
  let cekEmail = arrayUser.find(function (user) {
    return user.email === emailEl.value;
  });

  if (cekEmail !== undefined) {
    errorEmail.innerText = "Email is already registered";
    emailEl.classList.add("input-error");
    return;
  }

  // Bikin object user baru [cite: 14]
  let userBaru = {
    name: nameEl.value,
    email: emailEl.value,
    password: passwordEl.value,
  };

  // Masukkan ke array dan simpan ke localStorage [cite: 14, 19]
  arrayUser.push(userBaru);
  localStorage.setItem("dataUser", JSON.stringify(arrayUser));

  alert("Register berhasil! Silakan login.");
  window.location.href = "index.html"; // Pindah ke halaman login
});
