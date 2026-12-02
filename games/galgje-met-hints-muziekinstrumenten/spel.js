// Galgje met hints: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["piano", "gitaar", "viool", "trompet", "dwarsfluit", "drumstel", "harp", "cello", "saxofoon", "klarinet", "accordeon", "banjo", "orgel", "xylofoon", "triangel", "tuba"], "beschrijving": {"piano": "Toetsen in zwart en wit; hamertjes raken de snaren.", "gitaar": "Zes snaren op een houten klankkast.", "viool": "Klein strijkinstrument dat je onder je kin houdt.", "trompet": "Koperen blaasinstrument met drie ventielen.", "dwarsfluit": "Lange zilveren buis waar je over blaast.", "drumstel": "Trommels en bekkens waar je op slaat.", "harp": "Grote driehoek vol snaren om te tokkelen.", "cello": "Grote viool die je zittend tussen je knieën speelt.", "saxofoon": "Koperen blaasinstrument met één rietje.", "klarinet": "Zwarte houten buis met een rietje.", "accordeon": "Met een balg die je duwt en trekt.", "banjo": "Rond snaarinstrument met een vel.", "orgel": "Pijpen die je met toetsen en pedalen bespeelt.", "xylofoon": "Houten staafjes waar je met stokjes op slaat.", "triangel": "Driehoekig metalen staafje dat je aantikt.", "tuba": "Grootste koperen blaasinstrument met laag geluid."}, "hints": true};

  var woord, geraden, fout, klaar, begin;
  var kop = maak("p", "klein", "");
  var doek = document.createElement("canvas");
  doek.width = 180; doek.height = 180;
  doek.style.background = "#f7f8fc"; doek.style.borderRadius = "12px";
  var ctx = doek.getContext("2d");
  var rij = maak("p", "", "");
  rij.style.fontSize = "1.8rem"; rij.style.letterSpacing = "6px"; rij.style.fontWeight = "700";
  var hint = maak("p", "klein", "");
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(7, 42px)";
  bord.style.gap = "5px";
  vlak.appendChild(kop); vlak.appendChild(doek); vlak.appendChild(rij); vlak.appendChild(hint); vlak.appendChild(bord);
  function nieuw() { klaar = false; fout = 0; geraden = {}; begin = Date.now(); woord = kies(D.woorden); hint.textContent = ""; teken(); Speelhal.bezig(0); }
  function galg() {
    ctx.clearRect(0, 0, 180, 180);
    ctx.strokeStyle = "#374151"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath();
    ctx.moveTo(20, 165); ctx.lineTo(110, 165); ctx.moveTo(60, 165); ctx.lineTo(60, 25); ctx.lineTo(130, 25); ctx.lineTo(130, 45); ctx.stroke();
    if (fout > 1) { ctx.beginPath(); ctx.arc(130, 58, 13, 0, Math.PI * 2); ctx.stroke(); }
    if (fout > 2) { ctx.beginPath(); ctx.moveTo(130, 71); ctx.lineTo(130, 115); ctx.stroke(); }
    if (fout > 3) { ctx.beginPath(); ctx.moveTo(130, 80); ctx.lineTo(108, 100); ctx.stroke(); }
    if (fout > 4) { ctx.beginPath(); ctx.moveTo(130, 80); ctx.lineTo(152, 100); ctx.stroke(); }
    if (fout > 5) { ctx.beginPath(); ctx.moveTo(130, 115); ctx.lineTo(112, 145); ctx.stroke(); }
    if (fout > 6) { ctx.beginPath(); ctx.moveTo(130, 115); ctx.lineTo(148, 145); ctx.stroke(); }
  }
  function teken() {
    galg();
    kop.textContent = "Galgje \u00b7 fouten: " + fout + " van 7";
    rij.textContent = woord.split("").map(function (l) { return geraden[l] ? l : "_"; }).join(" ");
    bord.innerHTML = "";
    "abcdefghijklmnopqrstuvwxyz".split("").forEach(function (l) {
      var b = maak("button", "knopje", l); b.type = "button";
      if (geraden[l] !== undefined) { b.disabled = true; b.style.background = geraden[l] ? "#bbf7d0" : "#fecaca"; }
      b.addEventListener("click", function () { raad(l); });
      bord.appendChild(b);
    });
  }
  function gewonnenWoord() { return woord.split("").every(function (x) { return geraden[x]; }); }
  function raad(l) {
    if (klaar || geraden[l] !== undefined) return;
    geraden[l] = woord.indexOf(l) >= 0;
    if (geraden[l]) { if (gewonnenWoord()) { teken(); return einde(true); } }
    else {
      fout++;
      if (D.hints) {
        if (fout === 1) hint.textContent = "Hint: " + D.beschrijving[woord];
        else if (fout % 2 === 0) {
          var rest = woord.split("").filter(function (x) { return !geraden[x]; });
          if (rest.length) { geraden[kies(rest)] = true; hint.textContent = "Extra hint: een letter onthuld!"; if (gewonnenWoord()) { teken(); return einde(true); } }
        }
      }
      if (fout >= 7) { teken(); return einde(false); }
    }
    teken();
  }
  function einde(won) { klaar = true; Speelhal.klaar({ score: won ? Math.max(1, 7 - fout) * 10 : 0, tijdMs: Date.now() - begin, gewonnen: won, detail: won ? "geraden: " + woord : "het woord was " + woord }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
