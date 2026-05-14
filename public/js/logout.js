import { auth }
from "./firebase-config.js";

import {
  signOut
}
from "https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js";

const logoutBtn =
document.getElementById("logoutBtn");

logoutBtn.addEventListener(
"click",

async ()=>{

  await signOut(auth);

  window.location.href =
  "login.html";

});