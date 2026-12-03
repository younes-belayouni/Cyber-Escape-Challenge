const enigmes = [
  { titre: "Énigme 1 : Cryptographie",
    texte: "Le pirate a laissé un message chiffré (chiffre de César). Quel est le mot de passe ?",
    code: "SDUHIHX",
    indice: "Chaque lettre est décalée de 3 positions.",
    reponse: btoa("PAREFEU") },
  { titre: "Énigme 2 : Forensics",
    texte: "Voici un journal du serveur. Quelle adresse IP a réussi à pirater le compte admin ?",
    code: "10:01 192.168.1.12 login user OK\n10:02 45.33.12.9 login admin ECHEC\n10:02 45.33.12.9 login admin ECHEC\n10:03 45.33.12.9 login admin OK\n10:04 192.168.1.20 login admin ECHEC",
    indice: "Cherchez plusieurs échecs suivis d'un succès.",
    reponse: btoa("45.33.12.9") },
  { titre: "Énigme 3 : Web Security",
    texte: "Ce code construit une requête SQL à partir de la saisie. Comment s'appelle cette vulnérabilité ? (2 mots)",
    code: "query = \"SELECT * FROM users WHERE name='\" + saisie + \"'\";",
    indice: "On « injecte » du code dans la base de données.",
    reponse: btoa("INJECTIONSQL") }
];

let etape = 0;
const jeu = document.getElementById("ce-game");
const cadenas = document.getElementById("ce-lock");
const normaliser = s => s.toUpperCase().replace(/\s+/g, "");

function afficher() {
  document.getElementById("ce-progress").style.width = (etape / enigmes.length * 100) + "%";
  if (etape === enigmes.length) {
    cadenas.textContent = "🔓";
    jeu.innerHTML = '<div class="ce-card"><h3>🎉 Mission réussie ! Serveur libéré.</h3><button id="ce-restart">Rejouer</button></div>';
    document.getElementById("ce-restart").onclick = () => { etape = 0; cadenas.textContent = "🔒"; afficher(); };
    return;
  }
  const e = enigmes[etape];
  jeu.innerHTML = `<form class="ce-card"><h3>${e.titre}</h3><p>${e.texte}</p><pre></pre>
    <input aria-label="Votre réponse" placeholder="Votre réponse" required>
    <button>Vérifier</button><button type="button" id="ce-hint">Indice</button>
    <p id="ce-msg" role="status"></p></form>`;
  jeu.querySelector("pre").textContent = e.code;
  const msg = document.getElementById("ce-msg");
  document.getElementById("ce-hint").onclick = () => msg.textContent = "💡 " + e.indice;
  jeu.querySelector("form").onsubmit = ev => {
    ev.preventDefault();
    if (btoa(unescape(encodeURIComponent(normaliser(jeu.querySelector("input").value)))) === e.reponse) {
      etape++; afficher();
    } else {
      msg.textContent = "❌ Mauvaise réponse, réessayez.";
      cadenas.classList.remove("shake"); void cadenas.offsetWidth; cadenas.classList.add("shake");
    }
  };
}
afficher();
