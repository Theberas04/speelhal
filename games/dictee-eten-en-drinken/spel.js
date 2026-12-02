// Dictee: schrijf het woord goed over dat bij de omschrijving past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LIJST = [["chocolade", "een zoete lekkernij van cacao"], ["broccoli", "een groene groente die op kleine boompjes lijkt"], ["aardappel", "groeit onder de grond en wordt puree"], ["sinaasappel", "een oranje vrucht vol vitamine C"], ["mayonaise", "een witte saus die je bij patat eet"], ["yoghurt", "dikke zure melk die je met een lepel eet"], ["tomaat", "een rode ronde vrucht in de salade"], ["pindakaas", "een bruine smeerbare pasta van pinda's"]];
  var volg, huidig, goed, klaar, begin, resterend, tikker;
  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "text-align:center;font-size:1rem;margin:8px 0;min-height:1.4rem;max-width:360px;";
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocomplete = "off";
  invoer.setAttribute("autocorrect", "off");
  invoer.setAttribute("autocapitalize", "off");
  invoer.style.cssText = "font-size:1.2rem;padding:.6rem .8rem;border-radius:10px;border:1px solid #d7dbeb;width:260px;text-align:center;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein";
  knop.style.cssText = "aspect-ratio:auto;padding:.6rem 1.4rem;font-weight:700;margin-left:8px;";
  knop.textContent = "Klaar";
  var regel = document.createElement("div");
  regel.style.cssText = "display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:6px;";
  regel.appendChild(invoer);
  regel.appendChild(knop);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagVak);
  vlak.appendChild(regel);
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
    klad.textContent = "Je hebt 60 seconden. Schrijf het woord goed.";
    Speelhal.bezig(0);
    tikker = setInterval(function () {
      if (klaar) return;
      resterend--;
      if (resterend <= 0) eindig();
    }, 1000);
    toon();
  }

  function toon() {
    var item = volg[huidig % volg.length];
    vraagVak.textContent = "Wat is het woord? " + item[1];
    invoer.value = "";
    invoer.focus();
  }

  function controleer() {
    if (klaar) return;
    var item = volg[huidig % volg.length];
    var schoon = (invoer.value || "").trim().toLowerCase();
    if (schoon === item[0].toLowerCase()) {
      goed++; Speelhal.bezig(goed);
      klad.textContent = "Goed! " + goed + " woorden. Nog " + resterend + " seconden.";
    } else {
      klad.textContent = "Bijna. Het woord is " + item[0] + ".";
    }
    huidig++;
    toon();
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    if (tikker) clearInterval(tikker);
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, gewonnen: true,
      detail: goed + " woorden goed geschreven" });
  }

  knop.addEventListener("click", controleer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
