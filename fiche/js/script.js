// 1. Sélection des éléments
const carte = document.querySelector(".carte");
const photo = document.querySelector(".photo");
const nom = document.querySelector(".nom");
const filiere = document.querySelector(".filiere");
const competences = document.querySelector(".competences");
const details = document.querySelector(".details");
const boutonVoir = document.querySelector(".voir");
const boutonActiver = document.querySelector(".activer");

// 2. Modifier le nom et la filière
nom.textContent = "Ahmed Alaoui";
filiere.textContent = "Développement Digital";

// 3. Texte alternatif et largeur de l'image
photo.alt = "Photo de profil de Ahmed Alaoui";
photo.width = 80;

// 4. Créer un li par compétence
const listeCompetences = ["HTML", "CSS", "JavaScript", "Git"];

for (let i = 0; i < listeCompetences.length; i++) {
  const li = document.createElement("li");
  li.textContent = listeCompetences[i];
  competences.append(li);
}

// 5. Afficher / masquer les détails
boutonVoir.addEventListener("click", function () {
  details.classList.toggle("masque");

  if (details.classList.contains("masque")) {
    boutonVoir.textContent = "Voir les détails";
  } else {
    boutonVoir.textContent = "Masquer les détails";
  }
});

// 6. Activer / désactiver la carte
boutonActiver.addEventListener("click", function () {
  carte.classList.toggle("carte--active");
});

// 7. Clic sur une compétence = on la supprime (on écoute la liste)
competences.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.remove();
  }
});
