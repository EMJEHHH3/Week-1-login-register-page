let formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", function (event) {
  event.preventDefault(); // Biar halaman tidak refresh

  let emailMasuk = document.getElementById("loginEmail");
  let passwordMasuk = document.getElementById("loginPassword");

  let errorEmail = document.getElementById("errorLoginEmail");
  let errorPassword = document.getElementById("errorLoginPassword");

  // Reset error
  errorEmail.innerText = "";
  errorPassword.innerText = "";
  emailMasuk.classList.remove("input-error");
  passwordMasuk.classList.remove("input-error");

  let bolehLogin = true;

  if (emailMasuk.value === "") {
    errorEmail.innerText = "This field can't be empty";
    emailMasuk.classList.add("input-error");
    bolehLogin = false;
  }

  if (passwordMasuk.value === "") {
    errorPassword.innerText = "This field can't be empty";
    passwordMasuk.classList.add("input-error");
    bolehLogin = false;
  }

  if (bolehLogin === false) {
    return;
  }

  // Ambil data array dari local storage
  let dataDatabase = localStorage.getItem("dataUser");
  let arrayUser = [];

  if (dataDatabase !== null) {
    arrayUser = JSON.parse(dataDatabase);
  }

  // ARRAY METHOD 2: Menggunakan "filter" untuk mencari user yang email dan password-nya cocok [cite: 15, 19]
  let hasilCari = arrayUser.filter(function (user) {
    return (
      user.email === emailMasuk.value && user.password === passwordMasuk.value
    );
  });

  // Kalau array hasil filter ada isinya, berarti login sukses
  if (hasilCari.length > 0) {
    let userYangLogin = hasilCari[0];

    // Tampilan sukses (mengubah isi body HTML)
    document.body.innerHTML = `
      <div style="text-align: center; margin-top: 100px;">
        <h1>Login Berhasil</h1>
        <p>Halo, ${userYangLogin.name}!</p>
        <a href="index.html" style="display:inline-block; margin-top:20px; color:#F97316;">Kembali ke halaman login</a>
      </div>
    `;
  } else {
    // Kalau array kosong, berarti salah password atau email tidak terdaftar
    errorPassword.innerText = "Email atau Password salah";
    passwordMasuk.classList.add("input-error");
    emailMasuk.classList.add("input-error");
  }
});
