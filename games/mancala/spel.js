// Mancala (Kalah): de echte regels. Je zaait je zaadjes tegen de klok in en
// slaat het eigen vakje over. Laat je laatste zaadje in je schatkist vallen,
// dan mag je nog een keer; in een leeg eigen putje, dan buit je dat zaadje en
// alles uit het tegenoverliggende putje. Wie het meeste buit, wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var vak, klaar, beurt, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(14, 46px)"; rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function pit(kleur) { return kleur === 1 ? [0, 5] : [7, 12]; }  // puttenbereik
  function schat(kleur) { return kleur === 1 ? 6 : 13; }

  function zaai(b, start, kleur) {
    var hand = b[start], i = start, skip = schat(kleur === 1 ? 2 : 1);
    b[start] = 0;
    while (hand > 0) { i = (i + 1) % 14; if (i === skip) continue; b[i]++; hand--; }
    return i;
  }
  // Proef een zet en geef het resultaat + of je nog een keer mag.
  function proef(b, start, kleur) {
    var k = b.slice();
    var last = zaai(k, start, kleur), extra = false, buit = 0;
    if (last === schat(kleur)) extra = true;
    else if (eigenPut(kleur, last) && k[last] === 1) {
      var tegen = 12 - last;
      if (k[tegen] > 0) { buit = k[last] + k[tegen]; k[schat(kleur)] += buit; k[last] = 0; k[tegen] = 0; }
    }
    return { bord: k, extra: extra, buit: buit };
  }
  function eigenPut(kleur, i) { return kleur === 1 ? (i >= 0 && i < 6) : (i >= 7 && i < 13); }
  function zaad(kleur, b) { var p = pit(kleur); var n = 0; for (var i = p[0]; i <= p[1]; i++) n += b[i]; return n; }

  function nieuw() {
    vak = new Array(14).fill(4); vak[6] = 0; vak[13] = 0;
    klaar = false; beurt = 1; begin = Date.now(); zetten = 0;
    klad.textContent = "Klik een van jouw putten (links) om te zaaien. Leeg de tegenstander voor een extra beurt.";
    Speelhal.bezig(0); teken();
  }
  function afsluiten(tekst) {
    klaar = true;
    Speelhal.klaar({ score: vak[6], zetten: zetten, gewonnen: vak[6] > vak[13], tijdMs: Date.now() - begin,
      detail: (tekst || "") + " Jij " + vak[6] + ", computer " + vak[13] + "." });
  }
  function speel(start, kleur) {
    var r = proef(vak, start, kleur);
    vak = r.bord; zetten++;
    return r;
  }
  function checkEinde() {
    if (zaad(1, vak) === 0) { var h = 0; for (var j = 7; j < 13; j++) { vak[13] += vak[j]; vak[j] = 0; } afsluiten("Jouw putten zijn leeg."); return true; }
    if (zaad(2, vak) === 0) { for (var k = 0; k < 6; k++) { vak[6] += vak[k]; vak[k] = 0; } afsluiten("De putten van de computer zijn leeg."); return true; }
    return false;
  }
  function zet(start, kleur) {
    var r = speel(start, kleur);
    teken();
    if (checkEinde()) return;
    if (r.extra) { beurt = kleur; if (beurt === 2) setTimeout(comp, 340); else teken(); return; }
    beurt = kleur === 1 ? 2 : 1;
    teken();
    if (beurt === 2) setTimeout(comp, 340);
  }
  function klik(i) {
    if (klaar || beurt !== 1 || i > 5 || !vak[i]) return;
    zet(i, 1);
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var beste = 7, waarde = -1;
    for (var p = 7; p < 13; p++) {
      if (!vak[p]) continue;
      var r = proef(vak, p, 2);
      var s = r.buit + (r.extra ? 6 : 0) + Math.random();
      if (s > waarde) { waarde = s; beste = p; }
    }
    zet(beste, 2);
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 14; i++) {
      var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
      var store = i === 6 || i === 13;
      var achter = store ? (i === 6 ? "#2563eb" : "#1b1f2a") : i < 6 ? "#dbe6ff" : "#f4d9d9";
      knop.style.cssText = "width:46px;height:70px;border-radius:10px;background:" + achter + ";color:" + (store ? "#fff" : "#1b1f2a") + ";font-weight:700;font-size:1rem;";
      knop.textContent = vak[i]; knop.title = store ? "schatkist" : "put " + i;
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
    klad.textContent = "Jouw schatkist: " + vak[6] + ". Computer: " + vak[13] + ".";
  }

  window.__regels = { proef: proef, zaai: zaai, eigenPut: eigenPut, zaad: zaad, schat: schat,
    start: function () { var b = new Array(14).fill(4); b[6] = 0; b[13] = 0; return b; } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
