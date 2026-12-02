// Puzzel: de brug over -- steek over binnen de tijd
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MENSEN = [["Anna", 1], ["Bram", 2], ["Cas", 5], ["Duif", 10]];
  var kant, toorts, gekozen, klaar, begonnen, startTijd, oversteken, beste;
  var vak = document.createElement("div");
  vak.style.cssText = "display:flex;gap:20px;justify-content:space-between;flex-wrap:wrap;";
  var klad = document.createElement("p");
  klad.className = "klad";
  var knop = document.createElement("button");
  knop.type = "button";
  knop.className = "knopje";
  knop.textContent = "Steek over";
  knop.style.padding = "14px 18px";
  knop.addEventListener("click", function () { steekOver(); });
  vlak.appendChild(vak);
  vlak.appendChild(knop);
  vlak.appendChild(klad);

  function nieuw() {
    kant = [true, true, true, true]; // true = links
    toorts = true; gekozen = []; klaar = false; begonnen = false; startTijd = 0;
    oversteken = 0; beste = 0;
    Speelhal.bezig(0);
    klad.textContent = "Er is één toorts. Er kunnen hoogstens twee mensen samen over. Iemand moet de toorts terugbrengen.";
    teken();
  }
  function teken() {
    vak.innerHTML = "";
    [true, false].forEach(function (k) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "flex:1;min-width:140px;padding:10px;background:#eef1f9;border-radius:10px;";
      kolom.innerHTML = "<b>" + (k ? "Deze kant" : "Overkant") + "</b>";
      MENSEN.forEach(function (m, i) {
        if (kant[i] !== k) return;
        var b = document.createElement("div");
        var gekozenNu = gekozen.indexOf(i) >= 0;
        b.style.cssText = "padding:10px;margin:6px 0;border-radius:8px;background:" + (gekozenNu ? "#f6c945" : "#fff") +
          ";border:1px solid #c9cee0;cursor:pointer;";
        b.textContent = m[0] + " (" + m[1] + " min)";
        b.addEventListener("click", function () { kies(i); });
        kolom.appendChild(b);
      });
      if (toorts === k) {
        var t = document.createElement("div");
        t.style.cssText = "padding:8px;font-weight:700;color:#d35400;";
        t.textContent = "Toorts is hier";
        kolom.appendChild(t);
      }
      vak.appendChild(kolom);
    });
  }
  function kies(i) {
    if (klaar) return;
    if (kant[i] !== toorts) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) gekozen.splice(p, 1);
    else if (gekozen.length < 2) gekozen.push(i);
    teken();
  }
  function steekOver() {
    if (klaar || !gekozen.length) { klad.textContent = "Kies eerst één of twee mensen aan de kant van de toorts."; return; }
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    var duur = Math.max.apply(null, gekozen.map(function (i) { return MENSEN[i][1]; }));
    oversteken += duur;
    gekozen.forEach(function (i) { kant[i] = !kant[i]; });
    toorts = !toorts;
    gekozen = [];
    Speelhal.bezig(oversteken);
    teken();
    klad.textContent = "Totale oversteektijd: " + oversteken + " minuten.";
    if (kant.every(function (k) { return !k; })) einde();
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: oversteken, tijdMs: begonnen ? Date.now() - startTijd : 0, zetten: 0, gewonnen: oversteken <= 17,
      detail: "iedereen over in " + oversteken + " minuten (het kan in 17)" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
