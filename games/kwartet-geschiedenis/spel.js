// Kwartet: geschiedenis -- verzamel de vier kaarten per groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KWARTETTEN = [["Oorlog", "Wereldoorlog I", "Wereldoorlog II", "Koude Oorlog", "Golfoorlog"], ["Tijdvak", "Oudheid", "Middeleeuwen", "Renaissance", "Nieuwe Tijd"], ["Persoon", "Napoleon", "Cleopatra", "Julius Caesar", "Willem van Oranje"], ["Uitvinding", "Drukkunst", "Telefoon", "Gloeilamp", "Stoommachine"]];    // vier groepen van elk vier kaarten
  var kaarten, gekozen, verzameld, zetten, klaar, beginTijd;

  var kop = document.createElement("p");
  kop.className = "klad";
  kop.textContent = "Kies vier kaarten van dezelfde groep.";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, minmax(66px, 92px))";
  rooster.style.gap = "8px";
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(meld);

  function schud(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }

  function nieuw() {
    kaarten = [];
    KWARTETTEN.forEach(function (k) {
      for (var i = 1; i < 5; i++) kaarten.push({ cat: k[0], item: k[i] });
    });
    schud(kaarten);
    gekozen = []; verzameld = []; zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      if (verzameld.indexOf(k) >= 0) return;
      var isGekozen = gekozen.indexOf(i) >= 0;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "min-width:66px;min-height:88px;font-size:.72rem;font-weight:600;padding:4px;" +
        "line-height:1.15;word-break:break-word;display:flex;flex-direction:column;gap:2px;" +
        "border:2px solid " + (isGekozen ? "#2563eb" : "#e6e8f0") + ";" +
        "background:" + (isGekozen ? "#dbeafe" : "#fff") + ";";
      var catEl = document.createElement("span");
      catEl.style.cssText = "font-size:.58rem;color:#6b7280;text-transform:uppercase;";
      catEl.textContent = k.cat;
      var itEl = document.createElement("span");
      itEl.textContent = k.item;
      b.appendChild(catEl); b.appendChild(itEl);
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
    meld.textContent = "Verzameld: " + (verzameld.length / 4) + " van 4 kwartetten.";
  }

  function klik(i) {
    if (klaar) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) { gekozen.splice(p, 1); teken(); return; }
    if (gekozen.length >= 4) return;
    gekozen.push(i);
    teken();
    if (gekozen.length === 4) beoordeel();
  }

  function beoordeel() {
    zetten++;
    var cat = kaarten[gekozen[0]].cat;
    var goed = gekozen.every(function (i) { return kaarten[i].cat === cat; });
    if (goed) {
      gekozen.forEach(function (i) { verzameld.push(kaarten[i]); });
      gekozen = [];
      Speelhal.bezig(verzameld.length / 4);
      teken();
      if (verzameld.length === kaarten.length) einde();
    } else {
      gekozen = [];
      teken();
    }
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: verzameld.length / 4,
      tijdMs: Date.now() - beginTijd,
      zetten: zetten,
      gewonnen: true,
      detail: "vier kwartetten in " + zetten + " pogingen"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
