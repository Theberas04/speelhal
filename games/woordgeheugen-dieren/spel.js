// Woordgeheugen: onthoud welke dieren je zag en tik ze daarna aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DIEREN = ["hond", "kat", "paard", "koe", "varken", "schaap", "konijn", "muis", "vos", "beer", "leeuw", "tijger"];
  var getoond = [], alle = [], gekozen = [], klaar = false, fase = "toon";
  var kop = document.createElement("p"); kop.className = "vraag";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, minmax(90px, 150px))";
  rooster.style.gap = "10px"; rooster.style.justifyContent = "center";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Nakijken"; knop.style.display = "none"; knop.style.marginTop = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(knop);

  function nieuw() {
    klaar = false; fase = "toon"; gekozen = []; knop.style.display = "none";
    var pool = DIEREN.slice();
    getoond = [];
    for (var i = 0; i < 6; i++) { var j = Math.floor(Math.random() * pool.length); getoond.push(pool.splice(j, 1)[0]); }
    alle = getoond.slice();
    while (alle.length < 12 && pool.length) { var j2 = Math.floor(Math.random() * pool.length); alle.push(pool.splice(j2, 1)[0]); }
    alle.sort(function () { return Math.random() - 0.5; });
    Speelhal.bezig(0);
    kop.textContent = "Onthoud deze dieren...";
    teken(true);
    setTimeout(function () {
      if (klaar) return;
      fase = "kies"; kop.textContent = "Tik de dieren aan die je zag.";
      teken(false); knop.style.display = "inline-block";
    }, 4000);
  }
  function teken(tonen) {
    rooster.innerHTML = "";
    alle.forEach(function (d, idx) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "16px"; b.style.fontSize = "1.1rem"; b.style.width = "100%"; b.textContent = d;
      if (!tonen && gekozen.indexOf(idx) >= 0) b.style.background = "#ffe9a8";
      if (fase === "kies") b.addEventListener("click", function () {
        if (gekozen.indexOf(idx) < 0) gekozen.push(idx);
        teken(false);
      });
      rooster.appendChild(b);
    });
  }
  knop.addEventListener("click", function () {
    if (klaar || fase !== "kies") return;
    klaar = true;
    var goed = 0;
    gekozen.forEach(function (idx) { if (getoond.indexOf(alle[idx]) >= 0) goed++; });
    var fout = gekozen.length - goed;
    Speelhal.klaar({ score: goed, zetten: gekozen.length, gewonnen: goed === 6 && fout === 0,
      detail: goed + " van 6 goed, " + fout + " fout" });
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
