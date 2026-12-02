// Mastercode: kraak de kleurcode met feedback.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#e11d48", "#2563eb", "#16a34a", "#f59e0b", "#7c3aed", "#0f766e"];
  var LENGTE = 4, MAX = 10;
  var code, beurten, klaar, begin, gok;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:500px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var kop = document.createElement("p");
  kop.style.cssText = "margin:0;text-align:center;font-weight:600;";
  kop.textContent = "Kraak de code van vier kleuren in tien beurten.";
  kader.appendChild(kop);
  var gokrij = document.createElement("div");
  gokrij.style.cssText = "display:flex;gap:.4rem;";
  kader.appendChild(gokrij);
  var palet = document.createElement("div");
  palet.style.cssText = "display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;";
  kader.appendChild(palet);
  var daknoppen = document.createElement("div");
  daknoppen.style.cssText = "display:flex;gap:.5rem;";
  kader.appendChild(daknoppen);
  var lijst = document.createElement("div");
  lijst.style.cssText = "width:100%;display:flex;flex-direction:column;gap:.3rem;";
  kader.appendChild(lijst);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function vak(evt) {
    var d = document.createElement("div");
    d.style.cssText = "width:38px;height:38px;border-radius:9px;border:1px solid #e6e8f0;background:#f7f8fc;" + (evt || "");
    return d;
  }
  function nieuw() {
    code = [];
    for (var i = 0; i < LENGTE; i++) code.push(Math.floor(Math.random() * KLEUREN.length));
    beurten = 0; klaar = false; begin = Date.now(); gok = [];
    lijst.innerHTML = "";
    // gok-rij
    gokrij.innerHTML = "";
    for (var j = 0; j < LENGTE; j++) gokrij.appendChild(vak());
    // palet
    palet.innerHTML = "";
    KLEUREN.forEach(function (kleur, i) {
      var d = vak("cursor:pointer;background:" + kleur + ";");
      d.addEventListener("click", function () { voegToe(i); });
      palet.appendChild(d);
    });
    daknoppen.innerHTML = "";
    var wis = document.createElement("button");
    wis.type = "button"; wis.className = "knopje klein"; wis.textContent = "Wis";
    wis.style.cssText = "aspect-ratio:auto;padding:.45rem .8rem;";
    wis.addEventListener("click", function () { if (!klaar) { gok = []; toonGok(); } });
    var raad = document.createElement("button");
    raad.type = "button"; raad.className = "knopje klein"; raad.textContent = "Raad";
    raad.style.cssText = "aspect-ratio:auto;padding:.45rem .8rem;";
    raad.addEventListener("click", raadBeurt);
    daknoppen.appendChild(wis); daknoppen.appendChild(raad);
    tussen.textContent = "Nog tien beurten.";
    Speelhal.bezig(0);
  }
  function voegToe(i) {
    if (klaar || gok.length >= LENGTE) return;
    gok.push(i); toonGok();
  }
  function toonGok() {
    for (var i = 0; i < LENGTE; i++) {
      var d = gokrij.children[i];
      if (gok[i] === undefined) d.style.background = "#f7f8fc";
      else d.style.background = KLEUREN[gok[i]];
    }
  }
  function raadBeurt() {
    if (klaar) return;
    if (gok.length !== LENGTE) { tussen.textContent = "Kies eerst vier kleuren."; return; }
    beurten++;
    var zwart = 0, wit = 0, codeOver = [], gokOver = [];
    for (var i = 0; i < LENGTE; i++) {
      if (gok[i] === code[i]) zwart++;
      else { codeOver.push(code[i]); gokOver.push(gok[i]); }
    }
    for (var k = 0; k < gokOver.length; k++) {
      var index = codeOver.indexOf(gokOver[k]);
      if (index >= 0) { wit++; codeOver.splice(index, 1); }
    }
    var regel = document.createElement("div");
    regel.style.cssText = "display:flex;align-items:center;gap:.5rem;background:#f1f2f7;border-radius:8px;padding:.3rem .5rem;";
    for (var p = 0; p < LENGTE; p++) {
      var st = document.createElement("span");
      st.style.cssText = "width:22px;height:22px;border-radius:6px;display:inline-block;background:" + KLEUREN[gok[p]] + ";";
      regel.appendChild(st);
    }
    var fb = document.createElement("span");
    fb.style.marginLeft = "auto";
    fb.textContent = zwart + " zwart, " + wit + " wit";
    regel.appendChild(fb);
    lijst.appendChild(regel);
    gok = []; toonGok();
    if (zwart === LENGTE) return einde(true);
    if (beurten >= MAX) return einde(false);
    tussen.textContent = "Nog " + (MAX - beurten) + " beurten.";
    Speelhal.bezig(MAX - beurten);
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "Gekraakt in " + beurten + " beurten!" : "Helaas, de code stond hierboven.";
    Speelhal.klaar({
      score: gewonnen ? beurten : MAX, tijdMs: Date.now() - begin, zetten: beurten,
      gewonnen: gewonnen, detail: gewonnen ? ("gekraakt in " + beurten + " beurten") : "niet gekraakt"
    });
  }

  window.spelOpnieuw = nieuw; nieuw();
})();