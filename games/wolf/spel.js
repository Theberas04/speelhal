// Wolf, geit en kool: breng alles veilig over de rivier.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NAMEN = { wolf: "Wolf", geit: "Geit", kool: "Kool" };
  var items, boer, boot, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:640px";
  vlak.appendChild(sch);
  var oevers = document.createElement("div");
  oevers.style.cssText = "display:flex;gap:20px;align-items:flex-start";
  var meld = document.createElement("p"); meld.className = "klad";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Vaar over";
  sch.appendChild(oevers); sch.appendChild(knop); sch.appendChild(meld);

  function nieuw() {
    items = { wolf: "L", geit: "L", kool: "L" }; boer = "L"; boot = null; zetten = 0; klaar = false;
    meld.textContent = "Klik een dier of de kool om mee te nemen, dan Vaar over.";
    Speelhal.bezig(0); teken();
  }
  function kies(naam) {
    if (klaar) return;
    if (boot === naam) boot = null;
    else if (items[naam] === boer && boot === null) boot = naam;
    else return;
    teken();
  }
  function gevaar() {
    var kant = { L: [], R: [] };
    for (var n in items) kant[items[n]].push(n);
    var oevers = ["L", "R"];
    for (var i = 0; i < oevers.length; i++) {
      var k = oevers[i];
      if (k === boer) continue; // de boer houdt toezicht
      var heeft = kant[k];
      if (heeft.indexOf("wolf") >= 0 && heeft.indexOf("geit") >= 0) { einde(false, "De wolf at de geit op."); return true; }
      if (heeft.indexOf("geit") >= 0 && heeft.indexOf("kool") >= 0) { einde(false, "De geit at de kool op."); return true; }
    }
    return false;
  }
  function vaar() {
    if (klaar) return;
    boer = boer === "L" ? "R" : "L";
    if (boot) { items[boot] = boer; boot = null; }
    zetten++; Speelhal.bezig(zetten);
    var fout = gevaar();
    if (!fout && items.wolf === "R" && items.geit === "R" && items.kool === "R") {
      klaar = true; meld.textContent = "Alles veilig aan de overkant! (" + zetten + " overtochten)";
      Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " overtochten" });
    }
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true; meld.textContent = tekst;
    Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: gewonnen, detail: tekst });
    return tekst;
  }
  function teken() {
    oevers.innerHTML = "";
    ["L", "R"].forEach(function (k) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "min-width:150px;min-height:150px;border:2px solid #e6e8f0;border-radius:12px;padding:10px;background:" + (boer === k ? "#eef4ff" : "#fff");
      var titel = document.createElement("b"); titel.textContent = (k === "L" ? "Linkeroever" : "Rechteroever") + (boer === k ? " (boer)" : "");
      kolom.appendChild(titel);
      ["wolf", "geit", "kool"].forEach(function (n) {
        if (items[n] === k) {
          var rij = document.createElement("div");
          rij.textContent = NAMEN[n]; rij.style.cssText = "margin-top:6px;padding:.3rem .6rem;background:#e8efff;border-radius:8px;cursor:pointer";
          rij.addEventListener("click", function () { kies(n); });
          kolom.appendChild(rij);
        }
      });
      oevers.appendChild(kolom);
    });
    if (boot) {
      var b = document.createElement("div");
      b.textContent = "In de boot: " + NAMEN[boot] + " (klik om terug te zetten)";
      b.style.cssText = "padding:.3rem .6rem;background:#fde68a;border-radius:8px;cursor:pointer";
      b.addEventListener("click", function () { kies(boot); });
      oevers.appendChild(b);
    }
  }
  knop.addEventListener("click", vaar);
  window.spelOpnieuw = nieuw; nieuw();
})();
