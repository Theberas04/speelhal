// Puzzel: de wolf, de geit en de kool
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = ["Wolf", "Geit", "Kool"];
  var LINKS = 0, RECHTS = 1;
  var kant, boerKant, keuze, klaar, begonnen, startTijd, stappen;
  var vak = document.createElement("div");
  vak.style.cssText = "display:flex;gap:20px;justify-content:space-between;flex-wrap:wrap;";
  var klad = document.createElement("p");
  klad.className = "klad";
  var vaar = document.createElement("button");
  vaar.type = "button";
  vaar.className = "knopje";
  vaar.textContent = "Vaar over";
  vaar.style.padding = "14px 18px";
  vaar.addEventListener("click", function () { vaarOver(); });
  vlak.appendChild(vak);
  vlak.appendChild(vaar);
  vlak.appendChild(klad);

  function nieuw() {
    kant = [true, true, true]; // true = links
    boerKant = LINKS; keuze = -1; klaar = false; begonnen = false; startTijd = 0; stappen = 0;
    Speelhal.bezig(0);
    klad.textContent = "Neem telkens hoogstens één dier of de kool mee. Zonder de boer eet de wolf de geit en eet de geit de kool op.";
    teken();
  }
  function teken() {
    vak.innerHTML = "";
    [LINKS, RECHTS].forEach(function (k) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "flex:1;min-width:140px;padding:10px;background:#eef1f9;border-radius:10px;";
      kolom.innerHTML = "<b>" + (k === LINKS ? "Linkeroever" : "Rechteroever") + "</b>";
      ITEMS.forEach(function (naam, i) {
        if ((kant[i] ? LINKS : RECHTS) !== k) return;
        var b = document.createElement("div");
        b.style.cssText = "padding:10px;margin:6px 0;border-radius:8px;background:" +
          (keuze === i && boerKant === k ? "#f6c945" : "#fff") + ";border:1px solid #c9cee0;cursor:pointer;";
        b.textContent = naam;
        b.addEventListener("click", function () { if (boerKant === k) { if (!begonnen) { begonnen = true; startTijd = Date.now(); } keuze = keuze === i ? -1 : i; teken(); } });
        kolom.appendChild(b);
      });
      if (boerKant === k) {
        var boer = document.createElement("div");
        boer.style.cssText = "padding:8px;margin-top:6px;font-weight:700;color:#2764a8;";
        boer.textContent = "Boer staat hier";
        kolom.appendChild(boer);
      }
      vak.appendChild(kolom);
    });
  }
  function gegeten() {
    function samen(a, b, k) { return (kant[a] ? LINKS : RECHTS) === k && (kant[b] ? LINKS : RECHTS) === k; }
    if (boerKant !== LINKS && samen(0, 1, LINKS)) return "wolf eet de geit";
    if (boerKant !== LINKS && samen(1, 2, LINKS)) return "geit eet de kool";
    if (boerKant !== RECHTS && samen(0, 1, RECHTS)) return "wolf eet de geit";
    if (boerKant !== RECHTS && samen(1, 2, RECHTS)) return "geit eet de kool";
    return null;
  }
  function vaarOver() {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    if (keuze >= 0) kant[keuze] = !kant[keuze];
    boerKant = boerKant === LINKS ? RECHTS : LINKS;
    keuze = -1;
    stappen++;
    Speelhal.bezig(stappen);
    teken();
    var fout = gegeten();
    if (fout) { klad.textContent = "Helaas: " + fout + "."; einde(false); return; }
    if (kant.every(function (k) { return !k; })) { einde(true); return; }
    klad.textContent = "Goed gegaan. Ga verder.";
  }
  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 1 : 0, tijdMs: begonnen ? Date.now() - startTijd : 0, zetten: stappen, gewonnen: gewonnen,
      detail: gewonnen ? "alles veilig overgezet" : "er werd iets opgegeten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
