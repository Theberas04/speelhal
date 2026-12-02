// Woorden sorteren: techniek: sleep de woorden naar de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var GROEPEN = [{"naam": "Gereedschap", "woorden": ["hamer", "zaag", "boor", "schroef", "tang", "bout"]}, {"naam": "Elektronica", "woorden": ["muis", "toetsenbord", "monitor", "printer", "sensor"]}];
  var gekozen = null, klaar = false, beginTijd = 0, gedaan = 0, totaal = 0;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik een woord en daarna de groep waar het bij hoort.";
  var pool = document.createElement("div");
  pool.className = "row";
  pool.style.marginTop = "14px";
  var vakken = document.createElement("div");
  vakken.style.cssText = "display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:14px;";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(pool); vlak.appendChild(vakken); vlak.appendChild(melding);

  function nieuw() {
    klaar = false; gekozen = null; gedaan = 0; beginTijd = Date.now(); melding.textContent = "";
    pool.innerHTML = ""; vakken.innerHTML = "";
    var alle = [];
    GROEPEN.forEach(function (g) { g.woorden.forEach(function (w) { alle.push({ w: w, g: g.naam }); }); });
    totaal = alle.length;
    for (var i = alle.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = alle[i]; alle[i] = alle[j]; alle[j] = t; }
    alle.forEach(function (item) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = item.w; b.dataset.g = item.g;
      b.addEventListener("click", function () { kies(b); });
      pool.appendChild(b);
    });
    GROEPEN.forEach(function (g) {
      var box = document.createElement("div");
      box.style.cssText = "min-width:140px;min-height:90px;border:2px dashed #cbd5e1;border-radius:10px;padding:8px;";
      var t = document.createElement("strong");
      t.textContent = g.naam;
      box.appendChild(t);
      box.dataset.naam = g.naam;
      box.addEventListener("click", function () { plaats(box); });
      vakken.appendChild(box);
    });
    Speelhal.bezig(0);
  }
  function kies(b) {
    if (klaar) return;
    if (gekozen) gekozen.style.outline = "";
    gekozen = b; b.style.outline = "3px solid #2563eb";
  }
  function plaats(box) {
    if (klaar || !gekozen) { melding.style.color = "#c0272d"; if (!gekozen) melding.textContent = "Kies eerst een woord."; return; }
    var b = gekozen;
    if (b.dataset.g === box.dataset.naam) {
      b.style.outline = ""; b.disabled = true; b.style.background = "#bbf7d0";
      box.appendChild(document.createElement("br")); box.appendChild(b);
      gekozen = null; gedaan++; Speelhal.bezig(gedaan); melding.style.color = "#0f9d58"; melding.textContent = "Goed!";
      if (gedaan >= totaal) {
        klaar = true; var ms = Date.now() - beginTijd;
        Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: totaal, gewonnen: true, detail: "alles gesorteerd" });
      }
    } else { melding.style.color = "#c0272d"; melding.textContent = "Dat woord hoort niet in die groep."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
