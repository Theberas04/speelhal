// Mens erger je niet met drie: jij tegen twee computers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SPELERS = 3, PAWNEN = 4, SPOREN = 40;
  var KLEUR = ["#2563eb", "#c0272d", "#0f9d58", "#d4a017"];
  var pos, beurt, rol, fase, klaar, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(10, 46px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function cel(p, rel) { return (p * 10 + rel) % SPOREN; }
  function opCel(c) {
    var uit = [];
    for (var p = 0; p < SPELERS; p++) for (var i = 0; i < PAWNEN; i++)
      if (pos[p][i] >= 0 && pos[p][i] <= 39 && cel(p, pos[p][i]) === c) uit.push({ p: p, i: i });
    return uit;
  }
  function kanBewegen(p, i) {
    var rel = pos[p][i];
    if (rel === -1) return rol === 6;
    return rel + rol <= 44;
  }
  function heeftZet(p) { for (var i = 0; i < PAWNEN; i++) if (kanBewegen(p, i)) return true; return false; }
  function thuis(p) { for (var i = 0; i < PAWNEN; i++) if (pos[p][i] !== 44) return false; return true; }

  function nieuw() {
    pos = [];
    for (var p = 0; p < SPELERS; p++) pos.push([-1, -1, -1, -1]);
    beurt = 0; rol = 0; fase = "gooi"; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Jij bent blauw tegen twee computers. Gooi een 6 om uit de basis te komen.";
    Speelhal.bezig(0);
    teken();
  }
  function gooi() {
    if (klaar || fase !== "gooi") return;
    rol = 1 + Math.floor(Math.random() * 6);
    if (!heeftZet(0)) { klad.textContent = "Geen zet met een " + rol + "; de beurt gaat verder."; rol = 0; volgende(); return; }
    fase = "kies";
    teken();
  }
  function verplaats(p, i) {
    var rel = pos[p][i];
    if (rel === -1) pos[p][i] = 0;
    else pos[p][i] = rel + rol;
    zetten++;
    if (pos[p][i] >= 0 && pos[p][i] <= 39) {
      var c = cel(p, pos[p][i]);
      opCel(c).forEach(function (x) { if (x.p !== p) pos[x.p][x.i] = -1; });
    }
    var extra = rol === 6;
    rol = 0; fase = "gooi";
    teken();
    if (thuis(p)) return einde(p === 0, (p === 0 ? "Jij" : "Speler " + (p + 1)) + " bracht alles thuis!");
    if (extra && heeftZet(p)) { if (p === 0) return; setTimeout(function () { aiZet(p); }, 400); return; }
    volgende();
  }
  function volgende() {
    beurt = (beurt + 1) % SPELERS;
    rol = 0; fase = "gooi"; teken();
    if (beurt !== 0) setTimeout(function () { aiZet(beurt); }, 420);
  }
  function aiZet(p) {
    if (klaar || beurt !== p) return;
    if (fase === "gooi") rol = 1 + Math.floor(Math.random() * 6);
    if (!heeftZet(p)) { volgende(); return; }
    var beste = -1, score = -1;
    for (var i = 0; i < PAWNEN; i++) if (kanBewegen(p, i)) {
      var s = Math.random();
      if (pos[p][i] === -1) s += 2;
      var rel = pos[p][i] < 0 ? 0 : pos[p][i] + rol;
      if (rel >= 0 && rel <= 39) {
        var c = cel(p, rel);
        opCel(c).forEach(function (x) { if (x.p !== p) s += 6; });
      }
      if (s > score) { score = s; beste = i; }
    }
    if (beste < 0) { volgende(); return; }
    verplaats(p, beste);
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
    teken();
  }
  function klikPion(i) {
    if (klaar || beurt !== 0 || fase !== "kies" || !kanBewegen(0, i)) return;
    verplaats(0, i);
  }
  function klikCel(c) {
    if (klaar || beurt !== 0 || fase !== "kies") return;
    var opties = opCel(c).filter(function (x) { return x.p === 0 && kanBewegen(0, x.i); });
    if (opties.length) klikPion(opties[0].i);
  }
  function teken() {
    rooster.innerHTML = "";
    for (var c = 0; c < SPOREN; c++) {
      var vak = document.createElement("div");
      var inhoud = opCel(c), tekst = "";
      vak.style.cssText = "width:46px;height:46px;border-radius:8px;background:#eef1f8;border:1px solid #d9dded;" +
        "display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:1px;cursor:pointer;font-size:.6rem;";
      inhoud.forEach(function (x) {
        var d = document.createElement("span");
        d.style.cssText = "width:9px;height:9px;border-radius:50%;background:" + KLEUR[x.p] + ";";
        vak.appendChild(d);
      });
      if (!inhoud.length) vak.textContent = c;
      (function (index) { vak.addEventListener("click", function () { klikCel(index); }); })(c);
      rooster.appendChild(vak);
    }
    bediening.innerHTML = "";
    if (beurt === 0) {
      if (fase === "gooi") {
        var g = document.createElement("button");
        g.type = "button"; g.className = "knopje klein"; g.textContent = "Gooi";
        g.disabled = klaar;
        g.addEventListener("click", gooi);
        bediening.appendChild(g);
      }
      for (var i = 0; i < PAWNEN; i++) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein";
        var st = pos[0][i];
        b.textContent = "pion " + (i + 1) + " (" + (st === -1 ? "basis" : st === 44 ? "thuis" : st) + ")";
        b.disabled = fase !== "kies" || !kanBewegen(0, i) || klaar;
        (function (index) { b.addEventListener("click", function () { klikPion(index); }); })(i);
        bediening.appendChild(b);
      }
    } else {
      var kop = document.createElement("span");
      kop.textContent = "Speler " + (beurt + 1) + " is aan zet...";
      bediening.appendChild(kop);
    }
    klad.textContent = rol ? "Je worp: " + rol + ". Kies een pion." : "Klik Gooi als je aan de beurt bent.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
