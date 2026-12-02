// Kaarten tellen: onthoud hoeveel kaarten er even te zien waren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 5, ronde = 0, aantal = 0, goed = 0, klaar = false, fase = "toon";
  var doek = document.createElement("canvas"); doek.width = 320; doek.height = 180;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;";
  var ctx = doek.getContext("2d");
  var kop = document.createElement("p"); kop.className = "vraag";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(110px, 180px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(doek); vlak.appendChild(kop); vlak.appendChild(box);

  function kaart(x, y) {
    ctx.fillStyle = "#4b7bec"; ctx.beginPath();
    var r = 8; ctx.moveTo(x + r, y); ctx.arcTo(x + 50, y, x + 50, y + 44, r);
    ctx.arcTo(x + 50, y + 44, x, y + 44, r); ctx.arcTo(x, y + 44, x, y, r); ctx.arcTo(x, y, x + 50, y, r); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.fillRect(x + 12, y + 12, 26, 4); ctx.fillRect(x + 12, y + 20, 26, 4);
  }
  function toonKaarten(n) {
    ctx.clearRect(0, 0, 320, 180);
    var per = 4;
    for (var i = 0; i < n; i++) {
      var kol = i % per, rij = Math.floor(i / per);
      kaart(20 + kol * 74, 22 + rij * 66);
    }
  }
  function nieuw() { ronde = 0; goed = 0; klaar = false; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (ronde >= RONDES) return einde();
    fase = "toon"; box.innerHTML = "";
    aantal = 3 + Math.floor(Math.random() * 7);
    kop.textContent = "Onthoud hoeveel kaarten er liggen...";
    toonKaarten(aantal);
    setTimeout(function () { if (klaar) return; fase = "kies"; vraag(); }, 1800);
  }
  function vraag() {
    kop.textContent = "Hoeveel kaarten lagen er?";
    var opties = [aantal];
    while (opties.length < 4) { var d = aantal + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3)); if (d > 0 && opties.indexOf(d) < 0) opties.push(d); }
    opties.sort(function () { return Math.random() - 0.5; });
    box.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.fontSize = "1.3rem"; b.style.padding = "16px"; b.textContent = o;
      b.addEventListener("click", function () {
        if (klaar || fase !== "kies") return;
        if (o === aantal) goed++;
        ronde++; Speelhal.bezig(goed); volgende();
      });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, zetten: RONDES, gewonnen: goed >= 4,
    detail: goed + " van " + RONDES + " goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
