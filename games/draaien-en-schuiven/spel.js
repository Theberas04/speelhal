// Draaien en schuiven: welke figuur is alleen gedraaid?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VORM = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 2]];
  var TRANSFORMS = ["rotate(90deg)", "scaleX(-1)", "scaleY(-1)", "rotate(90deg) scaleX(-1)"];
  var ronde, goed, klaar, begonnen, startTijd, juist;
  var voorbeeld = document.createElement("div");
  voorbeeld.style.cssText = "margin:6px 0 14px;";
  var opties = document.createElement("div");
  opties.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(voorbeeld);
  vlak.appendChild(opties);
  vlak.appendChild(klad);

  function vorm(kleur, transform, groot) {
    var box = document.createElement("div");
    box.style.cssText = "position:relative;width:66px;height:66px;transform:" + (transform || "none") + ";";
    VORM.forEach(function (c) {
      var d = document.createElement("div");
      d.style.cssText = "position:absolute;left:" + (c[1] * 22) + "px;top:" + (c[0] * 22) + "px;" +
        "width:22px;height:22px;background:" + kleur + ";border-radius:3px;";
      box.appendChild(d);
    });
    var houder = document.createElement("div");
    houder.style.cssText = "width:78px;height:78px;display:grid;place-items:center;background:#f7f8fc;border-radius:10px;";
    houder.appendChild(box);
    return houder;
  }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    ronde = 0; goed = 0; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Kies de figuur die alleen gedraaid is (niet gespiegeld).";
    toon();
  }
  function toon() {
    if (ronde >= 5) { einde(); return; }
    voorbeeld.innerHTML = "<b>Voorbeeld:</b>";
    voorbeeld.appendChild(vorm("#2764a8"));
    var orde = schud([0, 1, 2, 3]);
    juist = orde.indexOf(0);
    opties.innerHTML = "";
    orde.forEach(function (t, i) {
      var houder = vorm("#2764a8", TRANSFORMS[t]);
      houder.style.cursor = "pointer";
      houder.addEventListener("click", function () { kies(i, houder); });
      opties.appendChild(houder);
    });
  }
  function kies(i, houder) {
    if (klaar || !juist === undefined) {}
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    if (i === juist) { goed++; Speelhal.bezig(goed); houder.style.border = "3px solid #0f9d58"; }
    else houder.style.border = "3px solid #c0272d";
    ronde++;
    setTimeout(function () { if (!klaar) toon(); }, 400);
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: begonnen ? Date.now() - startTijd : 0, zetten: 5, gewonnen: goed > 0,
      detail: goed + " van 5 goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
