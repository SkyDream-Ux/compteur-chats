let chats = JSON.parse(localStorage.getItem("chats-liste")) || [];

const affichage = document.querySelector("#compteur");
const liste = document.querySelector("#liste-chats");
const formulaire = document.querySelector("#formulaire-chat");
const champNom = document.querySelector("#nom-chat");
const boutonReset = document.querySelector("#bouton-reset");

function sauvegarder() {
  localStorage.setItem("chats-liste", JSON.stringify(chats));
}

function afficher() {
  affichage.textContent = chats.length;
  liste.innerHTML = "";
  chats.forEach((chat, index) => {
    const element = document.createElement("li");
    element.textContent = chat.nom + " — " + chat.date + " ";
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.textContent = "✕";
    boutonSupprimer.addEventListener("click", () => {
      chats.splice(index, 1);
      sauvegarder();
      afficher();
    });
    element.appendChild(boutonSupprimer);
    liste.appendChild(element);
  });
}

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = champNom.value.trim();
  if (!nom) return;
  chats.push({ nom: nom, date: new Date().toISOString().slice(0, 10) });
  champNom.value = "";
  sauvegarder();
  afficher();
});

boutonReset.addEventListener("click", () => {
  chats = [];
  sauvegarder();
  afficher();
});

afficher();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}


