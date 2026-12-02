// Memory: zoek de kaartjes die bij elkaar horen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["acteur", "rol"], ["serie", "aflevering"], ["camera", "opname"], ["script", "scène"], ["studio", "decor"], ["zender", "kanaal"], ["film", "bioscoop"], ["held", "schurk"], ["scène", "toneel"], ["popcorn", "zaal"], ["regisseur", "scenario"], ["affiche", "poster"]];
  var VOORBEELD = false;
  var AANTAL = PAREN.length;
  var kolommen = AANTAL * 2 <= 16 ? 4 : 6;
  var maat = kolommen === 6 ? 54 : 74;
  var beginTijd = Date.now();

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + kolommen + ", " + maat + "px)";
  rooster.style.gap = "8px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var kaarten, open, vast, zetten, gevonden, wacht, afgelopen, klaarTonen;

  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }
  function bouw() {
    var lijst = [];
    PAREN.forEach(function (paar, pid) {
      lijst.push({ pid: pid, tekst: paar[0] });
      lijst.push({ pid: pid, tekst: paar[1] });
    });
    kaarten = schud(lijst);
  }
  function nieuw() {
    bouw();
    open = []; vast = [];
    for (var i = 0; i < kaarten.length; i++) { open.push(VOORBEELD); vast.push(false); }
    zetten = 0; gevonden = 0; wacht = false; afgelopen = false; beginTijd = Date.now(); klaarTonen = VOORBEELD;
    Speelhal.bezig(0);
    teken();
    if (VOORBEELD) {
      regel.textContent = "Onthoud de kaartjes...";
      setTimeout(function () {
        if (klaarTonen) { for (var i = 0; i < open.length; i++) open[i] = false; }
        klaarTonen = false; teken();
      }, 1600);
    } else {
      regel.textContent = AANTAL + " paren bij elkaar zoeken.";
    }
  }
  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (kaart, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:" + maat + "px;height:" + maat + "px;border-radius:12px;padding:2px;font-size:" + (maat > 60 ? "0.95rem" : "0.68rem") + ";font-weight:700;line-height:1.05;word-break:break-word;";
      if (vast[i]) knop.style.background = "#cdebd6";
      else if (open[i]) knop.style.background = "#ffffff";
      else knop.style.background = "#e8efff";
      knop.textContent = (vast[i] || open[i]) ? kaart.tekst : "?";
      knop.addEventListener("click", function () { draai(i); });
      rooster.appendChild(knop);
    });
  }
  function draai(i) {
    if (afgelopen || wacht || klaarTonen || open[i] || vast[i]) return;
    open[i] = true;
    teken();
    var om = [];
    for (var k = 0; k < kaarten.length; k++) if (open[k] && !vast[k]) om.push(k);
    if (om.length < 2) return;
    zetten += 1;
    Speelhal.bezig(zetten);
    var a = om[0], b = om[1];
    if (kaarten[a].pid === kaarten[b].pid) {
      vast[a] = true; vast[b] = true; open[a] = false; open[b] = false;
      gevonden += 1;
      teken();
      if (gevonden === AANTAL) { afgelopen = true; einde(true); }
      return;
    }
    wacht = true;
    setTimeout(function () { open[a] = false; open[b] = false; wacht = false; teken(); }, 750);
  }
  function einde(win) {
    Speelhal.klaar({ score: zetten, tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: win,
      detail: zetten + " zetten en " + AANTAL + " paren" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
