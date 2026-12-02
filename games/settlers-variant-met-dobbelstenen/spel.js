// Settlers-variant: gooi dobbelstenen en verzamel grondstoffen; wie het eerst bij het doel is wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOEL = 40;
  var spel = document.createElement("div");
  spel.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(spel);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var mijnVak, hunVak, gooiKnop;
  var mijn, hun, klaar;

  function maakVak(label) {
    var w = document.createElement("div");
    w.style.cssText = "display:flex;gap:10px;align-items:center";
    var t = document.createElement("span");
    t.textContent = label + ": ";
    t.style.cssText = "font-weight:600";
    var b = document.createElement("b");
    b.style.cssText = "font-size:1.3rem";
    b.textContent = "0";
    var dobbel = document.createElement("div");
    dobbel.style.cssText = "display:flex;gap:6px";
    w.appendChild(t); w.appendChild(b); w.appendChild(dobbel);
    spel.appendChild(w);
    return { waarde: b, dobbel: dobbel };
  }
  function tekenDobbel(doel, n) {
    doel.innerHTML = "";
    for (var d = 0; d < 2; d++) {
      var v = n[d];
      var die = document.createElement("div");
      die.style.cssText = "width:44px;height:44px;border:2px solid #1b1f2a;border-radius:8px;display:grid;" +
        "grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:4px;background:#fff";
      var pos = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
      var aa = pos[v] || [];
      for (var p = 0; p < 9; p++) {
        var cel = document.createElement("div");
        if (aa.indexOf(p) >= 0) cel.style.cssText = "width:8px;height:8px;border-radius:50%;background:#1b1f2a;margin:auto";
        die.appendChild(cel);
      }
      doel.appendChild(die);
    }
  }
  function worp() { return [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; }
  function nieuw() {
    mijn = 0; hun = 0; klaar = false;
    spel.innerHTML = "";
    gooiKnop = document.createElement("button");
    gooiKnop.type = "button";
    gooiKnop.className = "knopje klein";
    gooiKnop.textContent = "Gooien";
    gooiKnop.addEventListener("click", gooi);
    var vak1 = maakVak("Jij");
    var vak2 = maakVak("Computer");
    mijnVak = vak1; hunVak = vak2;
    spel.appendChild(gooiKnop);
    klad.textContent = "Wie het eerst " + DOEL + " grondstoffen heeft, wint.";
    Speelhal.bezig(0);
  }
  function gooi() {
    if (klaar) return;
    var m = worp();
    mijn += m[0] + m[1];
    tekenDobbel(mijnVak.dobbel, m);
    mijnVak.waarde.textContent = mijn;
    Speelhal.bezig(mijn);
    if (mijn >= DOEL) { einde(true); return; }
    var h = worp();
    hun += h[0] + h[1];
    tekenDobbel(hunVak.dobbel, h);
    hunVak.waarde.textContent = hun;
    if (hun >= DOEL) { einde(false); return; }
    klad.textContent = "Jij " + mijn + ", computer " + hun + ". Gooi nog eens.";
  }
  function einde(gewonnen) {
    klaar = true;
    klad.textContent = gewonnen ? "Jij hebt gewonnen!" : "De computer was eerder klaar.";
    Speelhal.klaar({ score: mijn, gewonnen: gewonnen, detail: "jij " + mijn + " tegen " + hun });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();