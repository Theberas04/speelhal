// Kruiswoordpuzzel: het lichaam
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7;
  var WOORDEN = [["HOOFD", 3, 0, "a"], ["HART", 3, 0, "d"], ["OOR", 3, 1, "d"], ["TAND", 0, 4, "d"], ["ARM", 1, 4, "a"], ["BEEN", 2, 1, "a"]];
  var OMS = {"HOOFD": "Waar je mee denkt", "HART": "Pompt het bloed rond", "OOR": "Waar je mee hoort", "TAND": "Waar je mee bijt", "ARM": "Van je schouder tot je hand", "BEEN": "Waar je op staat"};
  var oplossing = {}, celWoord = {}, startNummer = {};
  var vulling = {}, gekozen = null, klaar = false, begonnen = false, startTijd = 0;
  var tabel = document.createElement("div");
  tabel.className = "grid";
  tabel.style.gridTemplateColumns = "repeat(" + N + ", 42px)";
  tabel.style.gap = "3px";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(7, 40px)";
  knoppen.style.gap = "5px";
  knoppen.style.marginTop = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(tabel);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);

  function vk(y, x) { return y + "," + x; }

  function bouw() {
    var n = 0;
    WOORDEN.forEach(function (wd) {
      var w = wd[0], r = wd[1], c = wd[2], d = wd[3];
      for (var k = 0; k < w.length; k++) {
        var y = d === "a" ? r : r + k;
        var x = d === "a" ? c + k : c;
        oplossing[vk(y, x)] = w[k];
        celWoord[vk(y, x)] = { w: w, d: d };
      }
      var key = vk(r, c);
      if (!(key in startNummer)) { n++; startNummer[key] = n; }
    });
  }
  bouw();

  function nieuw() {
    vulling = {}; gekozen = null; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik een vakje en dan een letter.";
    teken();
    toetsenbord();
  }
  function teken() {
    tabel.innerHTML = "";
    for (var y = 0; y < N; y++) {
      for (var x = 0; x < N; x++) {
        var key = vk(y, x);
        var cel = document.createElement("div");
        cel.style.cssText = "width:42px;height:42px;border-radius:6px;font-weight:700;display:grid;place-items:center;" +
          "background:" + (key in oplossing ? (vulling[key] ? "#ffffff" : "#eef1f9") : "transparent") + ";" +
          "border:" + (key in oplossing ? "1px solid #c9cee0" : "none") + ";" +
          (key === gekozen ? "outline:3px solid #f6c945;" : "");
        if (key in oplossing) {
          cel.style.color = "#1c2536";
          cel.style.cursor = "pointer";
          cel.textContent = vulling[key] || "";
          cel.dataset.key = key;
          (function (k) { cel.addEventListener("click", function () { kies(k); }); })(key);
        }
        tabel.appendChild(cel);
      }
    }
  }
  function toetsenbord() {
    knoppen.innerHTML = "";
    for (var i = 0; i < 26; i++) {
      (function (ch) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "knopje";
        b.style.cssText = "width:40px;height:40px;padding:0;font-weight:700;";
        b.textContent = ch;
        b.addEventListener("click", function () { vul(ch); });
        knoppen.appendChild(b);
      })("ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i]);
    }
  }
  function kies(key) { if (klaar) return; gekozen = key; teken(); }
  function vul(ch) {
    if (klaar || !gekozen) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    vulling[gekozen] = ch;
    var info = celWoord[gekozen];
    var y = parseInt(gekozen.split(",")[0], 10), x = parseInt(gekozen.split(",")[1], 10);
    var stappen = info.d === "a" ? [0, 1] : [1, 0];
    var ny = y + stappen[0], nx = x + stappen[1];
    while (vk(ny, nx) in oplossing && celWoord[vk(ny, nx)].w !== info.w) { ny += stappen[0]; nx += stappen[1]; }
    gekozen = vk(ny, nx) in oplossing ? vk(ny, nx) : gekozen;
    Speelhal.bezig(goedAantal());
    teken();
    if (goedAantal() === Object.keys(oplossing).length) einde();
  }
  function goedAantal() {
    var n = 0;
    for (var key in oplossing) if (vulling[key] === oplossing[key]) n++;
    return n;
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: begonnen ? Date.now() - startTijd : 0, gewonnen: true,
      detail: "de hele puzzel gevuld" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
