// Cryptogram: elk cijfer is één letter. Ontcijfer de zin. 
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GEZEGDEN = ["ALLE BEGIN IS MOEILIJK", "EEN GOED BEGIN IS HET HALVE WERK", "DE VROEGSTE VOGEL VANGT DE WORM", "OEFENING BAART KUNST", "WIE NIET WAAGT WIE NIET WINT", "DE AANHOUDER WINT ALTIJD", "WAAR EEN WIL IS IS EEN WEG", "BEZINT EER GIJ BEGINT", "BETER EEN GOEDE BUUR DAN EEN VERRE VRIEND", "NA REGEN KOMT ZONNESCHIJN"];
  var HINTS = false;
  var gezegde, waar, ingevuld, zetten, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:720px";
  vlak.appendChild(sch);
  var frase = document.createElement("div");
  frase.style.cssText = "font-family:monospace;font-size:1.35rem;line-height:2;text-align:center;letter-spacing:.08rem";
  var palet = document.createElement("div");
  palet.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
  var meld = document.createElement("p"); meld.className = "klad";
  sch.appendChild(frase); sch.appendChild(palet); sch.appendChild(meld);

  function nieuw() {
    gezegde = GEZEGDEN[Math.floor(Math.random() * GEZEGDEN.length)];
    var letters = {};
    gezegde.split("").forEach(function (l) { if (l !== " ") letters[l] = true; });
    var uniek = Object.keys(letters);
    var nummers = [];
    for (var i = 1; i <= uniek.length; i++) nummers.push(i);
    nummers.sort(function () { return Math.random() - 0.5; });
    waar = {};
    uniek.forEach(function (l, i) { waar[l] = nummers[i]; });
    ingevuld = {};
    if (HINTS) { for (var h = 0; h < Math.max(1, Math.floor(uniek.length / 5)); h++) { var l2 = uniek[Math.floor(Math.random() * uniek.length)]; ingevuld[waar[l2]] = l2; } }
    zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "Vul bij elk cijfer de letter in.";
    Speelhal.bezig(0); teken();
  }
  function paletTeken() {
    palet.innerHTML = "";
    var cijfers = Object.keys(waar).map(function (l) { return waar[l]; }).sort(function (a, b) { return a - b; });
    cijfers.forEach(function (c) {
      var vak = document.createElement("span");
      vak.style.cssText = "display:inline-flex;align-items:center;gap:4px;background:#f1f2f7;border-radius:8px;padding:.25rem .5rem";
      var lab = document.createElement("b"); lab.textContent = c; lab.style.color = "#2563eb";
      var inp = document.createElement("input"); inp.maxLength = 1;
      inp.style.cssText = "width:26px;height:26px;text-align:center;text-transform:uppercase;border:1px solid #c7d7ff;border-radius:5px";
      inp.value = ingevuld[c] || "";
      inp.addEventListener("input", function () {
        var v = (inp.value || "").toUpperCase().replace(/[^A-Z]/g, "");
        inp.value = v.slice(-1); ingevuld[c] = inp.value;
        zetten++; Speelhal.bezig(zetten); fraseTeken(); controleer();
      });
      vak.appendChild(lab); vak.appendChild(inp);
      palet.appendChild(vak);
    });
  }
  function fraseTeken() {
    frase.innerHTML = "";
    gezegde.split(" ").forEach(function (woord) {
      var w = document.createElement("span");
      w.style.cssText = "display:inline-block;margin:0 .6rem";
      woord.split("").forEach(function (l) {
        var cel = document.createElement("span");
        cel.style.cssText = "display:inline-block;min-width:1.1rem;border-bottom:2px solid #1b1f2a;margin:0 1px;font-size:1.05rem";
        var c = waar[l], il = ingevuld[c];
        if (il) cel.textContent = il; else { cel.textContent = c; cel.style.color = "#2563eb"; cel.style.fontSize = ".85rem"; }
        w.appendChild(cel);
      });
      frase.appendChild(w);
    });
  }
  function teken() { paletTeken(); fraseTeken(); }
  function controleer() {
    if (klaar) return;
    for (var l in waar) if (ingevuld[waar[l]] !== l) return;
    klaar = true;
    meld.textContent = "Ontcijferd: " + gezegde + "!";
    Speelhal.klaar({ score: Math.max(10, 1500 - Math.round((Date.now() - beginTijd) / 1000)), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: "cryptogram opgelost" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();