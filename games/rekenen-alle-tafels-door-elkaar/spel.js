// Rekenen: alle tafels door elkaar -- zoveel mogelijk sommen goed in 60 seconden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODUS = "tijd";              // "race" (vast aantal) of "tijd" (klok)
  var AANTAL = 12;              // aantal sommen in de race
  var TIJDLIMIET = 60;          // seconden bij de tijdvariant, 0 = geen
  var WIN = 10;                    // hoeveel goed voor een winst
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
    var a = 1 + Math.floor(Math.random() * 10);
    var b = 1 + Math.floor(Math.random() * 10);
    var ant = a * b;
    var set = [ant], kand = [ant + b, ant - b, ant + 1, ant - 1, ant + a, ant + 2, ant - 2, ant + 10];
    for (var i = 0; i < kand.length && set.length < 4; i++) {
      var k = kand[i];
      if (k > 0 && set.indexOf(k) < 0) set.push(k);
    }
    return { tekst: a + " \u00d7 " + b, antwoord: ant, opties: schud(set) };
  }  // somMaak(): maakt de volgende opgave met vier keuzes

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
