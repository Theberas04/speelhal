// Logica: wegen en bruggen -- wie kan er waar naartoe?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
    var kader=document.createElement("div");
  kader.style.cssText="display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px;width:100%";
  vlak.appendChild(kader);
  var klad=document.createElement("p"); klad.className="klad"; vlak.appendChild(klad);

  var KNOPEN = ["A", "B", "C", "D", "E"];
  var rondeEl, wegenEl, knopEl, matrix, bereikbaar, gekozen, zetten_, score, klaar, start, rondeNr;
  function nieuw() {
    rondeNr = 0; zetten_ = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    rondeEl = document.createElement("div"); rondeEl.style.cssText = "font:600 1.05rem system-ui;text-align:center";
    wegenEl = document.createElement("div"); wegenEl.className = "klad"; wegenEl.style.cssText += ";color:#1b1f2a;text-align:center";
    knopEl = document.createElement("div"); knopEl.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap";
    kader.appendChild(rondeEl); kader.appendChild(wegenEl); kader.appendChild(knopEl);
    ronde();
  }
  function ronde() {
    if (rondeNr >= 3) return einde();
    rondeNr++;
    matrix = [];
    for (var i = 0; i < 5; i++) { matrix.push([false, false, false, false, false]); }
    var wegen = [];
    for (var k = 1; k < 5; k++) { var p = Math.floor(Math.random() * k); matrix[k][p] = matrix[p][k] = true; wegen.push(KNOPEN[p] + "-" + KNOPEN[k]); }
    for (var extra = 0; extra < 2; extra++) { var a = Math.floor(Math.random() * 5), b = Math.floor(Math.random() * 5); if (a !== b && !matrix[a][b]) { matrix[a][b] = matrix[b][a] = true; wegen.push(KNOPEN[Math.min(a,b)] + "-" + KNOPEN[Math.max(a,b)]); } }
    bereikbaar = bezien(0);
    gekozen = {}; 
    wegenEl.textContent = "Wegen: " + wegen.join(",  ") + ".  Vanaf huis A kun je kiezen:";
    rondeEl.textContent = "Ronde " + rondeNr + " -- Welke huizen kun je vanaf A bereiken? Tik ze aan en controleer.";
    knopEl.innerHTML = "";
    KNOPEN.forEach(function (k, i) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = k;
      b.style.cssText += ";min-width:3rem;min-height:3rem;font-size:1.1rem;border-radius:50%";
      b.dataset.k = i;
      b.addEventListener("click", function () { if (i !== 0) { gekozen[i] = !gekozen[i]; b.style.background = gekozen[i] ? "#dbeafe" : "#fff"; } });
      knopEl.appendChild(b);
    });
    var ck = document.createElement("button"); ck.className = "knopje klein"; ck.textContent = "Controleer";
    ck.style.cssText += ";min-height:3rem;font-size:1.05rem";
    ck.addEventListener("click", controleer);
    knopEl.appendChild(ck);
  }
  function bezien(start0) {
    var gezien = {}; var st = [start0]; gezien[start0] = true;
    while (st.length) { var n = st.pop(); for (var i = 0; i < 5; i++) if (matrix[n][i] && !gezien[i]) { gezien[i] = true; st.push(i); } }
    return gezien;
  }
  function controleer() {
    if (klaar) return;
    zetten_++;
    var goed = true;
    for (var i = 1; i < 5; i++) { var moet = !!bereikbaar[i], heeft = !!gekozen[i]; if (moet !== heeft) goed = false; }
    if (goed) { score += 20; Speelhal.bezig(score); klad.textContent = "Goed!"; setTimeout(ronde, 350); }
    else klad.textContent = "Nog niet helemaal; probeer opnieuw.";
  }
  function einde() {
    klaar = true; rondeEl.textContent = ""; wegenEl.textContent = ""; knopEl.innerHTML = "";
    klad.textContent = "Klaar: alle kaarten gehad.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true, detail: "3 kaarten in " + zetten_ + " pogingen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();