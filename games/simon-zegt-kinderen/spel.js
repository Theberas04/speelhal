// Simon zegt: kinderen. Onthoud de reeks en tik hem daarna na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PADDEN = [{"naam": "jongen", "kleur": "#2563eb"}, {"naam": "meisje", "kleur": "#e05a7a"}, {"naam": "baby", "kleur": "#0f9d58"}, {"naam": "kleuter", "kleur": "#d97706"}];
  var DOEL = 8, reeks = [], stap = 0, score = 0, bezig = false, klaar = false, begin = Date.now();
  var melding = document.createElement("p");
  melding.className = "klad";
  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:400px;width:100%;margin:0 auto;";
  var tegels = PADDEN.map(function (p) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje";
    b.textContent = p.naam;
    b.style.cssText = "aspect-ratio:auto;min-height:96px;font-size:1.05rem;font-weight:700;border-radius:14px;background:" + p.kleur + ";color:#fff;";
    bord.appendChild(b);
    return b;
  });
  vlak.appendChild(bord);
  vlak.appendChild(melding);

  function licht(i, aan) { tegels[i].style.opacity = aan ? "0.4" : "1"; }

  function toon() {
    bezig = true; stap = 0; melding.textContent = "Kijk goed...";
    var i = 0;
    (function stapje() {
      if (i >= reeks.length) { bezig = false; melding.textContent = "Tik de reeks na (" + reeks.length + ")."; return; }
      var k = reeks[i];
      licht(k, true);
      setTimeout(function () { licht(k, false); setTimeout(stapje, 170); }, 430);
      i++;
    })();
  }

  function volgende() { reeks.push(Math.floor(Math.random() * PADDEN.length)); toon(); }

  function tik(i) {
    if (bezig || klaar) return;
    licht(i, true); setTimeout(function () { licht(i, false); }, 150);
    if (reeks[stap] === i) {
      stap++;
      if (stap >= reeks.length) {
        score = reeks.length;
        Speelhal.bezig(score);
        if (score >= DOEL) { klaar = true; return einde(true); }
        melding.textContent = "Goed! Volgende reeks...";
        bezig = true;
        setTimeout(volgende, 850);
      }
    } else {
      klaar = true;
      melding.textContent = "Mis!";
      Speelhal.klaar({ score: Math.max(0, reeks.length - 1), tijdMs: Date.now() - begin,
        zetten: reeks.length - 1, gewonnen: false, detail: "de reeks van " + reeks.length + " ging mis" });
    }
  }

  function einde(gewonnen) {
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: score, gewonnen: gewonnen,
      detail: "reeks van " + score + " gehaald" });
  }

  function nieuw() {
    reeks = []; stap = 0; score = 0; klaar = false; bezig = true; begin = Date.now();
    Speelhal.bezig(0);
    melding.textContent = "Kijk goed...";
    setTimeout(volgende, 700);
  }

  tegels.forEach(function (t, i) { t.addEventListener("click", function () { tik(i); }); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
