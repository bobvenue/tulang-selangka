import { auth }
from "./firebase-config.js";

import {
  onAuthStateChanged
}
from "https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js";

onAuthStateChanged(auth,(user)=>{

  if(!user){

    window.location.href =
    "login.html";

  }

});