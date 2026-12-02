// Galgje: raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["MAAN", ["draait rond de aarde", "je ziet hem 's nachts", "hij is rond en grijs"]], ["ZON", ["een grote ster", "geeft licht en warmte", "hij staat aan de hemel"]], ["STER", ["schijnt 's nachts", "heel ver weg", "er zijn er miljoenen"]], ["RAKET", ["vliegt de ruimte in", "hij heeft een punt", "heel veel kracht"]], ["KOMEET", ["ijzig brok met staart", "komt langs de zon", "je ziet een streep"]], ["METEOR", ["ruimtepuin", "wordt heel heet", "soms een wens"]], ["PLANEET", ["draait om een ster", "groot en rond", "de aarde is er een"]], ["ASTRONAUT", ["een ruimtereiziger", "draagt een pak", "zweeft in de ruimte"]], ["SATELLIET", ["zweeft rond de aarde", "stuurt signalen", "kunstmatig"]], ["TELESCOOP", ["kijkt naar de sterren", "een lange buis", "in het observatorium"]], ["MELKWEG", ["ons sterrenstelsel", "een lichtende band", "heel veel sterren"]], ["HEELAL", ["alles bij elkaar", "nog groter dan sterrenstelsel", "oneindig groot"]], ["AARDE", ["onze planeet", "hier wonen wij", "blauw en groen"]], ["MARS", ["de rode planeet", "hier gaat men heen", "een buur van de aarde"]], ["VENUS", ["hete planeet", "bijna zo groot als de aarde", "fel aan de hemel"]], ["JUPITER", ["de grootste planeet", "hij heeft een vlek", "heel ver weg"]], ["SATURNUS", ["heeft ringen", "een grote planeet", "mooi om te zien"]], ["NEVEL", ["stof en gas in de ruimte", "waar sterren groeien", "vaag en kleurig"]], ["KRATER", ["een gat", "ontstaat door een inslag", "je vindt hem op de maan"]], ["ZONNESTELSEL", ["de zon met planeten", "alles draait rond de zon", "wij horen erbij"]], ["RUIMTESCHIP", ["vervoert astronauten", "vliegt door de ruimte", "groot en sterk"]], ["ALIEN", ["een wezen uit de ruimte", "misschien groen", "we weten niet of hij bestaat"]], ["GRAVITATIE", ["trekt alles naar beneden", "houdt je op de grond", "zwak in de ruimte"]]];
  var MAX = 7;
  var doek = document.createElement("canvas"); doek.width = 200; doek.height = 200; doek.style.width = "160px"; doek.style.height = "160px";
  var ctx = doek.getContext("2d");
  var woordvak = document.createElement("p"); woordvak.style.cssText = "font-size:1.6rem;font-weight:700;letter-spacing:.35rem;text-align:center;margin:.4rem 0;";
  var hintvak = document.createElement("p"); hintvak.className = "klad"; hintvak.style.minHeight = "1.2em";
  var kbd = document.createElement("div"); kbd.className = "grid"; kbd.style.justifyContent = "center";
  vlak.appendChild(doek); vlak.appendChild(woordvak); vlak.appendChild(hintvak); vlak.appendChild(kbd);
  var woord, geraden, fout, klaar, begin, hintsAan;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    var w = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    woord = w[0]; hintsAan = w[1];
    geraden = {}; fout = 0; klaar = false; begin = Date.now();
    hintvak.textContent = ""; Speelhal.bezig(0); tekenGalg(); teken();
  }
  function tekenGalg() {
    ctx.clearRect(0, 0, 200, 200); ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(20, 190); ctx.lineTo(120, 190); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(60, 190); ctx.lineTo(60, 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(58, 20); ctx.lineTo(140, 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(140, 20); ctx.lineTo(140, 40); ctx.stroke();
    if (fout > 0) { ctx.beginPath(); ctx.arc(140, 58, 18, 0, Math.PI * 2); ctx.stroke(); }
    if (fout > 1) { ctx.beginPath(); ctx.moveTo(140, 76); ctx.lineTo(140, 130); ctx.stroke(); }
    if (fout > 2) { ctx.beginPath(); ctx.moveTo(140, 88); ctx.lineTo(112, 110); ctx.stroke(); }
    if (fout > 3) { ctx.beginPath(); ctx.moveTo(140, 88); ctx.lineTo(168, 110); ctx.stroke(); }
    if (fout > 4) { ctx.beginPath(); ctx.moveTo(140, 130); ctx.lineTo(116, 168); ctx.stroke(); }
    if (fout > 5) { ctx.beginPath(); ctx.moveTo(140, 130); ctx.lineTo(164, 168); ctx.stroke(); }
    if (fout > 6) {
      ctx.beginPath(); ctx.moveTo(133, 52); ctx.lineTo(139, 58); ctx.moveTo(139, 52); ctx.lineTo(133, 58); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(147, 52); ctx.lineTo(153, 58); ctx.moveTo(153, 52); ctx.lineTo(147, 58); ctx.stroke();
      ctx.beginPath(); ctx.arc(140, 64, 6, 0, Math.PI); ctx.stroke();
    }
  }
  function teken() {
    var zicht = "";
    for (var i = 0; i < woord.length; i++) zicht += (geraden[woord.charAt(i)] ? woord.charAt(i) : "_") + " ";
    woordvak.textContent = zicht;
    kbd.style.gridTemplateColumns = "repeat(7, 40px)";
    kbd.innerHTML = "";
    for (var c = 65; c <= 90; c++) {
      var ch = String.fromCharCode(c);
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.fontWeight = "700";
      b.textContent = ch;
      if (geraden[ch]) { b.disabled = true; b.style.opacity = ".4"; }
      (function (letter) { b.addEventListener("click", function () { gok(letter); }); })(ch);
      kbd.appendChild(b);
    }
  }
  function gok(ch) {
    if (klaar || geraden[ch]) return;
    geraden[ch] = true;
    if (woord.indexOf(ch) < 0) {
      fout++;
      if (hintsAan && hintsAan[fout - 1]) hintvak.textContent = "Hint: " + hintsAan[fout - 1];
      tekenGalg();
    }
    teken();
    if (alle()) return eindig(true);
    if (fout >= MAX) { hintvak.textContent = "Het woord was: " + woord; return eindig(false); }
  }
  function alle() { for (var i = 0; i < woord.length; i++) if (!geraden[woord.charAt(i)]) return false; return true; }
  function eindig(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? Math.max(0, (MAX - fout) * 20) : 0, tijdMs: Date.now() - begin,
      gewonnen: gewonnen, detail: gewonnen ? "woord geraden: " + woord : "te veel fouten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
