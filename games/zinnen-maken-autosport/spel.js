// Zinnen maken: kies het woord dat past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODUS = "punten";
  var AANTAL = 0;
  var score = 0, goed = 0, fout = 0, beurt = 0, klaar = false, vraag = "", juist = 0, opties = [];
  var tijd = 60, klokLoop = null, startMs = Date.now();

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniek(a) { var u = []; a.forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); }); return u; }

  function fabriek() {
    var P = [["De __ rijdt zo snel mogelijk rondjes.", "coureur", ["bakker", "visser"]], ["In de __ gaat de auto naar binnen voor nieuwe banden.", "pitstraat", ["woonkamer", "tuin"]], ["Het __ draait rond en de auto rijdt weg.", "wiel", ["deur", "ruit"]], ["Met een __ beschermt de rijder zijn hoofd.", "helm", ["muts", "pet"]], ["In een __ moet de auto afremmen en sturen.", "bocht", ["lijn", "muur"]], ["De auto stopt met een harde __ bij de eindstreep.", "rem", ["toeter", "ruit"]], ["Met het __ trapt de coureur op het gas.", "gaspedaal", ["stuur", "spiegel"]], ["De __ geeft aan waar de race begint.", "startlijn", ["achtertuin", "sloot"]]];
    var k = P[Math.floor(Math.random() * P.length)];
    return { vraag: k[0], juist: k[1], opties: k[2] };
  }

  function nieuweVraag() {
    var q = fabriek();
    vraag = q.vraag; juist = q.juist;
    opties = schud(uniek(q.opties.concat([juist])));
    teken();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; beurt = 0; klaar = false; tijd = 60; startMs = Date.now();
    Speelhal.bezig(0);
    klad.textContent = MODUS === "tijd" ? (AANTAL + " sommen, zo snel als je kunt.") : "Nog 60 seconden.";
    nieuweVraag();
    clearInterval(klokLoop);
    if (MODUS === "punten") {
      klokLoop = setInterval(function () {
        tijd--; klad.textContent = "Nog " + tijd + " seconden -- " + goed + " goed, " + fout + " fout";
        if (tijd <= 0) einde();
      }, 1000);
    }
  }

  function kies(waarde) {
    if (klaar) return;
    if (waarde === juist) { goed++; score += 10; Speelhal.bezig(score); }
    else { fout++; score = Math.max(0, score - 5); Speelhal.bezig(score); }
    beurt++;
    if (MODUS === "tijd" && beurt >= AANTAL) return einde();
    nieuweVraag();
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    if (MODUS === "tijd") {
      var ms = Date.now() - startMs;
      klad.textContent = "Klaar in " + Math.round(ms / 1000) + " s (" + goed + " goed, " + fout + " fout).";
      Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: AANTAL, gewonnen: goed === AANTAL, detail: goed + " van " + AANTAL + " goed" });
    } else {
      klad.textContent = "Klaar: " + score + " punten (" + goed + " goed, " + fout + " fout).";
      Speelhal.klaar({ score: score, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
    }
  }

  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font-size:.95rem;color:#6b7280";
    kop.textContent = MODUS === "tijd" ? ("Som " + (beurt + 1) + " van " + AANTAL) : "";
    scherm.appendChild(kop);
    var vr = document.createElement("div");
    vr.style.cssText = "font:700 1.5rem system-ui;text-align:center";
    vr.textContent = vraag;
    scherm.appendChild(vr);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
    opties.forEach(function (waarde) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font:700 1.3rem system-ui;min-width:100px;min-height:60px";
      kn.textContent = waarde;
      kn.addEventListener("click", function () { kies(waarde); });
      rij.appendChild(kn);
    });
    scherm.appendChild(rij);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
