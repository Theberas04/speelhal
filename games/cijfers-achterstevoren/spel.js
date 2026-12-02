// Cijfers achterstevoren: onthoud de reeks en tik hem omgekeerd in.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var reeks = [], teTikken = [], invoer = 0, niveau = 0, fase = "kijk", afgelopen = false, timer = null;

  var scherm = document.createElement("div");
  scherm.style.cssText = "font-size:1.8rem;font-weight:700;letter-spacing:.3rem;min-height:2.4rem;text-align:center;";
  vlak.appendChild(scherm);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var pad = document.createElement("div");
  pad.className = "grid";
  pad.style.gridTemplateColumns = "repeat(3, 70px)";
  pad.style.gap = "8px";
  vlak.appendChild(pad);

  for (var d = 1; d <= 9; d++) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "knopje";
    b.textContent = String(d);
    b.style.cssText = "width:70px;height:70px;font-size:1.5rem;border-radius:12px;";
    (function (cijfer) { b.addEventListener("click", function () { klik(cijfer); }); })(d);
    pad.appendChild(b);
  }

  function nieuw() {
    reeks = []; invoer = 0; niveau = 0; afgelopen = false;
    if (timer) { clearTimeout(timer); timer = null; }
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    niveau += 1;
    invoer = 0;
    reeks.push(1 + Math.floor(Math.random() * 9));
    teTikken = reeks.slice().reverse();
    toon();
  }

  function toon() {
    fase = "kijk";
    scherm.textContent = reeks.join(" ");
    regel.textContent = "Onthoud de reeks, straks achterstevoren!";
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      scherm.textContent = "? ? ?";
      fase = "doe";
      regel.textContent = "Tik achterstevoren: 0 van " + teTikken.length + ".";
    }, 900 + reeks.length * 250);
  }

  function klik(cijfer) {
    if (afgelopen || fase !== "doe") return;
    if (cijfer !== teTikken[invoer]) {
      afgelopen = true;
      Speelhal.klaar({ score: Math.max(0, niveau - 1), tijdMs: null, gewonnen: false,
        detail: "reeksen tot lengte " + (niveau - 1) + " gehaald" });
      regel.textContent = "Mis! Je kwam tot lengte " + (niveau - 1) + ".";
      scherm.textContent = "klaar";
      return;
    }
    invoer += 1;
    scherm.textContent = teTikken.slice(0, invoer).join(" ") + " ?";
    regel.textContent = "Tik achterstevoren: " + invoer + " van " + teTikken.length + ".";
    Speelhal.bezig(invoer);
    if (invoer === teTikken.length) {
      fase = "kijk";
      Speelhal.bezig(niveau);
      scherm.textContent = "Goed!";
      if (timer) clearTimeout(timer);
      timer = setTimeout(volgende, 800);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
