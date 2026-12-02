// Memory in het donker: gevoelens: memory met woorden uit thema gevoelens.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["blij", "boos", "bang", "trots", "jaloers", "verlegen", "rustig", "verrast", "bezorgd", "tevreden", "opgewonden", "verdrietig"];
  var PAREN = 6;          // aantal woordparen
  var DONKER = true;        // eerst heel even alles zien
  var kaarten = [], open = [], vast = [], klaar = false, eerste = -1, wacht = false;
  var beurten = 0, gevonden = 0, begin = 0;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + (PAREN === 8 ? 4 : 4) + ", minmax(64px, 84px))";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var voet = document.createElement("p");
  voet.className = "klein";
  voet.style.textAlign = "center";
  vlak.appendChild(voet);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var woorden = schud(WOORDEN.slice()).slice(0, PAREN);
    kaarten = schud(woorden.concat(woorden));
    open = kaarten.map(function () { return false; });
    vast = kaarten.map(function () { return false; });
    klaar = false; eerste = -1; wacht = false; beurten = 0; gevonden = 0; begin = Date.now();
    Speelhal.bezig(0);
    teken();
    if (DONKER) {
      open = kaarten.map(function () { return true; });
      teken();
      setTimeout(function () { if (!klaar) { open = kaarten.map(function () { return false; }); teken(); } }, 1500);
    }
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (w, i) {
      var zichtbaar = open[i] || vast[i];
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "height:82px;font-weight:700;border-radius:12px;padding:4px;font-size:" +
        (w.length > 8 ? "0.75rem" : w.length > 5 ? "0.9rem" : "1rem") + ";" +
        (zichtbaar ? "background:#fff;color:#111827;" : "background:#4f46e5;color:#4f46e5;") +
        (vast[i] ? "border:2px solid #16a34a;" : "");
      b.textContent = zichtbaar ? w : "\u25cf";
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
    voet.textContent = "Paren: " + gevonden + " / " + PAREN + "   -   Beurten: " + beurten;
  }

  function klik(i) {
    if (klaar || wacht || open[i] || vast[i]) return;
    open[i] = true;
    teken();
    if (eerste < 0) { eerste = i; return; }
    beurten++;
    if (kaarten[eerste] === kaarten[i]) {
      vast[eerste] = true; vast[i] = true; gevonden++;
      open[eerste] = false; open[i] = false;
      eerste = -1;
      Speelhal.bezig(gevonden * 100);
      teken();
      if (gevonden === PAREN) einde();
    } else {
      wacht = true;
      var a = eerste; eerste = -1;
      setTimeout(function () {
        if (klaar) return;
        open[a] = false; open[i] = false; wacht = false; teken();
      }, 750);
    }
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: Math.max(0, 600 - beurten * 10), tijdMs: Date.now() - begin, zetten: beurten,
      gewonnen: true, detail: "alle " + PAREN + " paren in " + beurten + " beurten",
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
