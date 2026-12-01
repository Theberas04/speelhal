// Volgordepuzzel: zet de gebeurtenissen in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GOED = [
    "Je koopt een kaartje op het station.",
    "Je loopt naar het juiste perron.",
    "De trein komt aanrijden.",
    "Je stapt in de trein.",
    "Je zoekt een vrije plek.",
    "De conducteur controleert je kaartje.",
    "Je stapt uit op je bestemming."
  ];
  var items, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:8px;max-width:560px;align-items:stretch";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);

  function nieuw() {
    items = GOED.map(function (t, i) { return { t: t, i: i }; });
    items.sort(function () { return Math.random() - 0.5; });
    zetten = 0; klaar = false;
    meld.textContent = "Een goed begin is het halve werk.";
    Speelhal.bezig(0); teken();
  }

  function wissel(p, q) {
    if (klaar || p < 0 || q < 0 || p >= items.length || q >= items.length) return;
    var t = items[p]; items[p] = items[q]; items[q] = t;
    zetten++; Speelhal.bezig(zetten); teken(); controleer();
  }

  function juist() {
    for (var i = 0; i < items.length; i++) if (items[i].i !== i) return false;
    return true;
  }

  function controleer() {
    if (klaar || !juist()) return;
    klaar = true;
    meld.textContent = "Precies de juiste volgorde!";
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
  }

  function teken() {
    sch.innerHTML = "";
    items.forEach(function (it, p) {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;gap:6px;align-items:center;background:#fff;border:1px solid #e6e8f0;border-radius:9px;padding:.35rem .5rem";
      var num = document.createElement("b"); num.textContent = (p + 1) + "."; num.style.cssText = "width:1.4rem;color:#6b7280";
      var tekst = document.createElement("span"); tekst.textContent = it.t; tekst.style.cssText = "flex:1";
      var op = document.createElement("button"); op.type = "button"; op.className = "knopje klein"; op.textContent = "\u25B2";
      op.addEventListener("click", function () { wissel(p, p - 1); });
      var neer = document.createElement("button"); neer.type = "button"; neer.className = "knopje klein"; neer.textContent = "\u25BC";
      neer.addEventListener("click", function () { wissel(p, p + 1); });
      rij.appendChild(num); rij.appendChild(tekst); rij.appendChild(op); rij.appendChild(neer);
      sch.appendChild(rij);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
