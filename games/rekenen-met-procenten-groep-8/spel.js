// Rekenen met procenten (groep 8)
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TOTAAL = 10;
  var SECONDEN = 0;
  var PCT = [[5, 20], [15, 20], [30, 10], [35, 20], [45, 20], [65, 20], [85, 20]];
  var MAX = 30;
  var vraagvak = document.createElement("p");
  vraagvak.style.cssText = "font-size:1.1rem;margin:6px 0 14px;";
  var opties = document.createElement("div");
  opties.className = "grid";
  opties.style.gridTemplateColumns = "repeat(2, minmax(120px, 1fr))";
  opties.style.gap = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagvak);
  vlak.appendChild(opties);
  vlak.appendChild(klad);
  var goed, vraagNr, klaar, startTijd, timer, wacht;

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function kies(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function schud(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function ggd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function breuk(t, n) { return n === 1 ? String(t) : t + "/" + n; }
  function komma(x) { return (Math.round(x * 10) / 10).toFixed(1).replace(".", ","); }

  function maak() {
    var keuze = PCT[Math.floor(Math.random() * PCT.length)];
    var p = keuze[0], stap = keuze[1];
    var n = rnd(1, MAX) * stap;
    var antw = Math.round(p * n / 100);
    var juist = String(antw);
    var kandidaten = [String(antw + rnd(1, 5)), String(antw - rnd(1, 5)),
                      String(antw + rnd(5, 20)), String(Math.round(antw * 2))];
    kandidaten = kandidaten.filter(function (x) { return x !== juist && parseInt(x, 10) > 0; });
    var n2 = 2;
    while (kandidaten.length < 3) { kandidaten.push(String(antw + n2)); n2++; }
    return { vraag: p + "% van " + n + " = ?", antwoord: juist,
             opties: schud([juist].concat(kandidaten.slice(0, 3))) };
  }

  function nieuw() {
    if (timer) clearInterval(timer);
    goed = 0; vraagNr = 0; klaar = false; wacht = false; startTijd = Date.now();
    Speelhal.bezig(0);
    vraagvak.textContent = "";
    if (SECONDEN) {
      klad.textContent = "Nog " + SECONDEN + " seconden.";
      timer = setInterval(function () {
        if (klaar) return;
        var rest = SECONDEN - Math.floor((Date.now() - startTijd) / 1000);
        if (rest <= 0) { klad.textContent = "De tijd is om."; einde(); return; }
        klad.textContent = "Nog " + rest + " seconden.";
      }, 250);
    } else {
      klad.textContent = "Vraag 1 van " + TOTAAL + ".";
    }
    toon();
  }

  function toon() {
    if (klaar) return;
    var v = maak();
    vraagNr++;
    vraagvak.textContent = TOTAAL
      ? "Vraag " + Math.min(vraagNr, TOTAAL) + " van " + TOTAAL + ":  " + v.vraag
      : v.vraag;
    opties.innerHTML = "";
    wacht = false;
    v.opties.forEach(function (optie) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.textContent = optie;
      b.addEventListener("click", function () { antwoord(optie, v.antwoord, b); });
      opties.appendChild(b);
    });
  }

  function antwoord(gekozen, juist, knop) {
    if (klaar || wacht) return;
    wacht = true;
    if (String(gekozen) === String(juist)) {
      goed++; Speelhal.bezig(goed);
      knop.style.background = "#0f9d58"; knop.style.color = "#fff";
    } else {
      knop.style.background = "#c0272d"; knop.style.color = "#fff";
    }
    setTimeout(function () {
      if (klaar) return;
      if (TOTAAL && vraagNr >= TOTAAL) einde();
      else toon();
    }, 450);
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    if (timer) clearInterval(timer);
    Speelhal.klaar({
      score: goed,
      tijdMs: Date.now() - startTijd,
      zetten: TOTAAL || goed,
      gewonnen: goed > 0,
      detail: goed + " sommen goed"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
