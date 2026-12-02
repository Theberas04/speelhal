// Raad het woord met plaatjes: geld: raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var RONDES = [{"woord": "munt", "tekening": "munt"}, {"woord": "biljet", "tekening": "biljet"}, {"woord": "spaarpot", "tekening": "spaarpot"}, {"woord": "geldzak", "tekening": "zak"}];
  var TEKEN = {"munt": function(c,s){c.fillStyle="#facc15";c.beginPath();c.arc(s*0.5,s*0.5,s*0.32,0,7);c.fill();
c.strokeStyle="#d97706";c.lineWidth=4;c.stroke();
c.fillStyle="#b45309";c.font="bold "+Math.round(s*0.36)+"px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("\u20ac",s*0.5,s*0.54);},"biljet": function(c,s){c.fillStyle="#86efac";c.fillRect(s*0.16,s*0.34,s*0.68,s*0.32);
c.strokeStyle="#16a34a";c.lineWidth=3;c.strokeRect(s*0.16,s*0.34,s*0.68,s*0.32);
c.beginPath();c.arc(s*0.5,s*0.5,s*0.1,0,7);c.stroke();
c.fillStyle="#16a34a";c.font="bold "+Math.round(s*0.12)+"px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("\u20ac",s*0.5,s*0.51);},"spaarpot": function(c,s){c.fillStyle="#f9a8d4";c.beginPath();c.ellipse(s*0.48,s*0.56,s*0.3,s*0.24,0,0,7);c.fill();
c.beginPath();c.arc(s*0.76,s*0.52,s*0.1,0,7);c.fill();
c.fillRect(s*0.28,s*0.72,s*0.1,s*0.14);c.fillRect(s*0.58,s*0.72,s*0.1,s*0.14);
c.fillStyle="#ec4899";c.beginPath();c.ellipse(s*0.8,s*0.52,s*0.04,s*0.055,0,0,7);c.fill();
c.fillStyle="#7f1d1d";c.fillRect(s*0.42,s*0.34,s*0.14,s*0.05);
c.strokeStyle="#db2777";c.lineWidth=2;c.beginPath();c.arc(s*0.42,s*0.44,s*0.03,0,7);c.fill();},"zak": function(c,s){c.fillStyle="#d6a419";c.beginPath();c.moveTo(s*0.5,s*0.18);
c.quadraticCurveTo(s*0.18,s*0.5,s*0.3,s*0.8);c.quadraticCurveTo(s*0.5,s*0.92,s*0.7,s*0.8);
c.quadraticCurveTo(s*0.82,s*0.5,s*0.5,s*0.18);c.closePath();c.fill();
c.strokeStyle="#a16207";c.lineWidth=4;c.beginPath();c.moveTo(s*0.4,s*0.26);c.lineTo(s*0.6,s*0.26);c.stroke();
c.fillStyle="#7c4a00";c.font="bold "+Math.round(s*0.26)+"px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("\u20ac",s*0.5,s*0.58);}};
  var idx = 0, gewonnen = 0, klaar = false;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Kijk naar de tekening en typ het woord.";
  var doek = document.createElement("canvas");
  doek.width = 220; doek.height = 220;
  doek.style.cssText = "max-width:220px;width:60vw;background:#fff;border:1px solid #e2e8f0;border-radius:12px;margin:12px auto;display:block;";
  var rij = document.createElement("div");
  rij.className = "row";
  var inp = document.createElement("input");
  inp.type = "text"; inp.setAttribute("aria-label", "jouw woord");
  inp.style.cssText = "font-size:1.1rem;padding:8px 10px;border:2px solid #cbd5e1;border-radius:8px;max-width:220px;";
  var knop = document.createElement("button");
  knop.className = "knopje"; knop.textContent = "Raad";
  knop.addEventListener("click", raad);
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  rij.appendChild(inp); rij.appendChild(knop);
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(doek); vlak.appendChild(rij); vlak.appendChild(melding);

  function nieuw() { idx = 0; gewonnen = 0; klaar = false; melding.textContent = ""; inp.value = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    var c = doek.getContext("2d");
    c.clearRect(0, 0, 220, 220);
    var fn = TEKEN[RONDES[idx].tekening];
    if (fn) fn(c, 220);
    inp.value = ""; inp.focus();
  }
  function raad() {
    if (klaar) return;
    var antwoord = inp.value.toLowerCase().trim().replace(/\s+/g, "");
    var juist = RONDES[idx].woord;
    if (antwoord === juist || antwoord === juist.replace("-", "")) {
      gewonnen++; Speelhal.bezig(gewonnen); melding.style.color = "#0f9d58"; melding.textContent = "Juist!";
      idx++;
      if (idx >= RONDES.length) { klaar = true; Speelhal.klaar({ score: gewonnen, zetten: RONDES.length, gewonnen: true, detail: gewonnen + " van " + RONDES.length + " geraden" }); }
      else laad();
    } else { melding.style.color = "#c0272d"; melding.textContent = "Nog niet goed, probeer opnieuw."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
