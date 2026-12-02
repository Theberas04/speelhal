// Tik de stukjes in de juiste volgorde aan om het woord of de zin te maken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var REEKS = [{"toon": "In Nederland wonen veel mensen.", "delen": ["In", "Nederland", "wonen", "veel", "mensen"]}, {"toon": "De hoofdstad van Frankrijk is Parijs.", "delen": ["De", "hoofdstad", "van", "Frankrijk", "is", "Parijs"]}, {"toon": "Wij gaan met de boot naar Engeland.", "delen": ["Wij", "gaan", "met", "de", "boot", "naar", "Engeland"]}, {"toon": "Zwitserland ligt in de bergen.", "delen": ["Zwitserland", "ligt", "in", "de", "bergen"]}, {"toon": "Spanje heeft een lange kust.", "delen": ["Spanje", "heeft", "een", "lange", "kust"]}, {"toon": "In België spreken ze Frans en Nederlands.", "delen": ["In", "België", "spreken", "ze", "Frans", "en", "Nederlands"]}];
  var SOORT = "punten";
  var beginTijd, idx, score, gedaan, gekozen, afgelopen, wacht;

  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var doel = document.createElement("div");
  doel.style.cssText = "font-size:1.4rem;font-weight:700;text-align:center;min-height:2.4em;color:#1f2937;margin:6px 0 12px;";
  vlak.appendChild(doel);
  var voortgang = document.createElement("div");
  voortgang.style.cssText = "font-size:1.5rem;font-weight:700;text-align:center;min-height:2em;letter-spacing:2px;color:#2563eb;margin-bottom:12px;word-break:break-word;";
  vlak.appendChild(voortgang);
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(auto-fit, minmax(72px, 140px))";
  knoppen.style.gap = "10px"; knoppen.style.justifyContent = "center";
  vlak.appendChild(knoppen);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function toon() {
    if (afgelopen) return;
    var item = REEKS[idx];
    gekozen = [];
    klad.textContent = "Opdracht " + (idx + 1) + " van " + REEKS.length;
    doel.textContent = item.toon;
    voortgang.textContent = "";
    knoppen.innerHTML = "";
    schud(item.delen.slice()).forEach(function (t) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje";
      kn.style.cssText = "min-height:54px;font-size:1.2rem;font-weight:700;padding:8px 12px;";
      kn.textContent = t;
      kn.addEventListener("click", function () { tik(t, kn); });
      knoppen.appendChild(kn);
    });
  }
  function tik(t, kn) {
    if (afgelopen || wacht || kn.disabled) return;
    var item = REEKS[idx];
    if (t === item.delen[gekozen.length]) {
      gekozen.push(t);
      kn.disabled = true; kn.style.opacity = "0.25";
      voortgang.textContent = gekozen.join(" ");
      if (gekozen.length === item.delen.length) {
        score += 10; gedaan += 1;
        Speelhal.bezig(SOORT === "punten" ? score : gedaan);
        wacht = true;
        setTimeout(function () {
          wacht = false;
          if (afgelopen) return;
          idx += 1;
          if (idx >= REEKS.length) return einde();
          toon();
        }, 650);
      }
    } else {
      kn.style.background = "#f6c9c9";
      setTimeout(function () { kn.style.background = ""; }, 260);
    }
  }
  function einde() {
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: gedaan, gewonnen: true,
      detail: gedaan + " van " + REEKS.length + " gemaakt" });
  }
  function nieuw() {
    idx = 0; score = 0; gedaan = 0; afgelopen = false; wacht = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    toon();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
