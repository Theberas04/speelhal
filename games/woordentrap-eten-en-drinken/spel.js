// Woordentrap: eten en drinken. Maak woorden die steeds een letter langer worden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TRAP = {"3": ["sap", "vis", "jam", "sla"], "4": ["thee", "kaas", "soep", "melk", "koek", "zout", "boon"], "5": ["appel", "water", "rijst", "pasta", "boter", "brood", "fruit"], "6": ["suiker", "banaan", "tomaat", "honing", "koffie"], "7": ["yoghurt", "groente", "aardbei"]};
  var score, klaar, sport, pool, gebouwd;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var lengtes = Object.keys(TRAP).map(Number).sort(function (a, b) { return a - b; });

  function schud(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    score = 0; klaar = false; sport = 0; gebouwd = [];
    Speelhal.bezig(0);
    nieuweSport();
  }

  function nieuweSport() {
    if (sport >= lengtes.length) { einde(); return; }
    var lengte = lengtes[sport];
    var opties = TRAP[lengte];
    var w = opties[Math.floor(Math.random() * opties.length)];
    pool = schud(w.split(""));
    gebouwd = [];
    klad.textContent = "Maak een woord van " + lengte + " letters.";
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font:600 .95rem system-ui;color:#6b7280";
    kop.textContent = "Sport " + (sport + 1) + " van " + lengtes.length + " -- score " + score;
    scherm.appendChild(kop);

    var ladder = document.createElement("div");
    ladder.style.cssText = "display:flex;gap:6px;justify-content:center";
    lengtes.forEach(function (l, i) {
      var vak = document.createElement("div");
      vak.textContent = l;
      vak.style.cssText = "width:34px;height:34px;display:grid;place-items:center;border-radius:8px;font:700 .9rem system-ui;" +
        "background:" + (i < sport ? "#d1fae5" : i === sport ? "#2563eb" : "#eef1f9") + ";color:" + (i === sport ? "#fff" : "#1b1f2a");
      ladder.appendChild(vak);
    });
    scherm.appendChild(ladder);

    var bouw = document.createElement("div");
    bouw.style.cssText = "min-height:2.6rem;font:700 1.6rem system-ui;letter-spacing:.3rem;padding:.3rem .8rem;" +
      "border:1px dashed #cbd2e0;border-radius:10px;width:100%;text-align:center";
    bouw.textContent = gebouwd.map(function (i) { return pool[i]; }).join("") || ".....";
    scherm.appendChild(bouw);

    var vak = document.createElement("div");
    vak.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
    pool.forEach(function (ch, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:54px;height:54px;font:700 1.25rem system-ui;border-radius:10px;opacity:" +
        (gebouwd.indexOf(i) >= 0 ? ".35" : "1");
      b.textContent = ch;
      (function (index) { b.addEventListener("click", function () { kies(index); }); })(i);
      vak.appendChild(b);
    });
    scherm.appendChild(vak);

    var wis = document.createElement("button");
    wis.type = "button";
    wis.className = "knopje klein";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { if (!klaar) { gebouwd = []; teken(); } });
    scherm.appendChild(wis);
  }

  function kies(i) {
    if (klaar || gebouwd.indexOf(i) >= 0) return;
    var lengte = lengtes[sport];
    if (gebouwd.length >= lengte) return;
    gebouwd.push(i);
    var woord = gebouwd.map(function (k) { return pool[k]; }).join("");
    if (woord.length === lengte) {
      if (TRAP[lengte].indexOf(woord) >= 0) {
        score += 20; Speelhal.bezig(score);
        klad.textContent = "Goed: " + woord + "!";
        sport++;
        nieuweSport();
      } else {
        score = Math.max(0, score - 5); Speelhal.bezig(score);
        klad.textContent = woord + " is geen woord van " + lengte + " letters.";
        gebouwd = [];
        teken();
      }
    } else {
      teken();
    }
  }

  function einde() {
    klaar = true;
    klad.textContent = "Klaar: de hele trap af! Score " + score + ".";
    Speelhal.klaar({ score: score, zetten: lengtes.length, gewonnen: true, detail: "trap af" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
