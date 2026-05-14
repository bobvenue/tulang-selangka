import { auth, db }
from "./firebase-config.js";

import {

  onAuthStateChanged

}
from "https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js";

import {

  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot

}
from "https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js";

/* ELEMENT */

const welcomeText =
document.getElementById(
  "welcomeText"
);

const profileName =
document.getElementById(
  "profileName"
);

const postBtn =
document.getElementById(
  "postBtn"
);

const postInput =
document.getElementById(
  "postInput"
);

const postFeed =
document.getElementById(
  "postFeed"
);

/* USER */

let currentUser = null;

/* AUTH */

onAuthStateChanged(

auth,

(user)=>{

  if(user){

    currentUser = user;

    /* USERNAME */

    const username =
    user.displayName || "User";

    /* UI */

    welcomeText.innerHTML = `
      Good Evening,
      <br>
      ${username}
    `;

    profileName.innerText =
    username;

  }

});

/* CREATE POST */

postBtn.addEventListener(

"click",

async ()=>{

  const text =
  postInput.value;

  if(text.trim() === ""){

    return;

  }

  try{

    await addDoc(

      collection(db,"posts"),

      {

        uid:
        currentUser.uid,

        username:
        currentUser.displayName,

        text:text,

        createdAt:
        serverTimestamp()

      }

    );

    /* CLEAR INPUT */

    postInput.value = "";

  }catch(error){

    console.log(error);

  }

});

/* REALTIME POSTS */

const q = query(

  collection(db,"posts"),

  orderBy(
    "createdAt",
    "desc"
  )

);

onSnapshot(

q,

(snapshot)=>{

  postFeed.innerHTML = "";

  snapshot.forEach((doc)=>{

    const post =
    doc.data();

    postFeed.innerHTML += `

      <div class="post">

        <div class="post-user">

          ${post.username}

        </div>

        <div class="post-text">

          ${post.text}

        </div>

      </div>

    `;

  });

});