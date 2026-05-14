import { initializeApp } from "https://www.gstatic.com/firebasejs/11.7.1/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js";

/* CONFIG FIREBASE */
const firebaseConfig = {

  apiKey: "AIzaSyAVRdq-H1iRKF_z6O_5e6jj4BnGRDyATDM",

  authDomain:
  "tulang-selangka.firebaseapp.com",

  projectId:
  "tulang-selangka",

  storageBucket:
  "tulang-selangka.firebasestorage.app",

  messagingSenderId:
  "658817659112",

  appId:
  "1:658817659112:web:d14fa68c88eedb07ea595d",

  measurementId:
  "G-3M14WL01HV"
};

/* CONNECT FIREBASE */
const app =
initializeApp(firebaseConfig);

/* AUTH */
const auth =
getAuth(app);

/* DATABASE */
const db =
getFirestore(app);

export {
  auth,
  db
};