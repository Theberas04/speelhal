// Kruiswoordpuzzel Kruiswoordpuzzel: reptielen: vul de woorden in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 21;
  var WOORDEN = [["KROKODIL", 6, 2, "a"], ["SLANG", 5, 9, "d"], ["HAGEDIS", 2, 7, "d"], ["SCHILDPAD", 5, 9, "a"], ["GECKO", 3, 2, "d"], ["KAMELEON", 0, 4, "d"], ["ADDER", 7, 9, "a"], ["LEGUAAN", 1, 16, "d"], ["COBRA", 1, 0, "a"], ["VARAN", 3, 6, "a"]];
  var OMS = {"KROKODIL": "reptiel met lange snuit en scherpe tanden", "SLANG": "kruipt zonder poten", "HAGEDIS": "laat zijn staart los", "SCHILDPAD": "draagt een hard schild", "GECKO": "klimt tegen muren", "KAMELEON": "verandert van kleur", "ADDER": "giftige slang", "LEGUAAN": "grote hagedis met stekels", "COBRA": "zet zijn nek breed uit", "VARAN": "grote hagedis die jaagt"};
  var oplossing = {}, celWoord = {}, startNummer = {};
  var vulling = {}, gekozen = null, klaar = false, begonnen = false, startTijd = 0;
  var tabel = document.createElement("div");
  tabel.className = "grid";
  var CEL = Math.max(22, Math.min(42, Math.floor((Math.min(window.innerWidth || 360, 620) - 60) / N)));
  tabel.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)";
  tabel.style.gap = "3px";
  tabel.style.justifyContent = "center";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(7, 40px)";
  knoppen.style.gap = "5px";
  knoppen.style.marginTop = "10px";
  knoppen.style.justifyContent = "center";
  var klad = document.createElement("p");
  klad.className = "klad";
  var omsLijst = document.createElement("div");
  omsLijst.className = "klad";
  omsLijst.style.cssText = "text-align:left;max-width:520px;margin:10px auto 0";
  vlak.appendChild(tabel);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);
  vlak.appendChild(omsLijst);

  function vk(y, x) { return y + "," + x; }
  function bouw() {
    var n = 0;
    WOORDEN.forEach(function (wd) {
      var w = wd[0], r = wd[1], c = wd[2], dr = wd[3];
      for (var k = 0; k < w.length; k++) {
        var y = dr === "a" ? r : r + k;
        var x = dr === "a" ? c + k : c;
        oplossing[vk(y, x)] = w[k];
        celWoord[vk(y, x)] = { w: w, d: dr };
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
    omsLijst.innerHTML = "";
    WOORDEN.forEach(function (wd) {
      var d = document.createElement("div");
      d.textContent = startNummer[vk(wd[1], wd[2])] + ". " + wd[0].length + " letters: " + (OMS[wd[0]] || "");
      omsLijst.appendChild(d);
    });
    teken();
    toetsenbord();
  }
  function teken() {
    tabel.innerHTML = "";
    for (var y = 0; y < N; y++) {
      for (var x = 0; x < N; x++) {
        var key = vk(y, x);
        var cel = document.createElement("div");
        cel.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:6px;font-weight:700;display:grid;place-items:center;font-size:" + (CEL >= 34 ? "1rem" : ".8rem") + ";" +
          "background:" + (key in oplossing ? (vulling[key] ? "#ffffff" : "#eef1f9") : "transparent") + ";" +
          "border:" + (key in oplossing ? "1px solid #c9cee0" : "none") + ";" +
          (key === gekozen ? "outline:3px solid #f6c945;" : "") +
          (key in oplossing ? "cursor:pointer" : "");
        if (key in oplossing) {
          cel.style.color = "#1c2536";
          cel.textContent = vulling[key] || "";
          if (key in startNummer) {
            cel.style.position = "relative";
            var nummer = document.createElement("span");
            nummer.textContent = startNummer[key];
            nummer.style.cssText = "position:absolute;top:1px;left:3px;font-size:.55rem;color:#7c8194;font-weight:700";
            cel.appendChild(nummer);
          }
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
        b.type = "button"; b.className = "knopje";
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
    var ny = y, nx = x, budget = 0;
    do { ny += stappen[0]; nx += stappen[1]; budget++; } while (budget < 40 && vk(ny, nx) in oplossing && celWoord[vk(ny, nx)].w !== info.w);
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
    Speelhal.klaar({ score: 0, tijdMs: begonnen ? Date.now() - startTijd : 0, gewonnen: true, zetten: WOORDEN.length, detail: "de hele puzzel gevuld" });
  }
  document.addEventListener("keydown", function (e) {
    var l = (e.key || "").toUpperCase();
    if (l.length === 1 && l >= "A" && l <= "Z") vul(l);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();