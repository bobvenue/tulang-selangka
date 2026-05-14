function sidebar() {
  return `
  <div class="sidebar">
    <h2>🦴 Komunitas</h2>

    <a href="dashboard.html">Dashboard</a>
    <a href="profile.html">Profile</a>
    <a href="kegiatan.html">Kegiatan</a>
    <a href="artikel.html">Artikel</a>
    <a href="index.html">Logout</a>
  </div>
  `;
}

function topbar(title) {

  let user = JSON.parse(localStorage.getItem("user"));

  return `
  <div class="topbar">
    <h2>${title}</h2>

    <div class="profile">
      <img src="${user?.photo || 'images/default.jpg'}">
      <span>${user?.nama || 'User'}</span>
    </div>
  </div>
  `;
}