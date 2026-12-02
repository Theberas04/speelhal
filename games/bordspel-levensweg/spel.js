// Bordspel: levensweg -- een eigen, langer bord met eigen worpregels (draaischijf
// 1 tot 10). Kies studie of werk, verdien salaris, en eindig met het hoogste saldo.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PATH = [
    { t: "start" }, { t: "salaris" }, { t: "keuze" }, { t: "meevaller", b: 500 }, { t: "salaris" },
    { t: "trouwen" }, { t: "pech", b: 300 }, { t: "salaris" }, { t: "kind" }, { t: "salaris" },
    { t: "huis", b: 1000 }, { t: "salaris" }, { t: "loterij" }, { t: "salaris" }, { t: "kind" },
    { t: "pech", b: 400 }, { t: "salaris" }, { t: "meevaller", b: 800 }, { t: "salaris" }, { t: "huis", b: 1500 },
    { t: "salaris" }, { t: "kind" }, { t: "salaris" }, { t: "pech", b: 500 }, { t: "salaris" },
    { t: "meevaller", b: 600 }, { t: "salaris" }, { t: "kind" }, { t: "salaris" }, { t: "huis", b: 2000 },
    { t: "salaris" }, { t: "loterij" }, { t: "salaris" }, { t: "pensioen", b: 3000 }
  ];
  var EIND = PATH.length - 1;
  var SALARIS_WERK = 3000, SALARIS_STUDIE = 5000;

  var pos, salaris, kinderen, kas, huis, keuzeGedaan, beurt, klaar, gewonnen, wacht, log, begin, draaien;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:700px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var NAAM = ["Jij", "Computer"];

  function nieuw() {
    pos = [0, 0]; salaris = [0, 0]; kinderen = [0, 0]; kas = [0, 0]; huis = [0, 0];
    keuzeGedaan = [false, false]; beurt = 0; klaar = false; gewonnen = false; wacht = false; log = []; begin = Date.now(); draaien = 0;
    klad.textContent = "Draai aan de schijf (1 tot 10), kies studie of werk, en eindig met het hoogste levenssaldo.";
    Speelhal.bezig(0); teken();
  }
  function levenspunten(p) { return kas[p] + huis[p] + 1000 * kinderen[p]; }
  function draai() { return 1 + Math.floor(Math.random() * 10); }

  function zet(p, stappen) {
    var n = pos[p] + stappen;
    if (n > EIND) n = EIND;
    pos[p] = n;
    return verzorg(p);
  }
  function verzorg(p) {
    var cel = PATH[pos[p]];
    if (cel.t === "salaris") {
      var s = salaris[p] + 200 * kinderen[p];
      kas[p] += s;
      if (salaris[p] > 0) log.unshift(NAAM[p] + " ontvangt salaris " + s + ".");
    } else if (cel.t === "keuze") {
      if (!keuzeGedaan[p]) {
        if (p === 1) { salaris[p] = SALARIS_STUDIE; keuzeGedaan[p] = true; log.unshift("Computer kiest studie (salaris " + SALARIS_STUDIE + ")."); }
        else { wacht = true; teken(); return "keuze"; }
      }
    } else if (cel.t === "trouwen") { log.unshift(NAAM[p] + " trouwt (+1000 levenspunten)."); kas[p] += 1000; }
    else if (cel.t === "kind") { kinderen[p]++; log.unshift(NAAM[p] + " krijgt een kind (nu " + kinderen[p] + ")."); }
    else if (cel.t === "huis") { kas[p] -= cel.b; huis[p] += cel.b; log.unshift(NAAM[p] + " koopt een huis van " + cel.b + "."); }
    else if (cel.t === "pech") { kas[p] -= cel.b; log.unshift(NAAM[p] + " pech: betaal " + cel.b + "."); }
    else if (cel.t === "meevaller") { kas[p] += cel.b; log.unshift(NAAM[p] + " meevaller: ontvang " + cel.b + "."); }
    else if (cel.t === "loterij") { var win = Math.floor(Math.random() * 2000); kas[p] += win; log.unshift(NAAM[p] + " wint " + win + " in de loterij."); }
    else if (cel.t === "pensioen") { kas[p] += cel.b; log.unshift(NAAM[p] + " gaat met pensioen (+" + cel.b + ")."); }
    if (pos[p] === EIND) { wacht = false; return "einde"; }
    return "stop";
  }

  function kiesBeroep(studie) {
    if (!wacht || beurt !== 0) return;
    salaris[0] = studie ? SALARIS_STUDIE : SALARIS_WERK;
    keuzeGedaan[0] = true;
    log.unshift("Je kiest " + (studie ? "studie" : "werk") + " (salaris " + salaris[0] + ").");
    wacht = false;
    if (pos[0] === EIND) return afronden();
    teken(); volgende();
  }
  function beurtSpeler() {
    if (klaar || beurt !== 0 || wacht) return;
    var s = draai(); draaien++;
    log.unshift("Jij draait " + s + ".");
    var u = zet(0, s);
    Speelhal.bezig(levenspunten(0));
    if (u === "einde") return afronden();
    if (u === "keuze") return;
    teken(); volgende();
  }
  function volgende() {
    if (klaar) return;
    beurt = 1; teken(); setTimeout(computerBeurt, 500);
  }
  function computerBeurt() {
    if (klaar || beurt !== 1) return;
    var s = draai(); draaien++;
    log.unshift("Computer draait " + s + ".");
    var u = zet(1, s);
    if (u === "einde") return afronden();
    beurt = 0; teken();
  }
  function afronden() {
    klaar = true;
    var j = levenspunten(0), c = levenspunten(1);
    gewonnen = j >= c;
    klad.textContent = gewonnen ? "Je eindigt met het hoogste levenssaldo (" + j + " vs " + c + ")." : "De computer wint met " + c + " tegen " + j + ".";
    teken();
    Speelhal.klaar({ score: j, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: draaien, detail: "saldo " + j });
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div"); bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(7, 1fr)"; bord.style.gap = "3px"; bord.style.maxWidth = "680px";
    for (var i = 0; i < PATH.length; i++) {
      var cel = PATH[i], vak = document.createElement("div");
      var bg = "#fff";
      if (cel.t === "salaris") bg = "#e7f6e9";
      else if (cel.t === "keuze") bg = "#e3ecff";
      else if (cel.t === "pensioen") bg = "#ffe7a3";
      else if (cel.t === "pech") bg = "#f6d9dd";
      vak.style.cssText = "min-height:56px;border-radius:6px;border:1px solid #e6e8f0;background:" + bg + ";font:600 .62rem system-ui;" +
        "display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2px;";
      var lbl = document.createElement("span"); lbl.textContent = cel.t + (cel.b ? " " + cel.b : ""); vak.appendChild(lbl);
      var tok = document.createElement("span"); tok.style.fontSize = ".9rem";
      var t = ""; if (pos[0] === i) t += "♥"; if (pos[1] === i) t += "♠"; tok.textContent = t; vak.appendChild(tok);
      bord.appendChild(vak);
    }
    scherm.appendChild(bord);

    var balk = document.createElement("div"); balk.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    if (!klaar && beurt === 0 && !wacht) {
      var db = document.createElement("button"); db.type = "button"; db.className = "knopje klein";
      db.textContent = "Draai de schijf"; db.addEventListener("click", beurtSpeler); balk.appendChild(db);
    }
    if (!klaar && wacht) {
      var sb = document.createElement("button"); sb.type = "button"; sb.className = "knopje klein";
      sb.textContent = "Studeren (salaris " + SALARIS_STUDIE + ")"; sb.addEventListener("click", function () { kiesBeroep(true); }); balk.appendChild(sb);
      var wb = document.createElement("button"); wb.type = "button"; wb.className = "knopje klein";
      wb.textContent = "Werken (salaris " + SALARIS_WERK + ")"; wb.addEventListener("click", function () { kiesBeroep(false); }); balk.appendChild(wb);
    }
    scherm.appendChild(balk);

    var stand = document.createElement("div"); stand.style.cssText = "display:flex;gap:12px;font:700 .85rem system-ui;flex-wrap:wrap;justify-content:center";
    [0, 1].forEach(function (p) {
      var s = document.createElement("span");
      s.textContent = NAAM[p] + ": " + levenspunten(p) + " (kas " + kas[p] + ", huis " + huis[p] + ", " + kinderen[p] + " kind)";
      s.style.color = p === 0 ? "#2563eb" : "#c0272d"; stand.appendChild(s);
    });
    scherm.appendChild(stand);
    if (log.length) {
      var uit = document.createElement("div"); uit.style.cssText = "font:600 .8rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.slice(0, 6).join("\n"); scherm.appendChild(uit);
    }
  }

  window.spelRegels = {
    EIND: EIND, PATH: PATH, SALARIS_WERK: SALARIS_WERK, SALARIS_STUDIE: SALARIS_STUDIE, draai: draai,
    levenspunten: levenspunten, salaris: function (p) { return salaris[p]; }, zetSalaris: function (p, v) { salaris[p] = v; },
    kas: function (p) { return kas[p]; }, zetKas: function (p, v) { kas[p] = v; },
    zetKinderen: function (p, v) { kinderen[p] = v; }, pos: function () { return pos; }, zetPos: function (p, v) { pos[p] = v; }
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
