// Memory groot: muziek -- meer kaartjes, match de muziekwoorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["piano", "gitaar", "trommel", "fluit", "viool", "trompet", "drumstel", "orgel"];
  var PEEK = 0;          // ms dat alle kaartjes eerst open liggen (0 = niet)
  var KOLOMMEN = 4;
  var kaarten, status, gevonden, eerste, wacht, zetten, klaar, beginTijd, peekAan, peekTimer;

  var kop = document.createElement("p");
  kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", minmax(64px, 82px))";
  rooster.style.gap = "8px";
  vlak.appendChild(kop);
  vlak.appendChild(rooster);

  function schud(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }

  function nieuw() {
    kaarten = [];
    WOORDEN.forEach(function (w) { kaarten.push(w, w); });
    schud(kaarten);
    status = kaarten.map(function () { return "dicht"; });
    gevonden = 0; eerste = -1; wacht = false; zetten = 0; klaar = false;
    beginTijd = Date.now(); peekAan = false;
    if (peekTimer) clearTimeout(peekTimer);
    if (PEEK > 0) {
      peekAan = true;
      kop.textContent = "Onthoud de kaartjes, ze gaan zo dicht.";
      peekTimer = setTimeout(function () { peekAan = false; teken(); kop.textContent = "Beurt 0"; }, PEEK);
    } else {
      kop.textContent = "Zoek de paren bij elkaar.";
    }
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (w, i) {
      var open = peekAan || status[i] !== "dicht";
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "min-width:64px;min-height:64px;font-weight:700;font-size:.9rem;padding:3px;" +
        "line-height:1.1;word-break:break-word;" +
        "background:" + (status[i] === "gevonden" ? "#dcfce7" : open ? "#fff" : "#eef1f9") + ";" +
        "color:" + (open ? "#1b1f2a" : "transparent");
      b.textContent = open ? w : "?";
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
  }

  function klik(i) {
    if (klaar || peekAan || wacht || status[i] !== "dicht") return;
    status[i] = "open";
    teken();
    if (eerste < 0) { eerste = i; return; }
    zetten++;
    kop.textContent = "Beurt " + zetten;
    if (kaarten[eerste] === kaarten[i]) {
      status[i] = "gevonden"; status[eerste] = "gevonden";
      eerste = -1; gevonden += 2;
      teken();
      if (gevonden === kaarten.length) einde();
    } else {
      wacht = true;
      var a = eerste, b = i; eerste = -1;
      setTimeout(function () { status[a] = "dicht"; status[b] = "dicht"; wacht = false; teken(); }, 800);
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    Speelhal.klaar({
      score: Math.max(0, 1000 - zetten * 10),
      tijdMs: ms,
      zetten: zetten,
      gewonnen: true,
      detail: "alle paren gevonden in " + zetten + " beurten"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
