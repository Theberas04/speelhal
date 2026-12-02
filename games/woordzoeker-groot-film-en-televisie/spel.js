// Woordzoeker: zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 15, ROOSTER = ["MIIHLDECORKJQSF", "FOOAWKKCFZFTRWX", "UXNAZQARFRIPDPR", "ASMTUEECTLLIGFE", "CEXOADZYTJMRANG", "ARUBNGPHPEPCSTI", "CIZEMOEORRUSDLS", "YEZBIOSCOOPRICS", "PFTCAOJDGGAVHOE", "OZJRBRMHBLNEGNU", "PSGGAHERWBRXUXR", "CXNQDIBMUMQDFGN", "OPWVTMLMAHOJAEK", "RXFGADSEOCKGPXQ", "NTDIULEGRGZLCFZ"], WOORDEN = ["FILM", "ACTEUR", "CAMERA", "SCHERM", "SERIE", "BIOSCOOP", "POPCORN", "ZENDER", "REGISSEUR", "SCRIPT", "DECOR", "MONTAGE", "GELUID", "TRAILER"], START = {"FILM": {"r": 1, "c": 10, "dr": 1, "dc": 0}, "ACTEUR": {"r": 2, "c": 6, "dr": 1, "dc": 1}, "CAMERA": {"r": 13, "c": 9, "dr": -1, "dc": -1}, "SCHERM": {"r": 6, "c": 14, "dr": 1, "dc": -1}, "SERIE": {"r": 3, "c": 1, "dr": 1, "dc": 0}, "BIOSCOOP": {"r": 7, "c": 3, "dr": 0, "dc": 1}, "POPCORN": {"r": 8, "c": 0, "dr": 1, "dc": 0}, "ZENDER": {"r": 7, "c": 2, "dr": -1, "dc": 1}, "REGISSEUR": {"r": 2, "c": 14, "dr": 1, "dc": 0}, "SCRIPT": {"r": 6, "c": 11, "dr": -1, "dc": 0}, "DECOR": {"r": 0, "c": 5, "dr": 0, "dc": 1}, "MONTAGE": {"r": 0, "c": 0, "dr": 1, "dc": 1}, "GELUID": {"r": 14, "c": 7, "dr": 0, "dc": -1}, "TRAILER": {"r": 8, "c": 2, "dr": 1, "dc": 1}};
  var GEHEIM = false, BONUS = "";
  var gevonden, klaar, kies1, begintijd;
  var doos = document.createElement("div");
  doos.className = "grid";
  doos.style.gridTemplateColumns = "repeat(" + B + ", 34px)";
  doos.style.gap = "2px";
  vlak.appendChild(doos);
  var lijst = document.createElement("p");
  lijst.className = "klad";
  vlak.appendChild(lijst);
  var geheimvak = document.createElement("p");
  geheimvak.className = "klad";
  vlak.appendChild(geheimvak);

  function nieuw() {
    gevonden = {}; klaar = false; kies1 = null; begintijd = 0;
    Speelhal.bezig(0);
    teken();
  }

  function kies(r, c) {
    if (klaar) return;
    if (!begintijd) begintijd = Date.now();
    if (kies1 === null) { kies1 = { r: r, c: c }; teken(); return; }
    var a = kies1; kies1 = null;
    WOORDEN.forEach(function (w) {
      if (gevonden[w]) return;
      var s = START[w];
      if (!s) return;
      var er = s.r + s.dr * (w.length - 1), ec = s.c + s.dc * (w.length - 1);
      var vanaf = (s.r === a.r && s.c === a.c && er === r && ec === c);
      var naar = (s.r === r && s.c === c && er === a.r && ec === a.c);
      if (vanaf || naar) gevonden[w] = true;
    });
    Speelhal.bezig(Object.keys(gevonden).length * 10);
    teken();
    if (Object.keys(gevonden).length === WOORDEN.length) einde();
  }

  function einde() {
    klaar = true;
    var ms = begintijd ? Date.now() - begintijd : 0;
    Speelhal.klaar({ score: Math.max(0, 600 - Math.round(ms / 1000)), tijdMs: ms,
      gewonnen: true, detail: "alle " + WOORDEN.length + " woorden gevonden" });
  }

  function teken() {
    doos.innerHTML = "";
    for (var r = 0; r < B; r++) for (var c = 0; c < B; c++) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:34px;height:34px;font-size:.95rem;font-weight:700;border-radius:6px;";
      var inWoord = false;
      WOORDEN.forEach(function (w) {
        if (!gevonden[w]) return;
        var s = START[w];
        for (var i = 0; s && i < w.length; i++)
          if (s.r + s.dr * i === r && s.c + s.dc * i === c) inWoord = true;
      });
      if (inWoord) vak.style.background = "#d1fae5";
      if (kies1 && kies1.r === r && kies1.c === c) { vak.style.outline = "2px solid #2563eb"; }
      vak.textContent = ROOSTER[r][c];
      (function (rr, cc) { vak.addEventListener("click", function () { kies(rr, cc); }); })(r, c);
      doos.appendChild(vak);
    }
    var rest = WOORDEN.filter(function (w) { return !gevonden[w]; });
    lijst.textContent = "Nog te vinden: " + (rest.join(", ") || "— alles gevonden!");
    if (GEHEIM) {
      var geheim = "";
      for (var i = 0; i < BONUS.length; i++) {
        var onthuld = Math.floor((WOORDEN.length - rest.length) / WOORDEN.length * BONUS.length);
        geheim += i < onthuld ? BONUS[i] : "•";
      }
      geheimvak.textContent = "Geheim woord: " + geheim;
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();