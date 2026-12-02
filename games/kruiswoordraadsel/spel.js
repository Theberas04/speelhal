// Kruiswoordraadsel: vul de woorden in het rooster met de omschrijvingen erbij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var OPL = [
    "....P.",
    "...BO.",
    ".MVOET",
    "TASDS.",
    "WATER.",
    ".N.M.."
  ];
  var WOORDEN = [
    { w: "WATER", hint: "vloeistof die je drinkt", richting: "horizontaal", r: 4, c: 0 },
    { w: "TAS", hint: "ding om spullen in te dragen", richting: "horizontaal", r: 3, c: 0 },
    { w: "VOET", hint: "daar sta je op", richting: "horizontaal", r: 2, c: 2 },
    { w: "MAAN", hint: "schijnt 's nachts aan de hemel", richting: "verticaal", r: 2, c: 1 },
    { w: "BODEM", hint: "onderkant van een sloot of de zee", richting: "verticaal", r: 1, c: 3 },
    { w: "POES", hint: "soort huisdier, een kat", richting: "verticaal", r: 0, c: 4 }
  ];
  var invoer, klaar, zetten, meld;

  function nieuw() {
    vlak.innerHTML = "";
    klaar = false; zetten = 0;
    invoer = [];
    var wrap = document.createElement("div");
    wrap.style.display = "flex";
    wrap.style.gap = "26px";
    wrap.style.flexWrap = "wrap";
    wrap.style.justifyContent = "center";
    var rooster = document.createElement("div");
    rooster.className = "grid";
    var KOL = OPL[0].length;
    rooster.style.gridTemplateColumns = "repeat(" + KOL + ", 44px)";
    rooster.style.gap = "4px";
    OPL.forEach(function (rij, r) {
      for (var c = 0; c < KOL; c++) {
        var ch = rij[c];
        var cel;
        if (ch === ".") { cel = document.createElement("div"); }
        else {
          cel = document.createElement("input");
          cel.maxLength = 1;
          cel.dataset.let = ch;
          cel.style.cssText = "width:44px;height:44px;text-align:center;font:inherit;font-weight:700;" +
            "text-transform:uppercase;border:1px solid #cbd5e1;border-radius:6px;";
          cel.addEventListener("input", function () { cel.value = cel.value.toUpperCase().replace(/[^A-Z]/g, ""); });
          cel.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
          invoer.push(cel);
        }
        rooster.appendChild(cel);
      }
    });
    wrap.appendChild(rooster);

    var lijst = document.createElement("div");
    lijst.style.maxWidth = "320px";
    ["horizontaal", "verticaal"].forEach(function (rich) {
      var kop = document.createElement("p");
      kop.style.fontWeight = "600";
      kop.textContent = rich === "horizontaal" ? "Horizontaal" : "Verticaal";
      lijst.appendChild(kop);
      WOORDEN.forEach(function (w) {
        if (w.richting !== rich) return;
        var p = document.createElement("p");
        p.style.margin = "2px 0";
        p.style.fontSize = ".9rem";
        p.textContent = w.w.length + " letters: " + w.hint;
        lijst.appendChild(p);
      });
    });
    wrap.appendChild(lijst);
    vlak.appendChild(wrap);

    var rij2 = document.createElement("div");
    rij2.style.marginTop = "14px";
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Controleer";
    knop.addEventListener("click", controleer);
    rij2.appendChild(knop);
    meld = document.createElement("p");
    meld.className = "klad";
    rij2.appendChild(meld);
    vlak.appendChild(rij2);

    Speelhal.bezig(0);
  }

  function controleer() {
    if (klaar) return;
    zetten++;
    var goed = 0;
    invoer.forEach(function (el) {
      if (el.value === el.dataset.let) { goed++; el.style.borderColor = "#0f9d58"; }
      else el.style.borderColor = "#dc2626";
    });
    Speelhal.bezig(goed * 10);
    meld.textContent = goed + " van " + invoer.length + " letters goed.";
    if (goed === invoer.length) {
      klaar = true;
      Speelhal.klaar({ score: goed * 10, zetten: zetten, gewonnen: true, detail: "kruiswoordraadsel opgelost" });
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
