// Graphismes 2D du Cyber Escape Challenge (à charger après escape.js)
(() => {
  const section = document.getElementById("cyber-escape");
  const jeu = document.getElementById("ce-game");
  if (!section || !jeu) return;

  const style = document.createElement("style");
  style.textContent = `
    #ce-scene{display:block;width:100%;aspect-ratio:2/1;border-radius:12px;border:1px solid #2b3763;margin:12px 0;cursor:pointer}
    #ce-lock{display:none}
    #ce-game .ce-card{animation:ce-entree .5s ease}
    @keyframes ce-entree{from{opacity:0;transform:translateY(20px)}}
    @media (prefers-reduced-motion:reduce){#ce-game .ce-card{animation:none}}`;
  document.head.appendChild(style);

  const c = document.createElement("canvas");
  c.id = "ce-scene"; c.width = 640; c.height = 320;
  c.setAttribute("role", "img");
  c.setAttribute("aria-label", "Salle serveur : un voyant passe au vert à chaque énigme résolue");
  jeu.before(c);
  const x = c.getContext("2d");

  let resolues = 0, erreur = 0, confettis = [], ondes = [];
  const gouttes = Array.from({length: 40}, () => Math.random() * 320);

  new MutationObserver(() => {
    if (document.getElementById("ce-msg")?.textContent.startsWith("❌")) erreur = 40;
    const titre = jeu.querySelector("h3")?.textContent || "";
    const m = titre.match(/Énigme (\d)/);
    const n = titre.includes("réussie") ? 3 : m ? m[1] - 1 : resolues;
    if (n === 3 && resolues !== 3)
      confettis = Array.from({length: 150}, () => ({x: 320, y: 160, dx: Math.random()*10-5, dy: Math.random()*-8-1, t: Math.random()*360}));
    if (n === 0) confettis = [];
    resolues = n;
  }).observe(jeu, {childList: true, subtree: true, characterData: true});

  c.onclick = e => {
    const r = c.getBoundingClientRect();
    ondes.push({x: (e.clientX - r.left) * 640 / r.width, y: (e.clientY - r.top) * 320 / r.height, r: 0});
  };

  function dessiner(t) {
    const libre = resolues === 3;
    x.fillStyle = "rgba(5,7,15,.35)"; x.fillRect(0, 0, 640, 320);
    // pluie de code
    x.font = "14px monospace"; x.fillStyle = libre ? "#166534" : "#14532d";
    gouttes.forEach((y, i) => { x.fillText(Math.random() > .5 ? "1" : "0", i * 16, y); gouttes[i] = y > 320 ? 0 : y + 4; });
    // serveurs
    [60, 260, 460].forEach((px, i) => {
      const ok = i < resolues;
      x.fillStyle = "#151c35"; x.fillRect(px, 70, 120, 200);
      x.strokeStyle = ok ? "#4ade80" : "#f87171"; x.lineWidth = 2; x.strokeRect(px, 70, 120, 200);
      for (let k = 0; k < 6; k++) {
        x.fillStyle = "#0b1020"; x.fillRect(px + 10, 82 + k * 30, 100, 20);
        x.fillStyle = Math.sin(t / 200 + k * 2 + i) > 0 ? (ok ? "#4ade80" : "#f87171") : "#334155";
        x.beginPath(); x.arc(px + 22, 92 + k * 30, 4, 0, 7); x.fill();
      }
      x.fillStyle = "#e6f1ff"; x.textAlign = "center";
      x.fillText(ok ? "LIBÉRÉ" : "VERROUILLÉ", px + 60, 292); x.textAlign = "left";
    });
    // cadenas
    const s = erreur > 0 ? Math.sin(erreur) * 8 : 0;
    x.strokeStyle = x.fillStyle = libre ? "#4ade80" : "#facc15"; x.lineWidth = 6;
    x.beginPath(); if (!libre) x.moveTo(306 + s, 42); x.arc(320 + s + (libre ? 18 : 0), 32, 14, Math.PI, 0);
    x.lineTo(334 + s + (libre ? 18 : 0), libre ? 32 : 42); x.stroke();
    x.fillRect(298 + s, 38, 44, 28);
    if (erreur > 0) { x.fillStyle = `rgba(239,68,68,${erreur / 100})`; x.fillRect(0, 0, 640, 320); erreur--; }
    ondes = ondes.filter(o => o.r < 60);
    ondes.forEach(o => { x.strokeStyle = "#5eead4"; x.lineWidth = 2; x.beginPath(); x.arc(o.x, o.y, o.r += 2, 0, 7); x.stroke(); });
    confettis.forEach(p => { p.x += p.dx; p.y += p.dy; p.dy += .15; x.fillStyle = `hsl(${p.t},90%,60%)`; x.fillRect(p.x, p.y, 6, 6); });
    confettis = confettis.filter(p => p.y < 330);
    requestAnimationFrame(dessiner);
  }
  requestAnimationFrame(dessiner);
})();
