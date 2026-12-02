// Woorden aanvullen: vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["ZWEMBEN", "ROEIEN", "ZEILEN", "SURFEN", "DUIKEN", "VISSEN", "KANO", "SNORKEL", "ZWEMBAD", "ROEIBOOT", "ZEILBOOT", "WATERPOLO", "BRANDING", "MATROOS", "HAVEN", "SLOEP"];
  var RONDEN = 8;
  var ronde = 0, woord = "", gaten = [], tegels = [], gevuld = [], klaar = false, begin = Date.now(), fout = 0;

  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var woordvak = document.createElement("div");
  woordvak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:52px;margin:.4rem 0";
  vlak.appendChild(woordvak);
  var lettervak = document.createElement("div");
  lettervak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(lettervak);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuwe() {
    woord = POOL[ronde % POOL.length];
    gaten = [];
    for (var i = 0; i < woord.length; i++) if (Math.random() < 0.45) gaten.push(i);
    if (gaten.length < 2) { gaten = [1, woord.length - 2]; }
    tegels = schud(gaten.map(function (i) { return woord.charAt(i); }));
    gevuld = [];
    teken();
  }

  function teken() {
    kop.textContent = "Woord " + (ronde + 1) + " van " + RONDEN + ". Tik de letters op de lege plekken.";
    woordvak.innerHTML = ""; lettervak.innerHTML = "";
    var gatIndex = 0;
    for (var i = 0; i < woord.length; i++) {
      if (gaten.indexOf(i) >= 0) {
        var plek = gaten.indexOf(i);
        var vak = document.createElement(i === gaten[0] ? "div" : "div");
        vak.style.cssText = "width:42px;height:46px;border:2px solid #9db2d9;border-radius:9px;display:grid;place-items:center;font:700 1.2rem system-ui;background:#fff";
        vak.textContent = plek < gevuld.length ? gevuld[plek] : "";
        woordvak.appendChild(vak);
      } else {
        var vast = document.createElement("div");
        vast.style.cssText = "width:42px;height:46px;display:grid;place-items:center;font:700 1.2rem system-ui;color:#374151";
        vast.textContent = woord.charAt(i);
        woordvak.appendChild(vast);
      }
    }
    tegels.forEach(function (letter, ti) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje";
      k.style.cssText = "width:46px;height:46px;font-weight:700;font-size:1.2rem" + (ti < gevuld.length ? ";opacity:.3" : "");
      k.textContent = letter;
      k.addEventListener("click", function () { kies(ti); });
      lettervak.appendChild(k);
    });
  }

  function kies(ti) {
    if (klaar || ti < gevuld.length || gevuld.length >= gaten.length) return;
    gevuld.push(tegels[ti]);
    if (gevuld.length === gaten.length) {
      var goed = gaten.length > 0;
      for (var g = 0; g < gaten.length; g++) if (gevuld[g] !== woord.charAt(gaten[g])) goed = false;
      if (goed) {
        ronde++;
        if (ronde >= RONDEN) return einde();
        nieuwe();
        return;
      }
      fout++;
      gevuld = [];
    }
    teken();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begin;
    kop.textContent = "Klaar in " + Math.round(ms / 1000) + " s (" + fout + " fouten).";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: RONDEN + fout, gewonnen: true, detail: fout + " fouten" });
  }

  function nieuw() {
    ronde = 0; klaar = false; begin = Date.now(); fout = 0;
    Speelhal.bezig(0);
    nieuwe();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
