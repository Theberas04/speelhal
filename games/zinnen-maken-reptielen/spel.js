// Zinnen maken Zinnen maken: reptielen: tik de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["DE", "SLANG", "KRUIPT", "DOOR", "HET", "GRAS"], ["DE", "SCHILDPAD", "DRAAGT", "EEN", "HARD", "SCHILD"], ["DE", "KROKODIL", "HEEFT", "SCHERPE", "TANDEN"], ["EEN", "GECKO", "KAN", "TEGEN", "HET", "RAAM", "KLIMMEN"], ["DE", "HAGEDIS", "LAAT", "ZIJN", "STAART", "LOS"], ["DE", "KAMELEON", "VERANDERT", "VAN", "KLEUR"]];
  var score = 0, goed = 0, ronde = 0, klaar = false, gekozen = [];
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var antwoord = document.createElement("div");
  antwoord.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center;min-height:52px;margin:.5rem 0";
  vlak.appendChild(antwoord);
  var tegelvak = document.createElement("div");
  tegelvak.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center";
  vlak.appendChild(tegelvak);
  var wis = document.createElement("button");
  wis.type = "button"; wis.className = "knopje klein"; wis.textContent = "Wis laatste woord";
  wis.style.cssText = "margin-top:.6rem"; vlak.appendChild(wis);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var _tegels;
  function teken() {
    kop.textContent = "Zin " + (ronde + 1) + " van " + ZINNEN.length + " -- tik de woorden in de goede volgorde.";
    antwoord.innerHTML = ""; tegelvak.innerHTML = "";
    gekozen.forEach(function (t, i) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "min-height:44px;font-size:1rem";
      k.textContent = t.woord;
      k.addEventListener("click", function () { gekozen.splice(i, 1); t.gebruikt = false; teken(); });
      antwoord.appendChild(k);
    });
    _tegels.forEach(function (t) {
      var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "min-height:44px;font-size:1rem;" + (t.gebruikt ? "opacity:.35" : "");
      k.textContent = t.woord;
      k.addEventListener("click", function () { kies(t); });
      tegelvak.appendChild(k);
    });
  }
  function kies(t) {
    if (klaar || t.gebruikt) return;
    t.gebruikt = true; gekozen.push(t);
    if (gekozen.length === ZINNEN[ronde].length) {
      var poging = gekozen.map(function (x) { return x.woord; }).join(" ");
      if (poging === ZINNEN[ronde].join(" ")) {
        goed++; score += 10; Speelhal.bezig(score); meld.textContent = "Goed!"; meld.style.color = "#0f9d58";
        ronde++;
        if (ronde >= ZINNEN.length) return einde();
        startzin(); return;
      }
      meld.textContent = "Die volgorde klopt niet, probeer opnieuw."; meld.style.color = "#c0272d";
      gekozen = []; _tegels.forEach(function (x) { x.gebruikt = false; });
    }
    teken();
  }
  function startzin() {
    gekozen = [];
    _tegels = schud(ZINNEN[ronde].slice()).map(function (w) { return { woord: w, gebruikt: false }; });
    teken();
  }
  function einde() {
    klaar = true;
    kop.textContent = "Klaar: " + goed + " van " + ZINNEN.length + " zinnen goed.";
    Speelhal.klaar({ score: score, zetten: ZINNEN.length, gewonnen: goed >= Math.ceil(ZINNEN.length / 2), detail: goed + " van " + ZINNEN.length + " zinnen" });
  }
  function nieuw() { score = 0; goed = 0; ronde = 0; klaar = false; meld.textContent = ""; Speelhal.bezig(0); startzin(); }
  wis.addEventListener("click", function () { if (gekozen.length) { var t = gekozen.pop(); t.gebruikt = false; teken(); } });
  window.spelOpnieuw = nieuw;
  nieuw();
})();