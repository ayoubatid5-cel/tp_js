const formulaire = document.querySelector(".ajout");
const champ = document.querySelector(".ajout__champ");
const compteur = document.querySelector(".compteur");
const liste = document.querySelector(".liste");

// Tableau des tâches : { texte, terminee }
let taches = [];

// 5. Sauvegarder dans localStorage
function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// 4. Compteur des tâches non terminées
function mettreAJourCompteur() {
  let nb = 0;
  for (let i = 0; i < taches.length; i++) {
    if (taches[i].terminee === false) {
      nb++;
    }
  }
  if (nb > 1) {
    compteur.textContent = nb + " tâches restantes";
  } else {
    compteur.textContent = nb + " tâche restante";
  }
}

// 2. Afficher toutes les tâches
function afficher() {
  liste.replaceChildren();

  for (let i = 0; i < taches.length; i++) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taches[i].texte;
    if (taches[i].terminee) {
      span.classList.add("terminee");
    }

    // 3. Clic sur le texte : terminée / non terminée
    span.addEventListener("click", function () {
      taches[i].terminee = !taches[i].terminee;
      sauvegarder();
      afficher();
    });

    const bouton = document.createElement("button");
    bouton.textContent = "Supprimer";

    // 2. Supprimer de la page et du tableau
    bouton.addEventListener("click", function () {
      taches.splice(i, 1);
      sauvegarder();
      afficher();
    });

    li.append(span, bouton);
    liste.append(li);
  }

  mettreAJourCompteur();
}

// 1. Ajouter une tâche
formulaire.addEventListener("submit", function (e) {
  e.preventDefault(); // pas de rechargement

  const texte = champ.value.trim();
  if (texte === "") {
    return; // tâche vide refusée
  }

  taches.push({ texte: texte, terminee: false });
  champ.value = "";
  sauvegarder();
  afficher();
});

// 6. Échap vide le champ
champ.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    champ.value = "";
  }
});

// 5. Au chargement : récupérer les tâches sauvegardées
const sauvegarde = localStorage.getItem("taches");
if (sauvegarde !== null) {
  taches = JSON.parse(sauvegarde);
}
afficher();
