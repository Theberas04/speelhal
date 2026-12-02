// Wie was er ook alweer: onthoud gezichten en namen, kies daarna de juiste naam.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PERSONEN = [
    { naam: "Sanne", haar: "#7c3aed", vel: "#f1c9a5" },
    { naam: "Tom", haar: "#111827", vel: "#e8b98c" },
    { naam: "Noor", haar: "#eab308", vel: "#f3d3b0" },
    { naam: "Bram", haar: "#b45309", vel: "#d99a6c" },
    { naam: "Lies", haar: "#ef4444", vel: "#f5d6bb" },
    { naam: "Daan", haar: "#0e7490", vel: "#e3a878" }
  ];
  var ronde = 0, RONDES = 4, klaar = false, fase = "toon", volgorde = [], antwoord = null;
  var doek = document.createElement("canvas"); doek.width = 480; doek.height = 130;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;";
  var ctx = doek.getContext("2d");
  var kop = document.createElement("p"); kop.className = "vraag";
  var labels = document.createElement("div"); labels.className = "grid";
  labels.style.gridTemplateColumns = "repeat(6, 1fr)"; labels.style.gap = "4px";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(110px, 180px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(doek); vlak.appendChild(labels); vlak.appendChild(box);

  function gezicht(x, y, p) {
    ctx.fillStyle = p.vel; ctx.beginPath(); ctx.arc(x, y + 6, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.haar; ctx.beginPath(); ctx.arc(x, y - 6, 30, Math.PI, 0); ctx.fill();
    ctx.fillRect(x - 30, y - 6, 60, 8);
    ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(x - 11, y + 4, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 11, y + 4, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#b0644a"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y + 16, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  function nieuw() {
    ronde = 0; klaar = false; fase = "toon";
    volgorde = PERSONEN.slice().sort(function () { return Math.random() - 0.5; });
    Speelhal.bezig(0);
    kop.textContent = "Onthoud de namen bij de gezichten...";
    ctx.clearRect(0, 0, 480, 130);
    labels.innerHTML = "";
    for (var i = 0; i < 6; i++) {
      gezicht(40 + i * 80, 60, volgorde[i]);
      var l = document.createElement("div"); l.textContent = volgorde[i].naam;
      l.style.textAlign = "center"; l.style.fontWeight = "600";
      labels.appendChild(l);
    }
    setTimeout(function () { if (!klaar) { fase = "kies"; quiz(); } }, 5000);
  }
  function quiz() {
    if (ronde >= RONDES) return einde();
    antwoord = volgorde[Math.floor(Math.random() * volgorde.length)];
    ctx.clearRect(0, 0, 480, 130);
    labels.innerHTML = "";
    gezicht(240, 60, antwoord);
    kop.textContent = "Wie was dit?";
    var opties = [antwoord.naam];
    volgorde.forEach(function (p) { if (opties.length < 4 && opties.indexOf(p.naam) < 0 && Math.random() < 0.9) opties.push(p.naam); });
    while (opties.length < 4) { var p2 = volgorde[Math.floor(Math.random() * 6)].naam; if (opties.indexOf(p2) < 0) opties.push(p2); }
    opties.sort(function () { return Math.random() - 0.5; });
    box.innerHTML = "";
    opties.forEach(function (n) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "16px"; b.style.fontSize = "1.1rem"; b.textContent = n;
      b.addEventListener("click", function () {
        if (klaar || fase !== "kies") return;
        if (n === antwoord.naam) ronde++;
        Speelhal.bezig(ronde * 25);
        quiz();
      });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ score: ronde, zetten: RONDES, gewonnen: ronde === RONDES,
    detail: ronde + " van " + RONDES + " namen goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
