// Vlaggen van Europa: herken de vlag.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VLAGGEN = [
    { land: "Frankrijk", soort: "v", kleuren: ["#0055A4", "#ffffff", "#EF4135"] },
    { land: "Duitsland", soort: "h", kleuren: ["#111111", "#DD0000", "#FFCE00"] },
    { land: "Italië", soort: "v", kleuren: ["#008C45", "#ffffff", "#CD212A"] },
    { land: "Nederland", soort: "h", kleuren: ["#AE1C28", "#ffffff", "#21468B"] },
    { land: "België", soort: "v", kleuren: ["#111111", "#FDDA24", "#EF3340"] },
    { land: "Ierland", soort: "v", kleuren: ["#169B62", "#ffffff", "#FF883E"] },
    { land: "Oostenrijk", soort: "h", kleuren: ["#ED2939", "#ffffff", "#ED2939"] },
    { land: "Polen", soort: "h", kleuren: ["#ffffff", "#DC143C"] },
    { land: "Zweden", soort: "kruis", achter: "#006AA7", kruis: "#FECC00" },
    { land: "Finland", soort: "kruis", achter: "#ffffff", kruis: "#003580" },
    { land: "Denemarken", soort: "kruis", achter: "#C8102E", kruis: "#ffffff" },
    { land: "Zwitserland", soort: "kruis", achter: "#D52B1E", kruis: "#ffffff" }
  ];
  var B = 240, H = 160;
  var reeks, beurt, goed, klaar, begin, bezig;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:520px;width:100%;display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(kader);
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.cssText = "width:240px;height:160px;border-radius:10px;border:1px solid #e6e8f0;box-shadow:0 1px 2px rgba(20,24,40,.08);";
  kader.appendChild(doek);
  var vraag = document.createElement("p");
  vraag.style.cssText = "margin:0;font-weight:600;text-align:center;";
  vraag.textContent = "Van welk land is deze vlag?";
  kader.appendChild(vraag);
  var opties = document.createElement("div");
  opties.className = "grid"; opties.style.gridTemplateColumns = "1fr 1fr"; opties.style.width = "100%";
  kader.appendChild(opties);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.textAlign = "center";
  kader.appendChild(tussen);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function tekenVlag(v) {
    var g = doek.getContext("2d");
    g.clearRect(0, 0, B, H);
    if (v.soort === "h" || v.soort === "v") {
      var n = v.kleuren.length;
      for (var i = 0; i < n; i++) {
        g.fillStyle = v.kleuren[i];
        if (v.soort === "h") g.fillRect(0, i * H / n, B, H / n + 1);
        else g.fillRect(i * B / n, 0, B / n + 1, H);
      }
    } else {
      g.fillStyle = v.achter; g.fillRect(0, 0, B, H);
      g.fillStyle = v.kruis;
      g.fillRect(B * 0.36, 0, B * 0.15, H);
      g.fillRect(0, H * 0.42, B, H * 0.16);
    }
  }

  function nieuw() {
    reeks = schud(VLAGGEN.slice()).slice(0, 8);
    beurt = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (beurt >= reeks.length) return einde();
    var v = reeks[beurt];
    tekenVlag(v);
    tussen.textContent = "Vraag " + (beurt + 1) + " van " + reeks.length + ", goed: " + goed;
    var anderen = schud(VLAGGEN.filter(function (x) { return x.land !== v.land; }).map(function (x) { return x.land; })).slice(0, 3);
    var keuzes = schud([v.land].concat(anderen));
    opties.innerHTML = "";
    keuzes.forEach(function (land) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein"; knop.textContent = land;
      knop.style.cssText = "aspect-ratio:auto;padding:.55rem .7rem;min-height:44px;";
      knop.addEventListener("click", function () { kies(land, knop, v.land); });
      opties.appendChild(knop);
    });
  }
  function kies(land, knop, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (land === juist) { goed++; knop.style.background = "#d7f5e3"; knop.style.borderColor = "#0f9d58"; }
    else {
      knop.style.background = "#fde2e2"; knop.style.borderColor = "#c0272d";
      for (var i = 0; i < opties.children.length; i++) {
        if (opties.children[i].textContent === juist) {
          opties.children[i].style.background = "#d7f5e3"; opties.children[i].style.borderColor = "#0f9d58";
        }
      }
    }
    tussen.textContent = (land === juist ? "Goed!" : "Het is " + juist + ".") + " Goed: " + goed;
    Speelhal.bezig(goed * 100);
    beurt++;
    setTimeout(function () { bezig = false; toon(); }, 950);
  }
  function einde() {
    klaar = true;
    var gewonnen = goed >= Math.ceil(reeks.length * 0.6);
    vraag.textContent = "Klaar";
    tussen.textContent = goed + " van " + reeks.length + " goed.";
    Speelhal.klaar({ score: goed * 100, tijdMs: Date.now() - begin, zetten: reeks.length, gewonnen: gewonnen, detail: goed + " van " + reeks.length + " vlaggen goed" });
  }

  window.spelOpnieuw = nieuw; nieuw();
})();