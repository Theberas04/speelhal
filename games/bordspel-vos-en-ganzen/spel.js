(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ganzen, vos, gekozen, klaar, begintijd, zetten;

  var klad = document.createElement("p");
  klad.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, minmax(72px, 96px))";
  rooster.style.gap = "8px";
  vlak.appendChild(kop());
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function kop() {
    var h = document.createElement("h2");
    h.style.cssText = "font-size:1.05rem;margin:.2rem 0;max-width:520px;text-align:center;";
    h.textContent = "Jij bestuurt de ganzen (\u25b2), de \u25c6 is de vos. Zet de vos klem!";
    return h;
  }

  function x(i) { return i % 3; }
  function y(i) { return Math.floor(i / 3); }
  function orth(i) {
    var uit = [], xi = x(i), yi = y(i);
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var nx = xi + d[0], ny = yi + d[1];
      if (nx >= 0 && ny >= 0 && nx < 3 && ny < 3) uit.push(ny * 3 + nx);
    });
    return uit;
  }

  function nieuw() {
    ganzen = [0, 1, 2];
    vos = 7;
    gekozen = -1; klaar = false; begintijd = Date.now(); zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function vrij(i) { return i !== vos && ganzen.indexOf(i) < 0; }

  function ganzenZetten(i) {
    var uit = [], xi = x(i), yi = y(i);
    [[1, 0], [-1, 0], [0, 1]].forEach(function (d) {
      var nx = xi + d[0], ny = yi + d[1];
      if (nx >= 0 && ny >= 0 && nx < 3 && ny < 3) uit.push(ny * 3 + nx);
    });
    return uit;
  }

  function klik(i) {
    if (klaar) return;
    if (gekozen < 0) {
      if (ganzen.indexOf(i) >= 0) { gekozen = i; teken(); }
      return;
    }
    if (ganzen.indexOf(i) >= 0) { gekozen = i; teken(); return; }
    if (vrij(i) && ganzenZetten(gekozen).indexOf(i) >= 0) {
      ganzen[ganzen.indexOf(gekozen)] = i;
      gekozen = -1; zetten++;
      naZet();
    }
  }

  function naZet() {
    teken();
    if (!heeftVosZet()) return einde(true, "de vos kan nergens meer heen");
    beurtVos();
  }

  function vosZetten() {
    var uit = [];
    orth(vos).forEach(function (n) {
      if (vrij(n)) uit.push({ naar: n, vang: -1 });
      else if (ganzen.indexOf(n) >= 0) {
        var dx = x(n) - x(vos), dy = y(n) - y(vos);
        var nx = x(n) + dx, ny = y(n) + dy;
        if (nx >= 0 && ny >= 0 && nx < 3 && ny < 3) {
          var v = ny * 3 + nx;
          if (vrij(v)) uit.push({ naar: v, vang: n });
        }
      }
    });
    return uit;
  }

  function heeftVosZet() { return vosZetten().length > 0; }

  function beurtVos() {
    if (klaar) return;
    var zetten2 = vosZetten();
    if (!zetten2.length) return einde(true, "de vos zit klem");
    var vangst = zetten2.filter(function (z) { return z.vang >= 0; });
    var keuze;
    if (vangst.length) keuze = vangst[0];
    else {
      var dichtst = null, beste = 999;
      zetten2.forEach(function (z) {
        ganzen.forEach(function (g) {
          var dd = Math.abs(x(z.naar) - x(g)) + Math.abs(y(z.naar) - y(g));
          if (dd < beste) { beste = dd; dichtst = z; }
        });
      });
      keuze = dichtst || zetten2[0];
    }
    if (keuze.vang >= 0) ganzen.splice(ganzen.indexOf(keuze.vang), 1);
    vos = keuze.naar;
    teken();
    if (!ganzen.length) return einde(false, "de vos ving alle ganzen");
    if (!ganzenKunnen()) return einde(false, "je ganzen kunnen niet meer");
    beurtSpeler();
  }

  function ganzenKunnen() {
    for (var i = 0; i < ganzen.length; i++) {
      var z = ganzenZetten(ganzen[i]);
      for (var j = 0; j < z.length; j++) if (vrij(z[j])) return true;
    }
    return false;
  }

  function beurtSpeler() {
    teken();
  }

  function einde(win, detail) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: win ? Math.max(0, 100 - zetten) : Math.max(0, (3 - ganzen.length) * 10),
      tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: win, detail: detail
    });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:72px;font-size:1.7rem;font-weight:700;";
      if (i === gekozen) b.style.background = "#fde9c9";
      if (i === vos) b.textContent = "\u25c6";
      else if (ganzen.indexOf(i) >= 0) b.textContent = "\u25b2";
      b.addEventListener("click", (function (k) { return function () { klik(k); }; })(i));
      rooster.appendChild(b);
    }
    klad.textContent = klaar ? "" : "Ganzen over: " + ganzen.length + ". Tik een gans en daarna een leeg vak.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
