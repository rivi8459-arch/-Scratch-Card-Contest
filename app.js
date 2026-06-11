import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

let currentCards = [];
let revealedCount = 0;

window.joinContest = async function () {

  const name =
    document.getElementById("name").value.trim();

  const phone =
    document.getElementById("phone").value.trim();

  if (!name || !phone) {
    alert("Name and Phone Required");
    return;
  }

  // Phone validation (10 digit)

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Phone Number Must Be 10 Digits");
    return;
  }

  // Settings

  let maxMembers = 20;

  try {

    const settingsRef =
      doc(db, "settings", "main");

    const settingsSnap =
      await getDoc(settingsRef);

    if (settingsSnap.exists()) {

      maxMembers =
        settingsSnap.data().maxMembers || 20;

    }

  } catch (e) {

    console.log(e);

  }

  // Members

  const membersSnap =
    await getDocs(
      collection(db, "members")
    );

  // Contest Full

  if (
    membersSnap.size >= maxMembers
  ) {

    alert(
      "Contest Full"
    );

    return;
  }

  // Duplicate Phone Check

  let alreadyJoined = false;

  membersSnap.forEach(docItem => {

    const data =
      docItem.data();

    if (
      data.phone === phone
    ) {

      alreadyJoined = true;

    }

  });

  if (alreadyJoined) {

    alert(
      "This Number Already Joined"
    );

    return;
  }

  const playerNumber =
    membersSnap.size + 1;

  // Save Member

  await addDoc(
    collection(db, "members"),
    {
      name,
      phone,
      playerNumber,
      joinedAt:
        new Date()
    }
  );

  // Reset Cards

  revealedCount = 0;

  document.getElementById(
    "card1"
  ).innerHTML = "🎁";

  document.getElementById(
    "card2"
  ).innerHTML = "🎁";

  document.getElementById(
    "card3"
  ).innerHTML = "🎁";

  document.getElementById(
    "result"
  ).innerHTML = "";

  // Secret Winner

  if (
    playerNumber === 6
  ) {

    currentCards =
      [7,7,7];

    await addDoc(
      collection(
        db,
        "winners"
      ),
      {
        name,
        phone,
        playerNumber,
        createdAt:
          new Date()
      }
    );

  } else {

    currentCards =
      [7,7,3];

  }

  document.getElementById(
    "gameArea"
  ).style.display =
    "block";

  alert(
    "Contest Joined Successfully!"
  );

};

window.revealCard =
function(cardNo){

  const card =
    document.getElementById(
      "card"+cardNo
    );

  if (
    card.innerHTML !== "🎁"
  ) {
    return;
  }

  card.innerHTML =
    currentCards[
      cardNo - 1
    ];

  revealedCount++;

  if (
    revealedCount === 3
  ) {

    if (
      currentCards[0] === currentCards[1]
      &&
      currentCards[1] === currentCards[2]
    ) {

      document.getElementById(
        "result"
      ).innerHTML =
        "🏆 JACKPOT WINNER";

    } else {

      document.getElementById(
        "result"
      ).innerHTML =
        "❌ Better Luck Next Time";

    }

  }

};