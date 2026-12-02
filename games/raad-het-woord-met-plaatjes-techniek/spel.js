// Raad het woord met plaatjes: techniek: raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var RONDES = [{"woord": "robot", "tekening": "robot"}, {"woord": "lamp", "tekening": "lamp"}, {"woord": "schroef", "tekening": "schroef"}, {"woord": "batterij", "tekening": "batterij"}, {"woord": "tandwiel", "tekening": "tandwiel"}, {"woord": "muis", "tekening": "muis"}];
  var TEKEN = {"robot": function(c,s){c.fillStyle="#3b82f6";c.fillRect(s*0.28,s*0.32,s*0.44,s*0.4);c.fillRect(s*0.34,s*0.15,s*0.32,s*0.15);
c.fillRect(s*0.18,s*0.36,s*0.08,s*0.26);c.fillRect(s*0.74,s*0.36,s*0.08,s*0.26);
c.fillRect(s*0.36,s*0.72,s*0.1,s*0.16);c.fillRect(s*0.54,s*0.72,s*0.1,s*0.16);
c.fillStyle="#fff";c.beginPath();c.arc(s*0.42,s*0.22,s*0.03,0,7);c.arc(s*0.58,s*0.22,s*0.03,0,7);c.fill();
c.strokeStyle="#3b82f6";c.lineWidth=3;c.beginPath();c.moveTo(s*0.5,s*0.15);c.lineTo(s*0.5,s*0.07);c.stroke();
c.fillStyle="#ef4444";c.beginPath();c.arc(s*0.5,s*0.05,s*0.035,0,7);c.fill();},"lamp": function(c,s){c.fillStyle="#fde68a";c.beginPath();c.arc(s*0.5,s*0.4,s*0.24,0,7);c.fill();
c.strokeStyle="#d97706";c.lineWidth=3;c.stroke();
c.fillStyle="#94a3b8";c.fillRect(s*0.42,s*0.62,s*0.16,s*0.1);c.fillRect(s*0.45,s*0.72,s*0.1,s*0.08);
c.strokeStyle="#fbbf24";c.lineWidth=3;c.beginPath();c.moveTo(s*0.5,s*0.12);c.lineTo(s*0.5,s*0.02);c.moveTo(s*0.24,s*0.22);c.lineTo(s*0.16,s*0.14);c.moveTo(s*0.76,s*0.22);c.lineTo(s*0.84,s*0.14);c.stroke();},"schroef": function(c,s){c.fillStyle="#94a3b8";c.fillRect(s*0.3,s*0.12,s*0.4,s*0.1);
c.fillStyle="#cbd5e1";c.fillRect(s*0.44,s*0.22,s*0.12,s*0.52);
c.strokeStyle="#64748b";c.lineWidth=2;
for(var y=0.3;y<0.72;y+=0.08){c.beginPath();c.moveTo(s*0.44,s*y);c.lineTo(s*0.56,s*y);c.stroke();}
c.fillStyle="#cbd5e1";c.beginPath();c.moveTo(s*0.44,s*0.74);c.lineTo(s*0.56,s*0.74);c.lineTo(s*0.5,s*0.88);c.closePath();c.fill();},"batterij": function(c,s){c.fillStyle="#1f2937";c.fillRect(s*0.3,s*0.3,s*0.4,s*0.44);
c.fillStyle="#eab308";c.fillRect(s*0.46,s*0.2,s*0.08,s*0.1);
c.fillStyle="#facc15";c.fillRect(s*0.36,s*0.42,s*0.28,s*0.2);
c.fillStyle="#1f2937";c.font="bold "+Math.round(s*0.16)+"px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("+",s*0.5,s*0.52);},"tandwiel": function(c,s){c.fillStyle="#64748b";c.beginPath();
for(var i=0;i<12;i++){var a=i*Math.PI/6;var rr=(i%2?s*0.3:s*0.44);c.lineTo(s*0.5+rr*Math.cos(a),s*0.5+rr*Math.sin(a));}
c.closePath();c.fill();c.fillStyle="#f7f8fc";c.beginPath();c.arc(s*0.5,s*0.5,s*0.13,0,7);c.fill();},"muis": function(c,s){c.fillStyle="#94a3b8";c.beginPath();c.ellipse(s*0.44,s*0.5,s*0.22,s*0.32,0,0,7);c.fill();
c.fillStyle="#e2e8f0";c.beginPath();c.ellipse(s*0.44,s*0.5,s*0.19,s*0.29,0,0,7);c.fill();
c.strokeStyle="#64748b";c.lineWidth=2;c.beginPath();c.moveTo(s*0.44,s*0.21);c.lineTo(s*0.44,s*0.5);c.stroke();
c.lineWidth=3;c.beginPath();c.moveTo(s*0.6,s*0.55);c.quadraticCurveTo(s*0.78,s*0.5,s*0.8,s*0.34);c.stroke();}};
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
