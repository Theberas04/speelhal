// Baccarat: echte kaartwaarden (10, B, V, H = 0), derde-kaartregels en uitbetaling per inzet.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SUIT = ["\u2660", "\u2665", "\u2666", "\u2663"];
  var RNAAM = { 1: "A", 11: "B", 12: "V", 13: "H" };
  function lab(k) { return (RNAAM[k.r] || String(k.r)) + SUIT[k.s]; }
  function rood(k) { return k.s === 1 || k.s === 2; }
  function waarde(k) { return k.r >= 10 || k.r === 1 ? (k.r === 1 ? 1 : 0) : k.r; }
  function totaal(h) { var s = 0; for (var i = 0; i < h.length; i++) s += waarde(h[i]); return s % 10; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function maakSchoen() { var d = []; for (var n = 0; n < 6; n++) for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) d.push({ s: s, r: r }); return schud(d); }

  // echte derde-kaart-tabel: speler trekt bij 0-5, bankier volgens de klassieke regels.
  function speelRonde() {
    if (schoen.length < 20) schoen = maakSchoen();
    var sp = [schoen.pop(), schoen.pop()], ba = [schoen.pop(), schoen.pop()];
    var ts = totaal(sp), tb = totaal(ba);
    if (ts < 8 && tb < 8) {
      var spTrok = false;
      if (ts <= 5) { sp.push(schoen.pop()); spTrok = true; ts = totaal(sp); }
      if (spTrok) {
        var derde = sp[2] ? waarde(sp[2]) : -1;
        var trekBankier = false;
        if (tb <= 2) trekBankier = true;
        else if (tb === 3) trekBankier = (derde !== 8);
        else if (tb === 4) trekBankier = (derde >= 2 && derde <= 7);
        else if (tb === 5) trekBankier = (derde >= 4 && derde <= 7);
        else if (tb === 6) trekBankier = (derde === 6 || derde === 7);
        // tb === 7: bankier staat
        if (trekBankier) ba.push(schoen.pop());
      } else {
        if (tb <= 5) ba.push(schoen.pop());
      }
      tb = totaal(ba);
    }
    return { speler: sp, bankier: ba, ts: ts, tb: tb };
  }

  var schoen, chips, afgelopen, begin;
  var bericht = document.createElement("p"); bericht.className = "klad"; bericht.style.minHeight = "2.4em";
  var labels = document.createElement("div"); labels.style.cssText = "display:flex;gap:60px;justify-content:center;font-weight:700;color:#374151;margin-bottom:4px;";
  var rijS = document.createElement("div"); rijS.style.cssText = "display:flex;gap:8px;justify-content:center;margin-bottom:4px;";
  var rijB = document.createElement("div"); rijB.style.cssText = "display:flex;gap:8px;justify-content:center;margin-bottom:8px;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:12px;justify-content:center;flex-wrap:wrap;";
  var chipsVak = document.createElement("p"); chipsVak.className = "klad";
  vlak.appendChild(bericht); vlak.appendChild(labels); vlak.appendChild(rijS); vlak.appendChild(rijB); vlak.appendChild(knoppen); vlak.appendChild(chipsVak);
  var ls = document.createElement("span"); ls.textContent = "Speler"; var lb = document.createElement("span"); lb.textContent = "Bankier";
  labels.appendChild(ls); labels.appendChild(lb);

  function kaartEl(k) { var d = document.createElement("div"); d.style.cssText = "width:50px;height:70px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:1.05rem;font-weight:700;background:#fff;"; d.textContent = lab(k); d.style.color = rood(k) ? "#c0272d" : "#1f2937"; return d; }
  function nieuw() { schoen = maakSchoen(); chips = 100; afgelopen = false; begin = Date.now(); toon(); }
  function toon() {
    bericht.textContent = "Munten: " + chips + ". Kies een inzet van 10 en wed op speler of bankier.";
    chipsVak.textContent = "Bankier betaalt 0,95 op 1 in plaats van 1 op 1.";
    knoppen.innerHTML = "";
    maakKnop("Op speler (10)", function () { zet("speler"); });
    maakKnop("Op bankier (10)", function () { zet("bankier"); });
    maakKnop("Op gelijk (10)", function () { zet("gelijk"); });
  }
  function maakKnop(txt, cb) { var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.textContent = txt; b.style.cssText = "min-height:50px;min-width:130px;font-weight:700;"; b.addEventListener("click", cb); knoppen.appendChild(b); }
  function zet(wie) {
    if (afgelopen) return;
    var res = speelRonde();
    chips -= 10;
    rijS.innerHTML = ""; res.speler.forEach(function (k) { rijS.appendChild(kaartEl(k)); });
    rijB.innerHTML = ""; res.bankier.forEach(function (k) { rijB.appendChild(kaartEl(k)); });
    var winnaar = res.ts > res.tb ? "speler" : (res.tb > res.ts ? "bankier" : "gelijk");
    var uit = "";
    if (winnaar === wie) {
      if (wie === "bankier") { chips += 10 + 9.5; uit = "Je wint 19,5 terug van de bankier."; }
      else if (wie === "gelijk") { chips += 10 + 80; uit = "Je wint de gelijke inzet (8 op 1)."; }
      else { chips += 20; uit = "Je wint je inzet van de speler terug."; }
    } else { uit = "De " + winnaar + " wint; je inzet is weg."; }
    bericht.textContent = "Speler " + res.ts + " (" + res.speler.map(lab).join(" ") + "), bankier " + res.tb + " (" + res.bankier.map(lab).join(" ") + "). " + uit + " Munten: " + chips;
    Speelhal.bezig(chips);
    chipsVak.textContent = "Munten: " + chips;
    knoppen.innerHTML = "";
    var door = document.createElement("button"); door.type = "button"; door.className = "knopje"; door.textContent = "Volgende ronde"; door.style.cssText = "min-height:50px;min-width:150px;font-weight:700;";
    door.addEventListener("click", function () { if (chips >= 200) return einde(true); if (chips <= 0) return einde(false); if (!afgelopen) toon(); });
    knoppen.appendChild(door);
    if (chips >= 200) return einde(true);
    if (chips <= 0) return einde(false);
  }
  function einde(win) { afgelopen = true; Speelhal.klaar({ score: Math.max(0, chips), tijdMs: Date.now() - begin, zetten: 0, gewonnen: win, detail: win ? "je had " + chips + " munten" : "je was blut" }); }

  window.spelOpnieuw = nieuw;
  window.spelTest = { waarde: waarde, totaal: totaal, speelRonde: speelRonde, chips: function () { return chips; } };
  nieuw();
})();
