// // Water en emmer: Meet precies vier liter af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"emmers": [{"naam": "Emmer 3 L", "cap": 3}, {"naam": "Emmer 5 L", "cap": 5}], "doel": {"emmer": 1, "hoeveelheid": 4}};
  var emmers = CFG.emmers, doel = CFG.doel, staat, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;gap:26px;align-items:flex-end;justify-content:center;";
  vlak.appendChild(houder);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:14px;max-width:520px;";
  vlak.appendChild(knoppen);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Vul, leeg en giet over tot er precies " + doel.hoeveelheid + " liter in " + emmers[doel.emmer].naam + " zit.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function teken() {
    houder.innerHTML = "";
    emmers.forEach(function (e, i) {
      var wrap = document.createElement("div");
      wrap.style.cssText = "text-align:center;";
      var fles = document.createElement("div");
      fles.style.cssText = "width:90px;height:150px;border:3px solid #334155;border-radius:0 0 12px 12px;position:relative;overflow:hidden;background:#eff6ff;";
      var vulling = document.createElement("div");
      var h = Math.round(150 * staat[i] / e.cap);
      vulling.style.cssText = "position:absolute;bottom:0;left:0;right:0;height:" + h + "px;background:#3b82f6;transition:height .15s;";
      fles.appendChild(vulling);
      wrap.appendChild(fles);
      var lab = document.createElement("div");
      lab.style.cssText = "margin-top:6px;font-weight:700;";
      lab.textContent = e.naam + ": " + staat[i] + "/" + e.cap + " L";
      wrap.appendChild(lab);
      houder.appendChild(wrap);
    });
    knoppen.innerHTML = "";
    voegKnop("Vul " + emmers[0].naam, function () { vul(0); });
    voegKnop("Leeg " + emmers[0].naam, function () { leeg(0); });
    voegKnop("Vul " + emmers[1].naam, function () { vul(1); });
    voegKnop("Leeg " + emmers[1].naam, function () { leeg(1); });
    voegKnop("Giet " + emmers[0].naam + " → " + emmers[1].naam, function () { giet(0, 1); });
    voegKnop("Giet " + emmers[1].naam + " → " + emmers[0].naam, function () { giet(1, 0); });
  }
  function voegKnop(t, fn) {
    var kn = document.createElement("button");
    kn.type = "button"; kn.className = "knopje klein";
    kn.style.cssText = "min-height:40px;padding:.5rem .8rem;min-width:110px;";
    kn.textContent = t; kn.addEventListener("click", fn);
    knoppen.appendChild(kn);
  }
  function tel() { zetten++; Speelhal.bezig(staat[doel.emmer]); teken(); controleer(); }
  function vul(i) { if (afgelopen) return; if (staat[i] === emmers[i].cap) return; staat[i] = emmers[i].cap; tel(); }
  function leeg(i) { if (afgelopen) return; if (staat[i] === 0) return; staat[i] = 0; tel(); }
  function giet(a, b) {
    if (afgelopen) return;
    var ruimte = emmers[b].cap - staat[b];
    var over = Math.min(staat[a], ruimte);
    if (over === 0) return;
    staat[a] -= over; staat[b] += over; tel();
  }
  function controleer() {
    if (staat[doel.emmer] === doel.hoeveelheid) {
      afgelopen = true;
      meld.textContent = "Gemeten: precies " + doel.hoeveelheid + " liter!";
      Speelhal.klaar({ score: Math.max(0, 300 - zetten * 10), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: doel.hoeveelheid + " liter in " + zetten + " zetten" });
    }
  }
  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = "";
    staat = emmers.map(function () { return 0; });
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
