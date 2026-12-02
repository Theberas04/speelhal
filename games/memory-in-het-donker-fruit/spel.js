// Memory: de kaartjes zijn eerst even te zien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel", "banaan", "peer", "druif", "kers", "citroen", "sinaasappel", "aardbei", "perzik", "meloen"];
  var PAREN = 6;
  var KOLOMMEN = 4;
  var PEEK = 1800;
  var kaarten, status, gevonden, eerste, wacht, zetten, klaar, beginTijd, peekAan, peekTimer;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.justifyContent = "center";
  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(rooster);
  vlak.appendChild(regel);

  function schud(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }

  function nieuw() {
    var gekozen = schud(WOORDEN.slice()).slice(0, PAREN);
    kaarten = [];
    gekozen.forEach(function (w) { kaarten.push(w, w); });
    schud(kaarten);
    status = kaarten.map(function () { return "dicht"; });
    gevonden = 0; eerste = -1; wacht = false; zetten = 0; klaar = false;
    beginTijd = Date.now(); peekAan = false;
    if (peekTimer) clearTimeout(peekTimer);
    if (PEEK > 0) {
      peekAan = true;
      regel.textContent = "Kijk goed: de kaartjes verdwijnen zo.";
      teken();
      peekTimer = setTimeout(function () {
        peekAan = false;
        regel.textContent = "Zoek nu de paren.";
        teken();
      }, PEEK);
    } else {
      regel.textContent = "Zoek de paren bij elkaar.";
      teken();
    }
    Speelhal.bezig(0);
  }

  function teken() {
    rooster.innerHTML = "";
    var M = Math.max(46, Math.min(82, Math.floor((Math.min(window.innerWidth || 360, 560) - 30) / KOLOMMEN)));
    rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", " + M + "px)";
    rooster.style.gap = "8px";
    kaarten.forEach(function (w, i) {
      var open = peekAan || status[i] !== "dicht";
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:" + M + "px;height:" + M + "px;border-radius:12px;padding:2px;font-weight:700;" +
        "font-size:" + (M > 70 ? "0.85rem" : "0.72rem") + ";line-height:1.05;overflow-wrap:anywhere;" +
        "background:" + (status[i] === "gevonden" ? "#cdebd6" : open ? "#ffffff" : "#e8efff") + ";" +
        "color:" + (open ? "#1b1f2a" : "transparent") + ";";
      b.textContent = open ? w : "?";
      b.addEventListener("click", (function (idx) { return function () { klik(idx); }; })(i));
      rooster.appendChild(b);
    });
  }

  function klik(i) {
    if (klaar || peekAan || wacht || status[i] !== "dicht") return;
    status[i] = "open";
    teken();
    if (eerste < 0) { eerste = i; return; }
    zetten += 1;
    Speelhal.bezig(zetten);
    if (kaarten[eerste] === kaarten[i]) {
      status[i] = "gevonden"; status[eerste] = "gevonden";
      eerste = -1; gevonden += 2;
      teken();
      if (gevonden === kaarten.length) einde();
    } else {
      wacht = true;
      var a = eerste, b = i; eerste = -1;
      setTimeout(function () { status[a] = "dicht"; status[b] = "dicht"; wacht = false; teken(); }, 700);
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    regel.textContent = "Alle paren gevonden in " + zetten + " beurten!";
    Speelhal.klaar({
      score: Math.max(0, 1000 - zetten * 10),
      tijdMs: ms,
      zetten: zetten,
      gewonnen: true,
      detail: "alle paren in " + zetten + " beurten"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
