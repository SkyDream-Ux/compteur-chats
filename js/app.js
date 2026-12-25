let nombreChats = Number(localStorage.getItem("chats")) || 0;

const affichage = document.querySelector("#compteur");
const boutonPlus = document.querySelector("#bouton-plus");
const boutonReset = document.querySelector("#bouton-reset");

function mettreAJour() {
  affichage.textContent = nombreChats;
  localStorage.setItem("chats", nombreChats);
}

mettreAJour();

boutonPlus.addEventListener("click", () => {
  nombreChats++;
  mettreAJour();
});

boutonReset.addEventListener("click", () =>{
    nombreChats = 0;
    mettreAJour();
})

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}


