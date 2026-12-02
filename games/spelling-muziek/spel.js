// Spelling: muziek. Kies de juiste spelling.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    ["gitaar", "gitaer", "gittar"],
    ["piano", "pianno", "pjano"],
    ["viool", "viol", "vioal"],
    ["trompet", "trompett", "tromppet"],
    ["cello", "chelo", "celo"],
    ["fluit", "fluyt", "fluut"],
    ["harp", "harpp", "haarp"],
    ["noot", "noote", "nott"],
    ["dirigent", "dirigentt", "dirrigent"],
    ["koor", "koorr", "kooor"]
  ];
  var AANTAL = 8;
  var vragen = [], goed = 0, gedaan = 0, klaar = false;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.9rem;align-items:center;max-width:520px";
  var vraagEl = document.createElement("div");
  vraagEl.style.cssText = "font:700 1.2rem system-ui;text-align:center";
  var knoppenEl = document.createElement("div");
  knoppenEl.style.cssText = "display:flex;flex-direction:column;gap:.6rem;width:100%;max-width:320px";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(vraagEl); scherm.appendChild(knoppenEl); scherm.appendChild(klad);
  vlak.appendChild(scherm);

  function nieuw() {
    vragen = VRAGEN.slice().sort(function () { return Math.random() - 0.5; }).slice(0, AANTAL);
    goed = 0; gedaan = 0; klaar = false;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    var v = vragen[gedaan];
    vraagEl.textContent = "Wat is goed geschreven?";
    klad.textContent = "Vraag " + (gedaan + 1) + " van " + AANTAL + " -- goed: " + goed;
    knoppenEl.innerHTML = "";
    var opties = [v[0], v[1], v[2]].sort(function () { return Math.random() - 0.5; });
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:54px;font-size:1.15rem;font-weight:600";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o === v[0]); });
      knoppenEl.appendChild(b);
    });
  }

  function kies(juist) {
    if (klaar) return;
    gedaan += 1;
    if (juist) goed += 1;
    Speelhal.bezig(goed);
    if (gedaan >= AANTAL) return einde();
    volgende();
  }

  function einde() {
    klaar = true;
    klad.textContent = "Klaar: " + goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({ score: goed * 10, zetten: AANTAL, gewonnen: goed >= 5, detail: goed + " van " + AANTAL + " goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
