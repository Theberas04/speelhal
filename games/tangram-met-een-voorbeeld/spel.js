// Tangram met een voorbeeld: leg de figuur precies na
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var voorbeeld, bord, doel, ronde, klaar, begonnen, startTijd;
  var vak = document.createElement("div");
  vak.style.cssText = "display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vak);
  vlak.appendChild(klad);

  function maakBord(klikbaar, cellen) {
    var div = document.createElement("div");
    div.className = "grid";
    div.style.gridTemplateColumns = "repeat(" + N + ", 40px)";
    div.style.gap = "4px";
    for (var i = 0; i < N * N; i++) {
      (function (idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "knopje";
        b.style.cssText = "width:40px;height:40px;border-radius:6px;padding:0;background:" +
          (cellen[idx] ? "#7a3ca8" : "#eef1f9") + ";";
        if (klikbaar) b.addEventListener("click", function () { if (klaar) return; if (!begonnen) { begonnen = true; startTijd = Date.now(); } cellen[idx] = !cellen[idx]; teken(); check(); });
        div.appendChild(b);
      })(i);
    }
    return div;
  }
  function nieuw() {
    ronde = 0; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Links staat het voorbeeld. Tik rechts de hokjes zodat je dezelfde figuur krijgt.";
    volgende();
  }
  function volgende() {
    doel = [];
    for (var i = 0; i < N * N; i++) doel.push(Math.random() < 0.4);
    bord = new Array(N * N).fill(false);
    teken();
  }
  function teken() {
    vak.innerHTML = "";
    var links = document.createElement("div");
    links.innerHTML = "<b>Voorbeeld</b>";
    links.appendChild(maakBord(false, doel.slice()));
    var rechts = document.createElement("div");
    rechts.innerHTML = "<b>Jouw figuur</b>";
    rechts.appendChild(maakBord(true, bord));
    vak.appendChild(links);
    vak.appendChild(rechts);
  }
  function check() {
    var ok = bord.every(function (v, i) { return v === doel[i]; });
    if (ok) {
      ronde++;
      Speelhal.bezig(ronde);
      if (ronde >= 4) { einde(); return; }
      klad.textContent = "Goed! Ronde " + (ronde + 1) + " van 4.";
      setTimeout(function () { if (!klaar) volgende(); }, 450);
    }
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: begonnen ? Date.now() - startTijd : 0, gewonnen: true,
      detail: "vier figuren nagemaakt" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
