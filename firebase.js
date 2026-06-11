import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQzVauxJ0HL5SHiUOwR3oYgLj-2UaAofY",
  authDomain: "contest-app22.firebaseapp.com",
  projectId: "contest-app22",
  storageBucket: "contest-app22.firebasestorage.app",
  messagingSenderId: "32247020965",
  appId: "1:32247020965:web:555deb4b9aedf02ad93c4c"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };