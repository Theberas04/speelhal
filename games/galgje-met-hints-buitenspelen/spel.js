// Galgje: raad het woord letter voor letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["FIETSEN", ["op twee wielen", "met trappers", "op straat of in het park"]], ["SKATEBOARD", ["een plank met wieltjes", "je doet er trucs mee", "in het skatepark"]], ["STOEPKRIJT", ["om op de stoep te tekenen", "je maakt er hinkelhokken mee", "het is wit of gekleurd"]], ["TOUWJE", ["een lang dun touw", "je springt erover", "je draait het rond"]], ["KNIKKER", ["een klein balletje", "je schiet het weg", "van glas of steen"]], ["VOETBAL", ["je trapt ertegen", "in een goal", "met elf spelers"]], ["BASKETBAL", ["gooien in een ring", "oranje en rond", "op een veld"]], ["WIPWAP", ["op en neer", "je zit aan twee kanten", "op de speelplaats"]], ["WANDELEN", ["stap voor stap", "in de natuur", "lekker buiten"]], ["SPEELTUIN", ["met schommels", "kinderen spelen er", "buiten bij het plein"]], ["SCHOMMEL", ["heen en weer", "je zit erop", "aan een ketting"]], ["GLIJBAAN", ["je gaat naar beneden", "snel en glad", "op de speelplaats"]], ["ZANDBANK", ["een berg zand", "om in te spelen", "bij de zee of het plein"]], ["BALLON", ["je blaast hem op", "hij vliegt weg", "rond en licht"]], ["TIKKERTJE", ["je rent achter elkaar", "wie getikt is, is hem", "rennen en tikken"]], ["VERSTOPPERTJE", ["je kruipt weg", "de zoeker telt tot tien", "je moet je stil houden"]], ["SPRINGTOUW", ["je springt erover", "twee draaien het", "op het plein"]], ["TRAMPOLINE", ["je springt erop", "heen en weer omhoog", "met een doek en veren"]], ["KRIJT", ["om te tekenen", "op straat", "het geeft strepen"]], ["STEP", ["rijden met je voet", "een plank met wielen", "voor kinderen"]], ["ROLSKATE", ["schoenen met wieltjes", "je rolt ermee", "op gladde grond"]], ["HINKELEN", ["op \u00e9\u00e9n been springen", "met hokken op de grond", "op het plein"]]];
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
