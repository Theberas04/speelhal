// Quiz: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["piano", "gitaar", "viool", "trompet", "dwarsfluit", "drumstel", "harp", "cello", "saxofoon", "klarinet", "accordeon", "banjo", "orgel", "xylofoon", "triangel", "tuba"], "beschrijving": {"piano": "Toetsen in zwart en wit; hamertjes raken de snaren.", "gitaar": "Zes snaren op een houten klankkast.", "viool": "Klein strijkinstrument dat je onder je kin houdt.", "trompet": "Koperen blaasinstrument met drie ventielen.", "dwarsfluit": "Lange zilveren buis waar je over blaast.", "drumstel": "Trommels en bekkens waar je op slaat.", "harp": "Grote driehoek vol snaren om te tokkelen.", "cello": "Grote viool die je zittend tussen je knieën speelt.", "saxofoon": "Koperen blaasinstrument met één rietje.", "klarinet": "Zwarte houten buis met een rietje.", "accordeon": "Met een balg die je duwt en trekt.", "banjo": "Rond snaarinstrument met een vel.", "orgel": "Pijpen die je met toetsen en pedalen bespeelt.", "xylofoon": "Houten staafjes waar je met stokjes op slaat.", "triangel": "Driehoekig metalen staafje dat je aantikt.", "tuba": "Grootste koperen blaasinstrument met laag geluid."}};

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
