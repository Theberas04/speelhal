// Rekenspel: reken de sommen goed uit en tik het juiste antwoord aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TYPE = "procentmix";
  var SOORT = "sprint";
  var AANTAL = 60;
  var geld = TYPE === "geld10" || TYPE === "geld100";

  var beginTijd, score, gedaan, goed, afgelopen, resterend, klok, wacht;
  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font-size:1.5rem;font-weight:700;text-align:center;margin:16px 0;color:#1f2937;";
  vlak.appendChild(vraagEl);
  var knoppenEl = document.createElement("div");
  knoppenEl.className = "grid";
  knoppenEl.style.gridTemplateColumns = "repeat(2, minmax(130px, 170px))";
  knoppenEl.style.gap = "12px";
  knoppenEl.style.justifyContent = "center";
  vlak.appendChild(knoppenEl);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function eur(c) { return (c / 100).toFixed(2).replace(".", ","); }

  function maakVraag() {
    if (TYPE === "procentvan") {
      var p = [10, 20, 25, 50, 5, 15, 40, 75][Math.floor(Math.random() * 8)];
      var basis = 20 * (1 + Math.floor(Math.random() * 20));
      return { vraag: "Wat is " + p + "% van " + basis + "?", antwoord: basis * p / 100 };
    }
    if (TYPE === "procentbij" || TYPE === "procentaf" || TYPE === "procentmix") {
      var p2 = [10, 20, 25, 50, 5][Math.floor(Math.random() * 5)];
      var bedrag = 20 * (1 + Math.floor(Math.random() * 10));
      var deel = bedrag * p2 / 100;
      var bij = TYPE === "procentmix" ? Math.random() < 0.5 : (TYPE === "procentbij");
      return { vraag: (bij ? "Verhoog " : "Verlaag ") + bedrag + " met " + p2 + "%", antwoord: bij ? bedrag + deel : bedrag - deel };
    }
    var lim = TYPE === "geld10" ? 1000 : 10000;
    var a = 25 * (1 + Math.floor(Math.random() * (lim / 50)));
    var b = 25 * (1 + Math.floor(Math.random() * (lim / 50)));
    if (a > lim - 25) a = lim - 25;
    if (b > lim - a) b = lim - a;
    return { vraag: "\u20ac" + eur(a) + " + \u20ac" + eur(b) + " = ?", antwoord: a + b };
  }

  function maakOpties(v) {
    var w = v.antwoord, set = [w], stap = v.geld ? [25, 50, 100, 10] : [1, 2, 5, 10];
    var poging = 0;
    while (set.length < 4 && poging < 80) {
      poging++;
      var d = stap[Math.floor(Math.random() * stap.length)];
      var kand = v.geld ? w + (Math.random() < 0.5 ? -1 : 1) * d : Math.round(w + (Math.random() < 0.5 ? -1 : 1) * d);
      if (kand <= 0 || set.indexOf(kand) >= 0) continue;
      set.push(kand);
    }
    var n = 1;
    while (set.length < 4) { set.push(w + n * (v.geld ? 25 : 3)); n++; }
    for (var i = set.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = set[i]; set[i] = set[j]; set[j] = t; }
    return set;
  }

  function toon(v) {
    vraagEl.textContent = v.vraag;
    knoppenEl.innerHTML = "";
    maakOpties(v).forEach(function (opt) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje";
      kn.style.cssText = "min-height:56px;font-size:1.15rem;font-weight:700;";
      kn.textContent = v.geld ? "\u20ac" + eur(opt) : String(opt);
      kn.addEventListener("click", function () { kies(kn, opt, v); });
      knoppenEl.appendChild(kn);
    });
  }
  function kies(kn, opt, v) {
    if (afgelopen || wacht) return;
    if (opt === v.antwoord) { goed++; score += 10; kn.style.background = "#cdebd6"; Speelhal.bezig(score); volgende(650); }
    else { kn.style.background = "#f6c9c9"; geefGoed(v); volgende(1100); }
  }
  function geefGoed(v) {
    var doel = v.geld ? "\u20ac" + eur(v.antwoord) : String(v.antwoord);
    Array.prototype.forEach.call(knoppenEl.children, function (b) { if (b.textContent === doel) b.style.background = "#cdebd6"; });
  }
  function volgende(ms) {
    wacht = true;
    setTimeout(function () {
      wacht = false;
      if (afgelopen) return;
      gedaan++;
      if (SOORT === "race" && gedaan >= AANTAL) return einde();
      nieuwe();
    }, ms);
  }
  function nieuwe() { if (afgelopen) return; toon(maakVraag()); }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    if (klok) clearInterval(klok);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: gedaan, gewonnen: true,
      detail: goed + " van " + gedaan + " sommen goed" });
  }
  function nieuw() {
    afgelopen = false; score = 0; gedaan = 0; goed = 0; wacht = false; beginTijd = Date.now();
    if (klok) clearInterval(klok);
    klok = null;
    Speelhal.bezig(0);
    if (SOORT === "sprint") {
      resterend = AANTAL;
      klad.textContent = "Zoveel sommen goed in " + AANTAL + " seconden.";
      klok = setInterval(function () { resterend--; if (resterend <= 0) einde(); }, 1000);
    } else {
      klad.textContent = "Los " + AANTAL + " sommen op, zo snel als je kunt.";
    }
    nieuwe();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
