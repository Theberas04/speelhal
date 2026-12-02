// Memory: Memory in het donker: feestdagen. Zoek de paren met hetzelfde woord bij elkaar.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["kerst", "eieren", "oliebollen", "vuurwerk", "cadeau", "verjaardag", "slinger", "masker"];
  var AANTAL = 6;
  var DONKER = true;
  var kaarten, open, gevonden, klaar, eerste, tweede, zetten, beginTijd, wacht, blok;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 74px)";
  vlak.appendChild(rooster);

  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    clearTimeout(wacht);
    var paren = WOORDEN.slice(0, AANTAL);
    kaarten = schud(paren.concat(paren));
    open = kaarten.map(function () { return false; });
    gevonden = kaarten.map(function () { return false; });
    eerste = -1; tweede = -1; zetten = 0; klaar = false; blok = DONKER; beginTijd = Date.now();
    Speelhal.bezig(0);
    if (DONKER) {
      open = open.map(function () { return true; });
      klad.textContent = "Kijk goed!";
      teken();
      wacht = setTimeout(function () {
        open = open.map(function () { return false; });
        blok = false;
        klad.textContent = "Tik twee kaartjes met hetzelfde woord.";
        teken();
      }, 1700);
    } else {
      klad.textContent = "Tik twee kaartjes met hetzelfde woord.";
      teken();
    }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < kaarten.length; i++) {
      var zichtbaar = open[i] || gevonden[i];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:74px;height:74px;border-radius:10px;font:700 .95rem system-ui;word-break:break-word;" +
        "background:" + (gevonden[i] ? "#d1fae5" : zichtbaar ? "#fff" : "#eef1f9") + ";" +
        "border:1px solid #e6e8f0;color:" + (zichtbaar ? "#1b1f2a" : "#9aa3b2");
      b.textContent = zichtbaar ? kaarten[i] : "?";
      b.setAttribute("aria-label", zichtbaar ? kaarten[i] : "dicht kaartje");
      (function (index) { b.addEventListener("click", function () { kies(index); }); })(i);
      rooster.appendChild(b);
    }
  }

  function kies(i) {
    if (klaar || blok || gevonden[i] || open[i]) return;
    open[i] = true;
    if (eerste < 0) { eerste = i; teken(); return; }
    tweede = i; zetten++; teken();
    if (kaarten[eerste] === kaarten[tweede]) {
      gevonden[eerste] = true; gevonden[tweede] = true;
      eerste = -1; tweede = -1;
      Speelhal.bezig(gevonden.filter(Boolean).length);
      teken();
      if (gevonden.every(Boolean)) einde();
    } else {
      blok = true;
      wacht = setTimeout(function () {
        open[eerste] = false; open[tweede] = false;
        eerste = -1; tweede = -1; blok = false;
        teken();
      }, 800);
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    klad.textContent = "Klaar in " + zetten + " zetten.";
    Speelhal.klaar({ score: Math.max(0, 1000 - zetten * 20), tijdMs: ms, zetten: zetten, gewonnen: true,
      detail: zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
