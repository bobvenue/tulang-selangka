document.addEventListener("DOMContentLoaded", () => {

  // SIDEBAR
  if (document.getElementById("sidebar")) {
    document.getElementById("sidebar").innerHTML = sidebar();
  }

  // USERNAME
  let nama = localStorage.getItem("nama");
  if (nama) {
    let el = document.getElementById("username");
    if (el) el.innerText = nama;
  }

  // FOTO
  const upload = document.getElementById("upload-photo");
  const img = document.getElementById("profile-preview");

  if (img) {
    let saved = localStorage.getItem("profilePhoto");
    if (saved) img.src = saved;
  }

  if (upload) {
    upload.addEventListener("change", function () {

      const file = this.files[0];
      if (!file) return;

      const reader = new FileReader();

      reader.onload = function (e) {
        img.src = e.target.result;
        localStorage.setItem("profilePhoto", e.target.result);
      };

      reader.readAsDataURL(file);
    });
  }

});
function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

// PROTECT PAGE
function protectPage() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}

// LOAD USER NAME
function loadUser() {
  let user = getUser();

  if (user) {
    let el = document.getElementById("username");
    if (el) el.innerText = user.nama;
  }
}