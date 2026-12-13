// ERREUR 1 : il manque le point devant "inscription" (c'est une classe).
// Sans le point, querySelector cherche une balise <inscription> et renvoie null.
const formulaire = document.querySelector(".inscription");
const champ = document.querySelector(".email");
const message = document.querySelector(".message");
const liste = document.querySelector(".liste");

// ERREUR 2 : localStorage renvoie du texte (string), pas un tableau.
// Il faut utiliser JSON.parse pour retrouver le tableau.
let inscrits = JSON.parse(localStorage.getItem("inscrits")) || [];

// Afficher les e-mails déjà sauvegardés au chargement
for (let i = 0; i < inscrits.length; i++) {
  const li = document.createElement("li");
  li.textContent = inscrits[i];
  liste.append(li);
}

// ERREUR 3 : l'événement s'appelle "submit", pas "onsubmit".
formulaire.addEventListener("submit", (e) => {
  // ERREUR 4 : il manque e.preventDefault(), la page se recharge à l'envoi.
  e.preventDefault();

  // ERREUR 5 : pour lire un champ de saisie on utilise .value, pas .textContent.
  const email = champ.value;
  inscrits.push(email);

  // ERREUR 6 : localStorage ne stocke que du texte,
  // il faut convertir le tableau avec JSON.stringify.
  localStorage.setItem("inscrits", JSON.stringify(inscrits));

  const li = document.createElement("li");
  // ERREUR 7 : innerHTML est dangereux (injection de code HTML/JS).
  // textContent affiche le texte tel quel.
  li.textContent = email;
  liste.append(li);
  message.textContent = `Merci ${email} !`;
  champ.value = "";
});

function effacer() {
  liste.replaceChildren();
  inscrits = [];
  localStorage.removeItem("inscrits");
  message.textContent = "";
}

// ERREUR 8 : effacer() avec parenthèses exécute la fonction tout de suite
// au chargement. Il faut passer la fonction sans parenthèses : effacer.
document.querySelector(".effacer").addEventListener("click", effacer);
