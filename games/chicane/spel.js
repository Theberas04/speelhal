// Schip, kapitein en bemanning: vijf dobbelstenen en drie worpen. Je gooit
// eerst een 6 (het schip), dan een 5 (de kapitein) en dan een 4 (de bemanning),
// in die volgorde. De twee overgebleven stenen zijn de lading en vormen je
// score; met een resterende worp mag je de lading verbeteren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOELEN = [6, 5, 4], RONDEN = 5, MAX_WORPEN = 3;

  function bepaal(steen) {
    var gehouden = [], i;
    for (i = 0; i < steen.length; i++) gehouden.push(false);
    var fase = 0, gevonden;
    while (fase < 3) {
      gevonden = -1;
      for (i = 0; i < steen.length; i++) if (!gehouden[i] && steen[i] === DOELEN[fase]) { gevonden = i; break; }
      if (gevonden < 0) break;
      gehouden[gevonden] = true; fase++;
    }
    return { gehouden: gehouden, fase: fase };
  }
  function lading(steen, gehouden, fase) {
    if (fase < 3) return 0;
    var s = 0, i;
    for (i = 0; i < steen.length; i++) if (!gehouden[i]) s += steen[i];
    return s;
  }

  var dobbel, gehouden, fase, worpen, ronde, totaal, klaar, begin;
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;flex-wrap:wrap;";
  vlak.appendChild(rij);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() { ronde = 1; totaal = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); startRonde(); }
  function startRonde() {
    dobbel = [1, 1, 1, 1, 1]; gehouden = [false, false, false, false, false]; fase = 0; worpen = 0;
    gooi();
  }
  function verwerk() {
    var gevonden, i;
    while (fase < 3) {
      gevonden = -1;
      for (i = 0; i < dobbel.length; i++) if (!gehouden[i] && dobbel[i] === DOELEN[fase]) { gevonden = i; break; }
      if (gevonden < 0) break;
      gehouden[gevonden] = true; fase++;
    }
  }
  function gooi() {
    if (klaar || worpen >= MAX_WORPEN) return;
    var i;
    for (i = 0; i < dobbel.length; i++) if (!gehouden[i]) dobbel[i] = 1 + Math.floor(Math.random() * 6);
    worpen++;
    verwerk();
    teken();
  }
  function scoor() {
    if (klaar || worpen === 0) return;
    totaal += lading(dobbel, gehouden, fase);
    Speelhal.bezig(totaal);
    ronde++;
    if (ronde > RONDEN) {
      klaar = true; teken();
      Speelhal.klaar({ score: totaal, gewonnen: true, tijdMs: Date.now() - begin, detail: RONDEN + " rondes: " + totaal + " punten lading." });
      return;
    }
    startRonde();
  }
  function teken() {
    rij.innerHTML = "";
    dobbel.forEach(function (v, i) {
      var b = document.createElement("span");
      b.style.cssText = "display:inline-grid;place-items:center;width:58px;height:58px;border-radius:10px;font-size:1.7rem;font-weight:700;background:" +
        (gehouden[i] ? "#d7f5e0" : "#fff") + ";border:2px solid #1b1f2a;";
      b.textContent = v;
      rij.appendChild(b);
    });
    bediening.innerHTML = "";
    var g = document.createElement("button");
    g.type = "button"; g.className = "knopje klein";
    g.textContent = "Gooi opnieuw (" + Math.max(0, MAX_WORPEN - worpen) + ")";
    g.disabled = worpen >= MAX_WORPEN || klaar;
    g.addEventListener("click", gooi);
    bediening.appendChild(g);
    var s = document.createElement("button");
    s.type = "button"; s.className = "knopje klein";
    s.textContent = "Scoor lading " + lading(dobbel, gehouden, fase);
    s.disabled = worpen === 0 || klaar;
    s.addEventListener("click", scoor);
    bediening.appendChild(s);
    var namen = ["schip (6)", "kapitein (5)", "bemanning (4)"];
    var stand = "schip " + (fase > 0 ? "\u2713" : "\u2013") + ", kapitein " + (fase > 1 ? "\u2713" : "\u2013") +
      ", bemanning " + (fase > 2 ? "\u2713" : "\u2013");
    klad.textContent = "Ronde " + Math.min(ronde, RONDEN) + " van " + RONDEN + ". Nog nodig: " +
      (fase < 3 ? namen[fase] : "lading verbeteren") + ". Stand: " + stand + ". Totaal " + totaal + ".";
  }

  window.spelOpnieuw = nieuw;
  window.spelReken = { bepaal: bepaal, lading: lading, DOELEN: DOELEN, MAX_WORPEN: MAX_WORPEN };
  nieuw();
})();
