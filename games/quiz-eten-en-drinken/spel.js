// Quiz: eten en drinken. Kies bij elke vraag het goede antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Wat is een groente?", "k": ["banaan", "tomaat", "appel"], "g": 1}, {"v": "Waarvan wordt kaas gemaakt?", "k": ["sap", "melk", "water"], "g": 1}, {"v": "Wat is broodbeleg?", "k": ["soep", "rijst", "jam"], "g": 2}, {"v": "Wat drink je vaak 's ochtends?", "k": ["brood", "koffie", "pasta"], "g": 1}, {"v": "Wat groeit aan een boom?", "k": ["rijst", "appel", "zout"], "g": 1}, {"v": "Wat is zoet?", "k": ["zout", "peper", "suiker"], "g": 2}, {"v": "Wat kun je bakken?", "k": ["koek", "water", "melk"], "g": 0}, {"v": "Wat is een warme drank?", "k": ["kaas", "koek", "thee"], "g": 2}, {"v": "Wat komt uit de zee?", "k": ["suiker", "tarwe", "vis"], "g": 2}, {"v": "Wat doe je met een pan?", "k": ["drinken", "lezen", "bakken"], "g": 2}];
  var nr, score, klaar;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() { nr = 0; score = 0; klaar = false; Speelhal.bezig(0); toon(); }

  function toon() {
    scherm.innerHTML = "";
    if (nr >= VRAGEN.length) { einde(); return; }
    var q = VRAGEN[nr];
    var kop = document.createElement("div");
    kop.style.cssText = "font:600 .95rem system-ui;color:#6b7280";
    kop.textContent = "Vraag " + (nr + 1) + " van " + VRAGEN.length + " -- score " + score;
    scherm.appendChild(kop);

    var vraag = document.createElement("div");
    vraag.style.cssText = "font:700 1.2rem system-ui;text-align:center";
    vraag.textContent = q.v;
    scherm.appendChild(vraag);

    var opties = document.createElement("div");
    opties.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%";
    q.k.forEach(function (tekst, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = tekst;
      b.addEventListener("click", function () { kies(i); });
      opties.appendChild(b);
    });
    scherm.appendChild(opties);
  }

  function kies(i) {
    if (klaar) return;
    if (i === VRAGEN[nr].g) { score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else { score = Math.max(0, score - 3); Speelhal.bezig(score); klad.textContent = "Helaas, dat was het niet."; }
    nr++;
    toon();
  }

  function einde() {
    klaar = true;
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: VRAGEN.length, gewonnen: score >= VRAGEN.length * 7,
      detail: score + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
