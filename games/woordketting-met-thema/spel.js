// Woordketting met thema -- elk woord begint met de laatste letter van het vorige.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DIEREN = ["aap", "beer", "egel", "eend", "geit", "hond", "kat", "koe", "leeuw", "muis", "olifant", "paard", "schaap", "tijger", "vos", "wolf", "zebra", "haas", "duif", "mol", "rat", "varken", "kip", "pinguin", "giraffe", "dolfijn", "otter", "bever", "slang", "mier", "bij", "kraai", "uil", "valk", "arend", "zwaan", "eekhoorn", "konijn", "ree", "hert"];
  var ETEN = ["appel", "banaan", "brood", "kaas", "melk", "peer", "rijst", "pasta", "soep", "boter", "suiker", "zout", "noot", "olie", "vis", "vlees", "tomaat", "ui", "wortel", "boon", "erwt", "koek", "taart", "chocolade", "drop", "snoep", "patat", "friet", "pizza", "salade", "yoghurt", "honing", "jam", "muesli"];
  var LANDEN = ["belgie", "duitsland", "frankrijk", "spanje", "italie", "portugal", "zweden", "noorwegen", "denemarken", "polen", "turkije", "ierland", "oostenrijk", "egypte", "marokko", "kenia", "india", "japan", "china", "canada", "mexico", "brazilie", "peru", "chili", "australie", "griekenland", "zwitserland", "nederland", "engeland"];
  var POOL = DIEREN.concat(ETEN, LANDEN);
  var TIJD = 90;
  var laatste, gebruikt, klaar, tijd, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  invoer.placeholder = "typ een woord";

  function nieuw() {
    var thema = [DIEREN, ETEN, LANDEN][Math.floor(Math.random() * 3)];
    laatste = thema[Math.floor(Math.random() * thema.length)];
    gebruikt = [laatste]; klaar = false; tijd = TIJD;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Thema: dieren, eten of landen. Begin met dit woord.";
    teken();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      if (tijd <= 0) return einde();
      teken();
    }, 1000);
    setTimeout(function () { invoer.focus(); }, 50);
  }

  function nodig() { return laatste[laatste.length - 1]; }

  function raad() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    invoer.value = "";
    if (w.length < 3) { klad.textContent = "Dat is te kort."; return; }
    if (w[0] !== nodig()) { klad.textContent = "Je woord moet met " + nodig().toUpperCase() + " beginnen."; return; }
    if (POOL.indexOf(w) < 0) { klad.textContent = "\"" + w + "\" ken ik niet."; return; }
    if (gebruikt.indexOf(w) >= 0) { klad.textContent = "\"" + w + "\" had je al."; return; }
    gebruikt.push(w);
    laatste = w;
    Speelhal.bezig(score());
    klad.textContent = "Goed! Nu een woord met " + nodig().toUpperCase() + ".";
    teken();
  }

  function score() { return gebruikt.length * 10; }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    invoer.disabled = true;
    klad.textContent = "Tijd! Je ketting telt " + gebruikt.length + " woorden.";
    Speelhal.klaar({ score: score(), zetten: gebruikt.length, gewonnen: gebruikt.length >= 5, detail: gebruikt.length + " woorden" });
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.3rem system-ui;text-transform:lowercase";
    kop.textContent = laatste + " \u2192 " + nodig().toUpperCase() + "___";
    scherm.appendChild(kop);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje";
    knop.textContent = "Toevoegen";
    knop.disabled = klaar;
    knop.addEventListener("click", raad);
    scherm.appendChild(knop);
    var lijst = document.createElement("div");
    lijst.style.cssText = "font:600 .9rem system-ui;color:#0f9d58;text-align:center";
    lijst.textContent = gebruikt.join(" \u2192 ");
    scherm.appendChild(lijst);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
