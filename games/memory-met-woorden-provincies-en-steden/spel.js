(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["UTRECHT", "GRONINGEN", "FRIESLAND", "ZEELAND", "DRENTHE", "LIMBURG", "HAARLEM", "ROTTERDAM"];
  var PAAREN = 4;
  var VOORTOON = false;     // kaartjes eerst even laten zien
  var KLOK = false;             // lopende klok tonen

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(4,70px);justify-content:center";
  vlak.appendChild(bord);

  var kaarten, eerste, gesloten, zetten, klaar, start, timer;

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function beeld() {
    bord.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:70px;height:70px;display:grid;place-items:center;font-weight:700;" +
        "font-size:.72rem;word-break:break-word;padding:.2rem;" +
        (k.weg ? "visibility:hidden;" : "background:" + (k.open ? "#e8efff" : "#eef1f9"));
      b.textContent = k.open || k.weg ? k.woord : "";
      b.addEventListener("click", function () { draai(i); });
      bord.appendChild(b);
    });
  }

  function draai(i) {
    if (klaar || gesloten || kaarten[i].weg || kaarten[i].open) return;
    kaarten[i].open = true;
    if (eerste < 0) { eerste = i; beeld(); return; }
    zetten++;
    var a = eerste, b = i; eerste = -1;
    beeld();
    if (kaarten[a].woord === kaarten[b].woord) {
      setTimeout(function () {
        kaarten[a].weg = true; kaarten[b].weg = true;
        Speelhal.bezig(kaarten.filter(function (k) { return k.weg; }).length / 2);
        beeld();
        if (kaarten.every(function (k) { return k.weg; })) stop();
      }, 450);
    } else {
      gesloten = true;
      setTimeout(function () {
        kaarten[a].open = false; kaarten[b].open = false;
        gesloten = false; beeld();
      }, 750);
    }
  }

  function stop() {
    klaar = true;
    if (timer) clearInterval(timer);
    Speelhal.klaar({ score: zetten, tijdMs: Date.now() - start, zetten: zetten, gewonnen: true,
      detail: PAAREN + " paren gevonden in " + zetten + " zetten" });
  }

  function nieuw() {
    var woorden = schud(WOORDEN.slice()).slice(0, PAAREN);
    kaarten = [];
    woorden.forEach(function (w) { kaarten.push({ woord: w, open: false, weg: false }); kaarten.push({ woord: w, open: false, weg: false }); });
    schud(kaarten);
    eerste = -1; gesloten = false; zetten = 0; klaar = false; start = Date.now();
    if (timer) clearInterval(timer);
    kop.textContent = VOORTOON ? "Onthoud de kaartjes!" : (KLOK ? "Zoek de paren. De klok loopt." : "Zoek de paren.");
    if (KLOK) timer = setInterval(function () {
      if (!klaar) kop.textContent = "Zetten: " + zetten + " -- tijd: " + Math.round((Date.now() - start) / 1000) + " s";
    }, 500);
    Speelhal.bezig(0);
    if (VOORTOON) {
      kaarten.forEach(function (k) { k.open = true; });
      beeld();
      gesloten = true;
      setTimeout(function () { if (klaar) return; kaarten.forEach(function (k) { k.open = false; }); gesloten = false; beeld(); }, 1800);
    } else {
      beeld();
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
