// Quiz: buitenspelen — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["tikkertje", "verstoppertje", "knikkeren", "touwtjespringen", "hoelahoep", "badminton", "voetballen", "basketbal", "volleybal", "skelteren", "katapult", "huttenbouwen"], "beschrijving": {"tikkertje": "Eén kind is hem en probeert de anderen aan te tikken.", "verstoppertje": "Eén telt, de rest verstopt zich.", "knikkeren": "Met glazen bollen in een kuiltje mikken.", "touwtjespringen": "Springen over een touw dat ronddraait.", "hoelahoep": "Een grote ring om je middel laten tollen.", "badminton": "Met een shuttle over een net slaan.", "voetballen": "Met een bal proberen te scoren in een doel.", "basketbal": "De bal door een hoge ring gooien.", "volleybal": "De bal met je handen over een net slaan.", "skelteren": "Op een plank met wieltjes je afzetten.", "katapult": "Met een elastiek steentjes wegschieten.", "huttenbouwen": "Met takken een schuilplaats maken."}};

  var score = 0, i = 0, vergrendeld = false, vragen = [];
  var kop = maak("p", "klein", "");
  var vraag = maak("p", "", "");
  var opties = maak("div", "grid", "");
  opties.style.gridTemplateColumns = "repeat(2, 1fr)";
  opties.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(vraag); vlak.appendChild(opties);
  function bouwVragen() {
    return schud(D.woorden).slice(0, 10).map(function (w) {
      var rest = schud(D.woorden.filter(function (x) { return x !== w; })).slice(0, 3);
      var alle = schud([w].concat(rest));
      return { tekst: D.beschrijving[w], opties: alle, juist: alle.indexOf(w) };
    });
  }
  function nieuw() { score = 0; i = 0; vergrendeld = false; vragen = bouwVragen(); Speelhal.bezig(0); toon(); }
  function toon() {
    if (i >= vragen.length) return einde();
    var v = vragen[i];
    kop.textContent = "Vraag " + (i + 1) + " van " + vragen.length + "  \u00b7  score " + score;
    vraag.textContent = v.tekst;
    opties.innerHTML = "";
    v.opties.forEach(function (o, k) {
      var b = maak("button", "knopje", o); b.type = "button";
      b.addEventListener("click", function () {
        if (vergrendeld) return;
        vergrendeld = true;
        Array.prototype.forEach.call(opties.children, function (x) { x.disabled = true; });
        if (k === v.juist) { score += 10; Speelhal.bezig(score); b.style.background = "#bbf7d0"; }
        else { b.style.background = "#fecaca"; opties.children[v.juist].style.background = "#bbf7d0"; }
        setTimeout(function () { vergrendeld = false; i++; toon(); }, 500);
      });
      opties.appendChild(b);
    });
  }
  function einde() { Speelhal.klaar({ score: score, zetten: vragen.length, gewonnen: score >= 70, detail: score + " van " + vragen.length * 10 + " punten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
