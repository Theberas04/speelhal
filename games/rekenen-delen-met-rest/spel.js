// Rekenen: delen met rest -- zoveel mogelijk sommen goed in 60 seconden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODUS = "tijd";
  var AANTAL = 10;
  var TIJDLIMIET = 60;
  var WIN = 10;
  var score, goed, index, klaar, beginTijd, huidige, timer;

  var kop = document.createElement("p");
  kop.className = "klad";
  var som = document.createElement("p");
  som.style.cssText = "font-size:2.2rem;font-weight:700;text-align:center;margin:.7rem 0";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(112px, 1fr))";
  rooster.style.gap = "12px";
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(som); vlak.appendChild(rooster); vlak.appendChild(meld);

  function somMaak() {
    var b = 3 + Math.floor(Math.random() * 7);
    var ans = 2 + Math.floor(Math.random() * 8);
    var rest = 1 + Math.floor(Math.random() * (b - 1));
    var a = b * ans + rest;
    var ant = ans + " rest " + rest;
    var extra = [];
    for (var dq = -2; dq <= 2; dq++) for (var dr = -2; dr <= 2; dr++) {
      var q = ans + dq, r = rest + dr;
      if (q >= 1 && r >= 0 && r < b && (q !== ans || r !== rest)) extra.push(q + " rest " + r);
    }
    var set = [ant].concat(schud(extra).slice(0, 3));
    return { tekst: a + " \u00f7 " + b, antwoord: ant, opties: schud(set) };
  }

  function schud(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }

  function nieuw() {
    score = 0; goed = 0; index = 0; klaar = false; beginTijd = Date.now();
    if (timer) clearInterval(timer);
    meld.textContent = "";
    if (MODUS === "tijd") {
      timer = setInterval(function () {
        if (klaar) return;
        var over = TIJDLIMIET - Math.floor((Date.now() - beginTijd) / 1000);
        if (over <= 0) { clearInterval(timer); stop(); }
        else kop.textContent = "Nog " + over + " seconden";
      }, 250);
    }
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    if (klaar) return;
    if (MODUS === "race" && index >= AANTAL) return stop();
    if (MODUS === "race") kop.textContent = "Som " + (index + 1) + " van " + AANTAL;
    huidige = somMaak();
    som.textContent = huidige.tekst + " = ?";
    rooster.innerHTML = "";
    huidige.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.35rem;padding:.8rem;font-weight:700";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      rooster.appendChild(b);
    });
  }

  function kies(o) {
    if (klaar) return;
    if (o === huidige.antwoord) { goed++; score += 10; Speelhal.bezig(score); }
    index++;
    volgende();
  }

  function stop() {
    if (klaar) return;
    klaar = true;
    if (timer) clearInterval(timer);
    som.textContent = "";
    rooster.innerHTML = "";
    meld.textContent = goed + " van " + index + " sommen goed.";
    Speelhal.klaar({
      score: score,
      tijdMs: Date.now() - beginTijd,
      zetten: index,
      gewonnen: goed >= WIN,
      detail: goed + " van " + index + " sommen goed"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
