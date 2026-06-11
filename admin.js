import { db } from "./firebase.js";

import {
 collection,
 getDocs
}
from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

window.adminLogin =
async function(){

 const pass =
 document.getElementById(
 "adminPass"
 ).value;

 if(pass !== "999"){

   alert(
   "Wrong Password"
   );

   return;
 }

 document.getElementById(
 "loginBox"
 ).style.display =
 "none";

 document.getElementById(
 "adminPanel"
 ).style.display =
 "block";

 const snap =
 await getDocs(
 collection(
 db,
 "members"
 )
 );

 document.getElementById(
 "memberCount"
 ).innerHTML =
 "Members: " +
 snap.size;

 const memberList =
 document.getElementById(
 "memberList"
 );

 memberList.innerHTML = "";

 snap.forEach(doc=>{

  const d =
  doc.data();

  memberList.innerHTML += `
  <div class="winnerBox">

  <h3>${d.name}</h3>

  <p>${d.phone}</p>

  </div>
  `;

 });

}