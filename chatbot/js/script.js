const chat = document.querySelector(".chat");
const zoneMessages = document.querySelector(".messages");
const formulaire = document.querySelector(".formulaire");
const champ = document.querySelector(".champ");
const boutonTheme = document.querySelector(".theme");
const boutonEffacer = document.querySelector(".effacer");

// ===== Le cerveau de Nova (remplacez par votre version si elle est différente) =====
const reponses = [
  { mot: "bonjour", texte: "Bonjour ! Comment puis-je vous aider ?" },
  { mot: "salut", texte: "Salut ! Je suis Nova." },
  { mot: "merci", texte: "Avec plaisir !" },
  { mot: "aide", texte: "Posez-moi une question, je ferai de mon mieux." }
];

function repondre(question) {
  const q = question.toLowerCase();
  for (let i = 0; i < reponses.length; i++) {
    if (q.includes(reponses[i].mot)) {
      return reponses[i].texte;
    }
  }
  return "Désolé, je n'ai pas compris.";
}
// ====================================================================================

const BIENVENUE = "Bonjour, je suis Nova. Posez-moi une question !";
let historique = [];

// 1. Créer une bulle et défiler en bas
function afficherMessage(texte, auteur) {
  const bulle = document.createElement("div");
  bulle.classList.add("message");
  bulle.classList.add("message--" + auteur); // bot ou user
  bulle.textContent = texte;
  zoneMessages.append(bulle);
  zoneMessages.scrollTop = zoneMessages.scrollHeight;
}

// 3. Ajouter à l'historique + sauvegarder
function ajouterHistorique(texte, auteur) {
  historique.push({ texte: texte, auteur: auteur });
  localStorage.setItem("historique", JSON.stringify(historique));
}

function afficherBienvenue() {
  afficherMessage(BIENVENUE, "bot");
}

// 2. Envoi du formulaire
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();

  const texte = champ.value.trim();
  if (texte === "") {
    return; // message vide refusé
  }

  afficherMessage(texte, "user");
  ajouterHistorique(texte, "user");

  const reponse = repondre(texte);
  afficherMessage(reponse, "bot");
  ajouterHistorique(reponse, "bot");

  champ.value = "";
  champ.focus();
});

// 4. Thème clair / sombre
function appliquerTheme(sombre) {
  if (sombre) {
    chat.classList.add("chat--sombre");
    boutonTheme.textContent = "Mode clair";
  } else {
    chat.classList.remove("chat--sombre");
    boutonTheme.textContent = "Mode sombre";
  }
}

boutonTheme.addEventListener("click", function () {
  const sombre = !chat.classList.contains("chat--sombre");
  appliquerTheme(sombre);
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});

// 5. Effacer la conversation
boutonEffacer.addEventListener("click", function () {
  zoneMessages.replaceChildren();
  historique = [];
  localStorage.removeItem("historique");
  afficherBienvenue();
});

// 3 + 4. Au chargement
appliquerTheme(localStorage.getItem("theme") === "sombre");

const sauvegarde = localStorage.getItem("historique");
if (sauvegarde !== null) {
  historique = JSON.parse(sauvegarde);
}

if (historique.length === 0) {
  afficherBienvenue();
} else {
  for (let i = 0; i < historique.length; i++) {
    afficherMessage(historique[i].texte, historique[i].auteur);
  }
}
