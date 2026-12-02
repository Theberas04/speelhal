// Bingo: eten en drinken. Vul een hele rij vol met de woorden van de omroeper.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ALLE = ["ei", "sap", "vis", "jam", "thee", "kaas", "soep", "melk", "koek", "zout", "appel", "water", "rijst", "pasta", "boter", "brood", "suiker", "banaan", "tomaat", "honing", "yoghurt", "fruit", "groente", "aardbei", "koffie", "limonade", "aardappel", "sla", "boon", "chocolade"];
  var N = 4;
  var kaart, gemarkeerd, volgorde, plek, noemer, klaar, klokLoop;

  var kop = document.createElement("div");
  kop.style.cssText = "font:700 1.1rem system-ui;min-height:1.6rem";
  vlak.appendChild(kop);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 82px)";
  rooster.style.gap = "6px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik het woord aan dat de omroeper noemt.";
  vlak.appendChild(klad);

  function schud(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    kaart = schud(ALLE).slice(0, N * N);
    gemarkeerd = kaart.map(function () { return false; });
    volgorde = schud(ALLE);
    plek = 0; noemer = ""; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Tik het woord aan dat de omroeper noemt.";
    teken();
    clearInterval(klokLoop);
    noem();
    klokLoop = setInterval(noem, 1600);
  }

  function noem() {
    if (klaar) return;
    if (plek >= volgorde.length) { einde(false); return; }
    noemer = volgorde[plek++];
    kop.textContent = "Omroeper: " + noemer;
  }

  function tik(i) {
    if (klaar) return;
    if (kaart[i] === noemer) {
      gemarkeerd[i] = true;
      Speelhal.bezig(gemarkeerd.filter(Boolean).length);
      teken();
      if (lijn()) einde(true);
    }
  }

  function lijn() {
    var x, y;
    for (y = 0; y < N; y++) { var vol = true; for (x = 0; x < N; x++) if (!gemarkeerd[y * N + x]) vol = false; if (vol) return true; }
    for (x = 0; x < N; x++) { var vol2 = true; for (y = 0; y < N; y++) if (!gemarkeerd[y * N + x]) vol2 = false; if (vol2) return true; }
    var d1 = true, d2 = true;
    for (var i = 0; i < N; i++) {
      if (!gemarkeerd[i * N + i]) d1 = false;
      if (!gemarkeerd[i * N + (N - 1 - i)]) d2 = false;
    }
    return d1 || d2;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < kaart.length; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:82px;height:62px;border-radius:10px;font:600 .9rem system-ui;" +
        "background:" + (gemarkeerd[i] ? "#d1fae5" : "#fff") + ";border:1px solid #e6e8f0";
      b.textContent = kaart[i];
      (function (index) { b.addEventListener("click", function () { tik(index); }); })(i);
      rooster.appendChild(b);
    }
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(klokLoop);
    klad.textContent = gewonnen ? "Bingo! Een rij is vol." : "De omroeper is klaar. Geen volle rij.";
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, detail: gewonnen ? "volle rij" : "geen rij" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
