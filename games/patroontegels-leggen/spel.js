// Patroontegels leggen: onthoud het gekleurde patroon en leg het daarna precies na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, KLEUREN = ["#e05353", "#4b7bec", "#0f9d58", "#f59e0b"];
  var patroon = [], invoer = [], gekozenKleur = KLEUREN[0], klaar = false, fase = "toon", zetten = 0;
  var kop = document.createElement("p"); kop.className = "vraag";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 70px)"; rooster.style.gap = "8px"; rooster.style.justifyContent = "center";
  var palet = document.createElement("div"); palet.className = "grid";
  palet.style.gridTemplateColumns = "repeat(4, 56px)"; palet.style.gap = "8px"; palet.style.justifyContent = "center"; palet.style.marginTop = "12px";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Nakijken"; knop.style.display = "none"; knop.style.marginTop = "12px";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(palet); vlak.appendChild(knop);

  function nieuw() {
    patroon = []; invoer = []; zetten = 0; klaar = false; fase = "toon";
    for (var i = 0; i < N * N; i++) patroon.push(KLEUREN[Math.floor(Math.random() * KLEUREN.length)]);
    invoer = patroon.map(function () { return null; });
    Speelhal.bezig(0);
    kop.textContent = "Onthoud het patroon...";
    tekenRooster(); tekenPalet(); knop.style.display = "none";
    setTimeout(function () { if (klaar) return; fase = "leg"; kop.textContent = "Leg het patroon nu na."; tekenRooster(); knop.style.display = "inline-block"; }, 3500);
  }
  function tekenRooster() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:70px;height:70px;border-radius:10px;padding:0;";
      var k = fase === "toon" ? patroon[i] : invoer[i];
      if (k) b.style.background = k;
      (function (idx) { b.addEventListener("click", function () {
        if (fase !== "leg" || klaar) return;
        invoer[idx] = gekozenKleur; zetten++;
        Speelhal.bezig(zetten);
        tekenRooster();
      }); })(i);
      rooster.appendChild(b);
    }
  }
  function tekenPalet() {
    palet.innerHTML = "";
    KLEUREN.forEach(function (k) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:56px;height:44px;border-radius:8px;padding:0;background:" + k + ";";
      b.addEventListener("click", function () { gekozenKleur = k; });
      palet.appendChild(b);
    });
  }
  knop.addEventListener("click", function () {
    if (klaar || fase !== "leg") return;
    if (invoer.indexOf(null) >= 0) { kop.textContent = "Vul eerst alle tegels in."; return; }
    klaar = true;
    var goed = 0;
    for (var i = 0; i < patroon.length; i++) if (invoer[i] === patroon[i]) goed++;
    Speelhal.klaar({ score: goed, zetten: zetten, gewonnen: goed === patroon.length,
      detail: goed + " van " + patroon.length + " tegels goed" });
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
