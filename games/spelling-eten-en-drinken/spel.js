// Spelling: kies de juiste spelling van het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LIJST = [["appel", "apel", "appell"], ["broccoli", "brodccoli", "brokolie"], ["chocolade", "chocolaade", "sjocolade"], ["mayonaise", "mayonnaise", "majonaise"], ["aardappel", "ardappel", "aardappell"], ["sinaasappel", "sinasappel", "sinaasappell"], ["pindakaas", "pindekaaas", "pindakaes"], ["yoghurt", "joghurt", "yougurt"]];
  var volg, huidig, goed, klaar, begin, resterend, tikker;
  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "text-align:center;font-size:1.05rem;margin:8px 0;color:#6b7280;";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "1fr";
  knoppen.style.gap = "10px";
  knoppen.style.maxWidth = "340px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagVak);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    volg = schud(LIJST.slice(0));
    huidig = 0; goed = 0; klaar = false; begin = Date.now();
    if (tikker) clearInterval(tikker);
    resterend = 60;
    klad.textContent = "Je hebt 60 seconden.";
    Speelhal.bezig(0);
    tikker = setInterval(function () {
      if (klaar) return;
      resterend--;
      if (resterend <= 0) eindig();
      else klad.textContent = "Nog " + resterend + " seconden - " + goed + " goed.";
    }, 1000);
    toon();
  }

  function toon() {
    vraagVak.textContent = "Welke spelling is goed? (" + (huidig + 1) + ")";
    var item = volg[huidig % volg.length];
    var opties = schud([item[0], item[1], item[2]]);
    knoppen.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "aspect-ratio:auto;padding:.9rem 0;font-size:1.2rem;font-weight:600;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o, item[0]); });
      knoppen.appendChild(b);
    });
  }

  function kies(o, goedWoord) {
    if (klaar) return;
    if (o === goedWoord) { goed++; Speelhal.bezig(goed); }
    else klad.textContent = "Goed is: " + goedWoord;
    huidig++;
    toon();
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    if (tikker) clearInterval(tikker);
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, gewonnen: true,
      detail: goed + " woorden goed gespeld" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
