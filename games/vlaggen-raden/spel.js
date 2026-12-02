// Vlaggen raden: bij elke vlag horen vier landnamen; kies de juiste.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VLAGGEN = [
    { land: "Nederland", dir: "h", kleuren: ["#AE1C28", "#ffffff", "#21468B"] },
    { land: "Duitsland", dir: "h", kleuren: ["#000000", "#dd0000", "#ffce00"] },
    { land: "Frankrijk", dir: "v", kleuren: ["#0055a4", "#ffffff", "#ef4135"] },
    { land: "Italië", dir: "v", kleuren: ["#009246", "#ffffff", "#ce2b37"] },
    { land: "België", dir: "v", kleuren: ["#000000", "#fdda24", "#ef3340"] },
    { land: "Oostenrijk", dir: "h", kleuren: ["#ed2939", "#ffffff", "#ed2939"] },
    { land: "Spanje", dir: "h", kleuren: ["#aa151b", "#f1bf00", "#aa151b"] },
    { land: "Ierland", dir: "v", kleuren: ["#169b62", "#ffffff", "#ff883e"] },
    { land: "Polen", dir: "h", kleuren: ["#ffffff", "#dc143c"] },
    { land: "Rusland", dir: "h", kleuren: ["#ffffff", "#0039a6", "#d52b1e"] }
  ];
  var volgorde, ronde, score, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .4rem;font-size:1.05rem;";
  var vlag = document.createElement("div");
  vlag.style.cssText = "width:200px;height:130px;border-radius:8px;overflow:hidden;margin:0 auto 12px;display:flex;box-shadow:0 2px 8px rgba(20,24,40,.18);";
  var opties = document.createElement("div");
  opties.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:320px;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(vlag); vlak.appendChild(opties); vlak.appendChild(meld);

  function nieuw() {
    klaar = false; score = 0; ronde = 0; begin = Date.now();
    volgorde = VLAGGEN.slice();
    for (var a = volgorde.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = volgorde[a]; volgorde[a] = volgorde[b]; volgorde[b] = t; }
    startRonde();
  }

  function startRonde() {
    if (ronde >= volgorde.length) return einde();
    kop.textContent = "Vraag " + (ronde + 1) + " van " + volgorde.length + "  (score " + score + ")";
    meld.textContent = "";
    var v = volgorde[ronde];
    vlag.style.flexDirection = v.dir === "v" ? "row" : "column";
    vlag.innerHTML = "";
    v.kleuren.forEach(function (k) {
      var s = document.createElement("div");
      s.style.cssText = "flex:1;background:" + k + ";";
      vlag.appendChild(s);
    });
    var keuzes = [v.land];
    while (keuzes.length < 4) {
      var r = VLAGGEN[Math.floor(Math.random() * VLAGGEN.length)].land;
      if (keuzes.indexOf(r) < 0) keuzes.push(r);
    }
    for (var a = keuzes.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = keuzes[a]; keuzes[a] = keuzes[b]; keuzes[b] = t; }
    opties.innerHTML = "";
    keuzes.forEach(function (land) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "min-width:120px;font-size:1rem;";
      kn.textContent = land;
      kn.addEventListener("click", function () { kies(land === v.land); });
      opties.appendChild(kn);
    });
    Speelhal.bezig(score);
  }

  function kies(goed) {
    if (klaar) return;
    if (goed) { score += 100; ronde++; meld.textContent = "Goed!"; setTimeout(startRonde, 400); }
    else { score = Math.max(0, score - 25); meld.textContent = "Nee, kijk nog eens."; }
    Speelhal.bezig(score);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle vlaggen geraden" });
    kop.textContent = "Klaar! Score " + score;
    vlag.innerHTML = ""; opties.innerHTML = "";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
