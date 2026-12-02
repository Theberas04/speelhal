// Quiz: het lichaam. Tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var score = 0, goed = 0, beurt = 0, klaar = false, vraag = "", juist = "", opties = [], begin = Date.now();

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniek(a) { var u = []; a.forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); }); return u; }

  var VRAGEN = [
    ["Waarmee ruik je?", "neus", ["oor", "hand"]],
    ["Waarmee hoor je?", "oor", ["neus", "voet"]],
    ["Waarmee proef je?", "tong", ["knie", "haar"]],
    ["Wat pompt bloed door je lichaam?", "hart", ["long", "maag"]],
    ["Waarmee knip je?", "oog", ["teen", "arm"]],
    ["Waar zit je knie?", "been", ["hoofd", "buik"]],
    ["Waarmee pak je iets vast?", "hand", ["voet", "rug"]],
    ["Waarmee loop je?", "voet", ["oor", "neus"]],
    ["Wat zit bovenop je hoofd?", "haar", ["teen", "buik"]],
    ["Waarmee kauw je?", "tand", ["oog", "knie"]],
    ["Wat verbindt je hoofd en je romp?", "nek", ["teen", "hart"]],
    ["Waarmee zwaai je?", "arm", ["long", "maag"]]
  ];

  function nieuweVraag() {
    var k = VRAGEN[Math.floor(Math.random() * VRAGEN.length)];
    vraag = k[0]; juist = k[1];
    opties = schud(uniek(k[2].concat([juist])));
    teken();
  }

  function nieuw() {
    score = 0; goed = 0; beurt = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    klad.textContent = AANTAL + " vragen.";
    nieuweVraag();
  }

  function kies(waarde) {
    if (klaar) return;
    if (waarde === juist) { goed++; score += 10; Speelhal.bezig(score); }
    else { score = Math.max(0, score - 5); Speelhal.bezig(score); }
    beurt++;
    if (beurt >= AANTAL) return einde();
    nieuweVraag();
  }

  function einde() {
    klaar = true;
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: AANTAL,
      gewonnen: goed * 2 >= AANTAL, detail: goed + " van " + AANTAL + " goed" });
  }

  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font-size:.95rem;color:#6b7280";
    kop.textContent = "Vraag " + (beurt + 1) + " van " + AANTAL;
    scherm.appendChild(kop);
    var vr = document.createElement("div");
    vr.style.cssText = "font:700 1.35rem system-ui;text-align:center";
    vr.textContent = vraag;
    scherm.appendChild(vr);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
    opties.forEach(function (waarde) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font:600 1.15rem system-ui;min-width:110px;min-height:60px";
      kn.textContent = waarde;
      kn.addEventListener("click", function () { kies(waarde); });
      rij.appendChild(kn);
    });
    scherm.appendChild(rij);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
