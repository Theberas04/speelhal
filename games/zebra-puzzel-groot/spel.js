// // Zebra-puzzel groot: Zes personen, zes huizen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"n": 6, "personen": ["Anna", "Bram", "Cato", "Daan", "Eva", "Finn"], "attributen": [{"naam": "huisnummer", "waarden": ["1", "2", "3", "4", "5", "6"]}, {"naam": "kleur", "waarden": ["rood", "groen", "blauw", "geel", "wit", "paars"]}, {"naam": "land", "waarden": ["Nederland", "België", "Duitsland", "Frankrijk", "Spanje", "Italië"]}, {"naam": "drank", "waarden": ["thee", "koffie", "melk", "water", "sap", "cola"]}, {"naam": "beroep", "waarden": ["arts", "bakker", "leraar", "timmerman", "boer", "schilder"]}, {"naam": "huisdier", "waarden": ["hond", "kat", "vis", "vogel", "konijn", "paard"]}]};
  var N = CFG.n, personen = CFG.personen, attributen = CFG.attributen;
  var oplossing, keuze, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "max-width:100%;overflow:auto;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Lees de aanwijzingen en vul de tabel in.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function permutatie(waarden) {
    var a = waarden.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function genereer() {
    oplossing = [];
    attributen.forEach(function (at) {
      var p = permutatie(at.waarden);
      oplossing.push(p); // oplossing[k][persoon] = waarde
    });
    // aanwijzingen
    var aanwijzingen = [];
    var betrokken = attributen.map(function (a, i) { return i; });
    var aantal = N + attributen.length;
    for (var k = 0; k < aantal; k++) {
      var a1 = Math.floor(Math.random() * attributen.length);
      var a2 = Math.floor(Math.random() * attributen.length);
      if (a1 === a2) { a2 = (a2 + 1) % attributen.length; }
      var pers = Math.floor(Math.random() * N);
      var va = oplossing[a1][pers], vb = oplossing[a2][pers];
      aanwijzingen.push("De persoon met " + attributen[a1].naam + " \u201C" + va + "\u201D heeft " + attributen[a2].naam + " \u201C" + vb + "\u201D.");
      // soms een 'naast'-aanwijzing via huisnummer
      if (attributen.some(function (a) { return a.naam === "huisnummer"; })) {
        var hi = attributen.findIndex(function (a) { return a.naam === "huisnummer"; });
        if (hi >= 0) {
          var h1 = oplossing[hi][pers];
          var buur = oplossing[hi].indexOf(String(Number(h1) + 1));
          if (buur >= 0) {
            var andere = Math.floor(Math.random() * attributen.length);
            aanwijzingen.push("De bewoner van huis " + h1 + " woont naast de persoon met " + attributen[andere].naam + " \u201C" + oplossing[andere][buur] + "\u201D.");
          }
        }
      }
    }
    uitspraak = aanwijzingen;
  }
  var uitspraak = [];

  function teken() {
    houder.innerHTML = "";
    var ul = document.createElement("ul");
    ul.style.cssText = "margin:0 0 12px;padding-left:1.2rem;font-size:.9rem;";
    uitspraak.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    houder.appendChild(ul);
    var tabel = document.createElement("table");
    tabel.style.cssText = "border-collapse:collapse;";
    var kop = document.createElement("tr");
    kop.appendChild(document.createElement("th"));
    attributen.forEach(function (a) { var th = document.createElement("th"); th.style.cssText = "padding:4px 6px;font-size:.8rem;text-align:left;"; th.textContent = a.naam; kop.appendChild(th); });
    tabel.appendChild(kop);
    for (var p = 0; p < N; p++) {
      var tr = document.createElement("tr");
      var th2 = document.createElement("th"); th2.style.cssText = "padding:4px 6px;font-size:.85rem;text-align:right;"; th2.textContent = personen[p]; tr.appendChild(th2);
      for (var a = 0; a < attributen.length; a++) {
        var td = document.createElement("td"); td.style.cssText = "padding:3px;";
        var sel = document.createElement("select");
        sel.style.cssText = "min-height:36px;border-radius:6px;border:1px solid #cbd5e1;padding:2px;";
        var leeg = document.createElement("option"); leeg.value = ""; leeg.textContent = "?"; sel.appendChild(leeg);
        attributen[a].waarden.forEach(function (w) { var o = document.createElement("option"); o.value = w; o.textContent = w; sel.appendChild(o); });
        sel.value = keuze[a][p] || "";
        (function (ap, pp) { sel.addEventListener("change", function () { keuze[ap][pp] = sel.value; zetten++; Speelhal.bezig(zetten); controleer(); }); })(a, p);
        td.appendChild(sel); tr.appendChild(td);
      }
      tabel.appendChild(tr);
    }
    houder.appendChild(tabel);
  }

  function controleer() {
    for (var a = 0; a < attributen.length; a++) for (var p = 0; p < N; p++) if (keuze[a][p] !== oplossing[a][p]) return;
    afgelopen = true;
    meld.textContent = "Alles klopt!";
    Speelhal.klaar({ score: Math.max(0, 400 - zetten * 4), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "logicapuzzel opgelost" });
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = "";
    genereer();
    keuze = attributen.map(function () { return new Array(N).fill(""); });
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
