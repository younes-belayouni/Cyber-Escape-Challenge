const enigmes = [
  { titre: "Énigme 1 : Cryptographie",
    texte: "Le message du pirate est protégé par deux couches. Quel est le mot de passe ?",
    code: "WkxVQVBVTFNTTA==",
    indice: "Commencez par décoder le format. Ensuite, pensez à César.",
    reponse: "bd3a021143918bacff8dee5bf61b4f49f946c2b85c420e624845e25a10dcf95b" },
  { titre: "Énigme 2 : Forensics",
    texte: "Quelle adresse IP externe a volé des données après avoir pris un compte ?",
    code: "01:58 203.0.113.7 login admin ECHEC\n01:58 203.0.113.7 login admin ECHEC\n01:59 203.0.113.7 login admin ECHEC\n02:03 10.0.0.5 login backup OK\n02:04 10.0.0.5 download rapport.pdf 2MB\n02:10 198.51.100.23 login root ECHEC\n02:11 198.51.100.77 login marie ECHEC\n02:11 198.51.100.77 login marie ECHEC\n02:12 198.51.100.77 login marie OK\n02:14 198.51.100.77 download clients.db 900MB\n02:20 203.0.113.7 logout",
    indice: "Reliez trois événements : échecs, succès, puis gros téléchargement.",
    reponse: "3696668f6f827407e5ff469091d3da2449de15b914b45b1afe87aeb5436f3ecb" },
  { titre: "Énigme 3 : Reverse Engineering",
    texte: "Quel code secret ce programme accepte-t-il ?",
    code: "function verifier(saisie) {\n  const t = [75, 82, 91, 70, 79];\n  return saisie === t.map((n, i) => String.fromCharCode(n - i)).reverse().join(\"\");\n}",
    indice: "Soustrayez à chaque nombre sa position (à partir de 0), convertissez en ASCII, puis inversez.",
    reponse: "f7863d352fe6789f0cfe6e59e9e7e3c0db36a403e0d40a7fa9ba75bd32f51b29" }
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
  jeu.querySelector("form").onsubmit = async ev => {
    ev.preventDefault();
    const octets = new TextEncoder().encode(normaliser(jeu.querySelector("input").value));
    const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", octets))].map(b => b.toString(16).padStart(2, "0")).join("");
    if (hash === e.reponse) {
      etape++; afficher();
    } else {
      msg.textContent = "❌ Mauvaise réponse, réessayez.";
      cadenas.classList.remove("shake"); void cadenas.offsetWidth; cadenas.classList.add("shake");
    }
  };
}
afficher();
