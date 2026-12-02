// Vermenigvuldigingsbingo: streep de juiste uitkomsten af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var kaart, afgestreept, somTekst, beurten, klaar, begin;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:420px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var som = document.createElement("p");
  som.style.cssText = "margin:0;font-size:1.8rem;font-weight:700;";
  kader.appendChild(som);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 1fr)";
  rooster.style.width = "100%"; rooster.style.gap = "5px";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function maakKaart() {
    var waarden = [], gebruikt = {};
    while (waarden.length < N * N) {
      var a = 2 + Math.floor(Math.random() * 8);
      var b = 2 + Math.floor(Math.random() * 8);
      var v = a * b;
      waarden.push(v);
    }
    return waarden;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var d = document.createElement("div");
      d.className = "knopje";
      d.style.cssText = "display:grid;place-items:center;font-weight:700;font-size:1.1rem;min-height:48px;cursor:pointer;" +
        "background:" + (afgestreept[i] ? "#d7f5e3" : "#fff") + ";border:1px solid #e6e8f0;border-radius:10px;" +
        "text-decoration:" + (afgestreept[i] ? "line-through" : "none") + ";";
      d.textContent = kaart[i];
      (function (index) {
        d.addEventListener("click", function () { klik(index); });
      })(i);
      rooster.appendChild(d);
    }
  }
  function nieuweSom() {
    // kies een nog niet afgestreept vakje en maak de som die erbij past
    var vrij = [];
    for (var i = 0; i < N * N; i++) if (!afgestreept[i]) vrij.push(i);
    if (!vrij.length) return;
    var doel = kaart[vrij[Math.floor(Math.random() * vrij.length)]];
    var factoren = null;
    for (var a = 1; a <= 9 && !factoren; a++) for (var b = 1; b <= 9; b++) if (a * b === doel) { factoren = [a, b]; break; }
    if (!factoren) factoren = [doel, 1];
    somTekst = doel;
    som.textContent = factoren[0] + " × " + factoren[1] + " = ?";
  }
  function lijnVol() {
    var i, j;
    for (i = 0; i < N; i++) {
      var rij = true, kol = true;
      for (j = 0; j < N; j++) { if (!afgestreept[i * N + j]) rij = false; if (!afgestreept[j * N + i]) kol = false; }
      if (rij || kol) return true;
    }
    return false;
  }
  function klik(i) {
    if (klaar || afgestreept[i]) return;
    if (kaart[i] !== somTekst) { tussen.textContent = "Dat is niet de uitkomst van deze som."; return; }
    afgestreept[i] = true;
    beurten++;
    Speelhal.bezig(beurten);
    if (lijnVol()) return einde(true);
    teken(); tussen.textContent = "Goed, gestreept!"; nieuweSom();
  }
  function nieuw() {
    kaart = maakKaart(); afgestreept = new Array(N * N).fill(false);
    beurten = 0; klaar = false; begin = Date.now();
    tussen.textContent = "Streep de uitkomst van elke som af. Een volle rij of kolom is bingo.";
    Speelhal.bezig(0); teken(); nieuweSom();
  }
  function einde(gewonnen) {
    klaar = true;
    som.textContent = "Bingo!";
    tussen.textContent = "Kaart vol in " + beurten + " strepen.";
    Speelhal.klaar({ score: beurten, tijdMs: Date.now() - begin, zetten: beurten, gewonnen: gewonnen, detail: "bingo na " + beurten + " strepen" });
  }

  window.spelOpnieuw = nieuw; nieuw();
})();