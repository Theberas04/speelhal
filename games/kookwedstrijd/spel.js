// Kookwedstrijd: voer de stappen van het recept in de juiste volgorde uit voor de tijd om is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RECEPTEN = [
    { naam: "Pannenkoeken", stappen: ["Boter in de pan", "Beslag erin", "Omkeren", "Opdienen"] },
    { naam: "Soep", stappen: ["Groente snijden", "Water erbij", "Laten koken", "Op smaak brengen"] },
    { naam: "Spaghetti", stappen: ["Water koken", "Pasta erin", "Roeren", "Afgieten"] },
    { naam: "Thee", stappen: ["Water koken", "Theezakje in de mok", "Water schenken", "Even wachten"] }
  ];
  var recept, reeks, volgendeStap, rest, score, klaar, timer, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var tijd = document.createElement("div");
  tijd.style.cssText = "height:14px;background:#eef1f9;border-radius:7px;overflow:hidden;max-width:320px;margin:6px auto;";
  var tijdbalk = document.createElement("div");
  tijdbalk.style.cssText = "height:100%;width:100%;background:#0f9d58;transition:width .2s;";
  tijd.appendChild(tijdbalk);
  var opties = document.createElement("div");
  opties.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:340px;margin:8px auto;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(tijd); vlak.appendChild(opties); vlak.appendChild(meld);

  function nieuw() {
    if (timer) clearInterval(timer);
    klaar = false; score = 0; begin = Date.now();
    recept = RECEPTEN[Math.floor(Math.random() * RECEPTEN.length)];
    volgendeStap = 0; rest = 20;
    meld.textContent = "";
    toon();
    timer = setInterval(function () {
      if (klaar) return;
      rest -= 0.1;
      tijdbalk.style.width = Math.max(0, rest / 20 * 100) + "%";
      if (rest <= 0) { klaar = true; clearInterval(timer); meld.textContent = "De tijd is om!"; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: false, detail: "recept niet op tijd af" }); }
    }, 100);
  }

  function toon() {
    kop.textContent = "Recept: " + recept.naam + "  (stap " + Math.min(volgendeStap + 1, recept.stappen.length) + " van " + recept.stappen.length + ")";
    opties.innerHTML = "";
    var geschud = recept.stappen.slice();
    for (var a = geschud.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = geschud[a]; geschud[a] = geschud[b]; geschud[b] = t; }
    geschud.forEach(function (s) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "width:100%;max-width:320px;font-size:1rem;";
      kn.textContent = s;
      kn.addEventListener("click", function () { kies(s); });
      opties.appendChild(kn);
    });
    Speelhal.bezig(score);
  }

  function kies(s) {
    if (klaar) return;
    if (s === recept.stappen[volgendeStap]) {
      volgendeStap++; score += 50;
      if (volgendeStap >= recept.stappen.length) {
        klaar = true; clearInterval(timer);
        meld.textContent = "Heerlijk! Gerecht klaar.";
        Speelhal.klaar({ score: score + Math.round(rest * 10), tijdMs: Date.now() - begin, gewonnen: true, detail: recept.naam + " op tijd klaar" });
        opties.innerHTML = "";
        return;
      }
      meld.textContent = "Goed, volgende stap.";
      toon();
    } else {
      score = Math.max(0, score - 20);
      meld.textContent = "Nee, die stap is nu nog niet aan de beurt.";
      Speelhal.bezig(score);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
