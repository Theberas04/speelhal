
// Raad de kaart: is de volgende kaart hoger of lager?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDEN = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer", "aas"];
  var stapel, huidig, score, ronde, afgelopen;
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.justifyItems = "center";
  var tekst = document.createElement("p");
  tekst.className = "klad";
  var kaart = document.createElement("div");
  var rij = document.createElement("p");
  function knop(t) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = t;
    return b;
  }
  var hoger = knop("Hoger"); var lager = knop("Lager");
  rij.appendChild(hoger); rij.appendChild(lager);
  bord.appendChild(tekst); bord.appendChild(kaart); bord.appendChild(rij);
  vlak.appendChild(bord);

  function nieuweStapel() {
    stapel = [];
    for (var k = 0; k < 4; k++) for (var w = 0; w < 13; w++) stapel.push({ k: k, w: w });
  }
  function trek() { return stapel.splice(Math.floor(Math.random() * stapel.length), 1)[0]; }
  function naam(c) { return c ? c.kleur + " " + WAARDEN[c.w] : "-"; }

  function nieuw() {
    nieuweStapel();
    huidig = trek();
    score = 0; ronde = 0; afgelopen = false;
    hoger.disabled = false; lager.disabled = false;
    tekst.textContent = "Hoger of lager dan de volgende kaart?";
    Speelhal.bezig(0);
    teken();
  }

  function raad(hogerDan) {
    if (afgelopen || stapel.length === 0) return;
    var vorige = huidig;
    huidig = trek();
    huidig.kleur = KLEUREN[huidig.k];
    ronde++;
    var goed = hogerDan ? huidig.w > vorige.w : huidig.w < vorige.w;
    if (goed) { score++; Speelhal.bezig(score); tekst.textContent = "Goed! " + naam(huidig); }
    else tekst.textContent = "Mis. " + naam(huidig) + " (vorige " + naam(vorige) + ")";
    teken();
    if (!goed || stapel.length === 0) {
      afgelopen = true;
      hoger.disabled = true; lager.disabled = true;
      Speelhal.klaar({ score: score, zetten: ronde, gewonnen: score >= 5,
        detail: score + " van " + ronde + " goed geraden" });
    }
  }

  function teken() {
    kaart.textContent = naam(huidig);
    kaart.style.cssText = "font-size:1.7rem;padding:1.1rem 2rem;border-radius:14px;" +
      "background:#fff;color:#1b1f2a;min-width:230px;text-align:center;border:2px solid #d7deee;";
  }

  hoger.addEventListener("click", function () { raad(true); });
  lager.addEventListener("click", function () { raad(false); });
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "h") raad(true);
    else if (k === "arrowdown" || k === "l") raad(false);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
