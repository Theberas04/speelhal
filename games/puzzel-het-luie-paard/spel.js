// Puzzel: het luie paard -- los de sprongen op het schaakbord op
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var bezocht, huidig, klaar, begonnen, startTijd, zetten;
  var SPRONGEN = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gridTemplateColumns = "repeat(" + N + ", 52px)";
  bord.style.gap = "4px";
  vlak.appendChild(bord);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    bezocht = new Array(N * N).fill(false);
    huidig = 0;
    bezocht[0] = true;
    klaar = false; begonnen = false; startTijd = 0; zetten = 0;
    Speelhal.bezig(0);
    klad.textContent = "Spring als een paard: twee opzij en één vooruit. Bezoek elk vakje precies één keer.";
    teken();
  }
  function teken() {
    bord.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      (function (idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "knopje";
        var y = Math.floor(idx / N), x = idx % N;
        var hy = Math.floor(huidig / N), hx = huidig % N;
        var bereikbaar = SPRONGEN.some(function (s) { return hy + s[0] === y && hx + s[1] === x; });
        b.style.cssText = "width:52px;height:52px;border-radius:8px;padding:0;font-weight:700;background:" +
          (idx === huidig ? "#f6c945" : (bezocht[idx] ? "#0f9d58" : (bereikbaar ? "#dbe6ff" : "#eef1f9"))) + ";" +
          (bezocht[idx] && idx !== huidig ? "color:#fff;" : "");
        b.textContent = bezocht[idx] ? "\u2022" : "";
        b.addEventListener("click", function () { klik(idx); });
        bord.appendChild(b);
      })(i);
    }
  }
  function klik(idx) {
    if (klaar || bezocht[idx]) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    var y = Math.floor(idx / N), x = idx % N;
    var hy = Math.floor(huidig / N), hx = huidig % N;
    var ok = SPRONGEN.some(function (s) { return hy + s[0] === y && hx + s[1] === x; });
    if (!ok) { klad.textContent = "Dat is geen paardensprong."; return; }
    huidig = idx; bezocht[idx] = true; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (bezocht.every(Boolean)) einde();
    else klad.textContent = "Goed gesprongen. Nog " + bezocht.filter(function (b) { return !b; }).length + " vakjes.";
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true,
      detail: "alle " + (N * N) + " vakjes bezocht" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
