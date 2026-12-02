// Verbind de woorden: eten en drinken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["appel", "Ronde vrucht met een klokhuis"], ["brood", "Gebakken van meel met beleg"], ["melk", "Witte drank van de koe"], ["kaas", "Geel product gemaakt van melk"], ["ei", "Dit leggen kippen"], ["water", "Drank zonder kleur of smaak"]];
  var links, rechts, gekozen, goed, klaar, startTijd, zetten;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;justify-content:center;max-width:720px;width:100%";
  var kolomL = document.createElement("div");
  var kolomR = document.createElement("div");
  kolomL.style.cssText = kolomR.style.cssText = "display:flex;flex-direction:column;gap:8px;flex:1;min-width:180px";
  scherm.appendChild(kolomL);
  scherm.appendChild(kolomR);
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    links = schud(PAREN.map(function (p, i) { return { i: i, tekst: p[0] }; }));
    rechts = schud(PAREN.map(function (p, i) { return { i: i, tekst: p[1] }; }));
    gekozen = -1; goed = 0; klaar = false; startTijd = Date.now(); zetten = 0;
    klad.textContent = "Kies links een woord en rechts de juiste omschrijving.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    kolomL.innerHTML = "";
    kolomR.innerHTML = "";
    links.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-weight:600;padding:.6rem;" + (p.klaar ? "background:#dcf5e6;color:#0f9d58;" : (p.i === gekozen ? "background:#2563eb;color:#fff;" : ""));
      b.textContent = p.tekst;
      b.disabled = !!p.klaar;
      b.addEventListener("click", function () { if (!p.klaar && !klaar) { gekozen = p.i; teken(); } });
      kolomL.appendChild(b);
    });
    rechts.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-weight:500;padding:.6rem;" + (p.klaar ? "background:#dcf5e6;color:#0f9d58;" : "");
      b.textContent = p.tekst;
      b.disabled = !!p.klaar;
      b.addEventListener("click", function () { kies(p); });
      kolomR.appendChild(b);
    });
  }

  function kies(p) {
    if (klaar || p.klaar || gekozen < 0) return;
    zetten++;
    if (p.i === gekozen) {
      links.forEach(function (q) { if (q.i === gekozen) q.klaar = true; });
      rechts.forEach(function (q) { if (q.i === gekozen) q.klaar = true; });
      goed++;
      Speelhal.bezig(goed * 10);
      klad.textContent = "Goed!";
      gekozen = -1;
      teken();
      if (goed >= PAREN.length) {
        klaar = true;
        Speelhal.klaar({ score: goed * 10, tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "alles verbonden" });
      }
    } else {
      klad.textContent = "Dat hoort niet bij elkaar. Probeer opnieuw.";
      gekozen = -1;
      teken();
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
