// Raad het woord met plaatjes: feestdagen: raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var RONDES = [{"woord": "kerstboom", "tekening": "kerstboom"}, {"woord": "ster", "tekening": "ster"}, {"woord": "kadootje", "tekening": "kadootje"}, {"woord": "ei", "tekening": "ei"}, {"woord": "pompoen", "tekening": "pompoen"}, {"woord": "ballon", "tekening": "ballon"}];
  var TEKEN = {"kerstboom": function(c,s){c.fillStyle="#7c4a1e";c.fillRect(s*0.44,s*0.76,s*0.12,s*0.16);
c.fillStyle="#1c7a3e";c.beginPath();c.moveTo(s*0.5,s*0.06);c.lineTo(s*0.22,s*0.44);c.lineTo(s*0.78,s*0.44);c.closePath();c.fill();
c.beginPath();c.moveTo(s*0.5,s*0.28);c.lineTo(s*0.12,s*0.78);c.lineTo(s*0.88,s*0.78);c.closePath();c.fill();
c.fillStyle="#facc15";c.beginPath();c.arc(s*0.4,s*0.56,s*0.045,0,7);c.fill();c.beginPath();c.arc(s*0.62,s*0.66,s*0.045,0,7);c.fill();
c.fillStyle="#e11d48";c.beginPath();c.arc(s*0.5,s*0.12,s*0.05,0,7);c.fill();},"ster": function(c,s){c.fillStyle="#facc15";c.beginPath();
for(var i=0;i<10;i++){var r=i%2?s*0.2:s*0.46;var a=-Math.PI/2+i*Math.PI/5;var x=s*0.5+r*Math.cos(a),y=s*0.5+r*Math.sin(a);if(i)c.lineTo(x,y);else c.moveTo(x,y);}
c.closePath();c.fill();c.strokeStyle="#d97706";c.lineWidth=3;c.stroke();},"kadootje": function(c,s){c.fillStyle="#2563eb";c.fillRect(s*0.18,s*0.4,s*0.64,s*0.44);
c.fillStyle="#f59e0b";c.fillRect(s*0.46,s*0.4,s*0.08,s*0.44);c.fillRect(s*0.18,s*0.56,s*0.64,s*0.08);
c.strokeStyle="#f59e0b";c.lineWidth=4;c.beginPath();c.arc(s*0.38,s*0.3,s*0.1,Math.PI*0.1,Math.PI*1.1);c.stroke();
c.beginPath();c.arc(s*0.62,s*0.3,s*0.1,Math.PI*-0.1,Math.PI*0.9);c.stroke();},"ei": function(c,s){c.fillStyle="#fff7e6";c.beginPath();c.ellipse(s*0.5,s*0.54,s*0.26,s*0.34,0,0,7);c.fill();
c.strokeStyle="#d4a373";c.lineWidth=3;c.stroke();
c.fillStyle="#f9a8d4";c.beginPath();c.ellipse(s*0.42,s*0.5,s*0.05,s*0.08,0,0,7);c.fill();
c.fillStyle="#93c5fd";c.beginPath();c.ellipse(s*0.58,s*0.62,s*0.05,s*0.08,0,0,7);c.fill();},"pompoen": function(c,s){c.fillStyle="#f97316";c.beginPath();c.ellipse(s*0.5,s*0.56,s*0.32,s*0.28,0,0,7);c.fill();
c.fillStyle="#fb923c";c.beginPath();c.ellipse(s*0.33,s*0.56,s*0.13,s*0.26,0,0,7);c.fill();
c.beginPath();c.ellipse(s*0.67,s*0.56,s*0.13,s*0.26,0,0,7);c.fill();
c.fillStyle="#3f6212";c.fillRect(s*0.47,s*0.24,s*0.06,s*0.1);
c.fillStyle="#111827";c.beginPath();c.moveTo(s*0.38,s*0.5);c.lineTo(s*0.46,s*0.58);c.lineTo(s*0.3,s*0.58);c.closePath();c.fill();
c.beginPath();c.moveTo(s*0.62,s*0.5);c.lineTo(s*0.7,s*0.58);c.lineTo(s*0.54,s*0.58);c.closePath();c.fill();},"ballon": function(c,s){c.fillStyle="#ef4444";c.beginPath();c.ellipse(s*0.5,s*0.4,s*0.22,s*0.28,0,0,7);c.fill();
c.strokeStyle="#7f1d1d";c.lineWidth=3;c.beginPath();c.moveTo(s*0.5,s*0.68);c.lineTo(s*0.5,s*0.9);c.stroke();
c.fillStyle="#fca5a5";c.beginPath();c.ellipse(s*0.42,s*0.32,s*0.05,s*0.08,0,0,7);c.fill();}};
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
