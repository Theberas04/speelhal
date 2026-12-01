// Vloeistofpuzzel: schenk tot alle kleuren gescheiden zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KAP = 4, KLEUR = { R: "#e2504a", G: "#2fa05a", B: "#2f6ee0" };
  var START = [["R", "G", "B"], ["G", "B", "R"], ["B", "R", "G"], []];
  var buizen, keuze, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;gap:16px;align-items:flex-end";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Klik een buisje, dan een tweede om te schenken.";
  vlak.appendChild(meld);

  function nieuw() {
    buizen = START.map(function (t) { return t.slice(); });
    keuze = -1; zetten = 0; klaar = false;
    Speelhal.bezig(0); teken();
  }
  function schenk(i, j) {
    var top = buizen[i][buizen[i].length - 1];
    if (buizen[j].length >= KAP) return false;
    if (buizen[j].length && buizen[j][buizen[j].length - 1] !== top) return false;
    var aantal = 0, k = buizen[i].length - 1;
    while (k >= 0 && buizen[i][k] === top) { aantal++; k--; }
    var ruimte = KAP - buizen[j].length;
    var n = Math.min(aantal, ruimte);
    for (var a = 0; a < n; a++) { buizen[i].pop(); buizen[j].push(top); }
    return true;
  }
  function klik(i) {
    if (klaar) return;
    if (keuze === -1) { if (buizen[i].length) keuze = i; }
    else if (keuze === i) keuze = -1;
    else { if (schenk(keuze, i)) { zetten++; Speelhal.bezig(zetten); } keuze = -1; }
    teken(); controleer();
  }
  function klaarheid() {
    for (var i = 0; i < buizen.length; i++) {
      var t = buizen[i];
      if (!t.length) continue;
      for (var j = 1; j < t.length; j++) if (t[j] !== t[0]) return;
    }
    klaar = true; meld.textContent = "Alle kleuren zijn gescheiden! (" + zetten + " schenkingen)";
    Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " schenkingen" });
  }
  function teken() {
    sch.innerHTML = "";
    buizen.forEach(function (t, i) {
      var buis = document.createElement("div");
      buis.style.cssText = "width:56px;height:" + (KAP * 34) + "px;border:3px solid #1b1f2a;border-top:none;border-radius:0 0 12px 12px;display:flex;flex-direction:column-reverse;overflow:hidden;cursor:pointer;background:#f7f8fc" +
        (keuze === i ? ";box-shadow:0 0 0 3px #fde68a" : "");
      t.forEach(function (kleur) {
        var seg = document.createElement("div");
        seg.style.cssText = "height:31px;background:" + KLEUR[kleur];
        buis.appendChild(seg);
      });
      buis.addEventListener("click", function () { klik(i); });
      sch.appendChild(buis);
    });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
