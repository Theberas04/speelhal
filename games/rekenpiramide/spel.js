// Rekenpiramide: elk getal is de som van de twee eronder.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var oplossing, rijen, invoer, gekozen, klaar;
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:6px;";
  vlak.appendChild(bord);
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik een leeg vak en vul de som in. Elk getal is de som van de twee eronder.";
  vlak.appendChild(klad);
  var toetsen = document.createElement("p");
  vlak.appendChild(toetsen);

  function bouw() {
    oplossing = []; rijen = [];
    var onder = [];
    for (var i = 0; i < N; i++) onder.push(1 + Math.floor(Math.random() * 5));
    var alle = [onder];
    var huidig = onder;
    while (huidig.length > 1) {
      var volg = [];
      for (var j = 0; j < huidig.length - 1; j++) volg.push(huidig[j] + huidig[j + 1]);
      alle.push(volg); huidig = volg;
    }
    alle.reverse();
    var idx = 0;
    alle.forEach(function (rij) { rijen.push(rij.map(function (v) { var o = { v: v, i: idx++ }; oplossing.push(v); return o; })); });
  }

  function nieuw() { bouw(); invoer = oplossing.map(function () { return ""; }); for (var i = N * (N + 1) / 2 - N; i < oplossing.length; i++) invoer[i] = String(oplossing[i]); gekozen = -1; klaar = false; Speelhal.bezig(0); teken(); }

  function teken() {
    bord.innerHTML = "";
    rijen.forEach(function (rij) {
      var r = document.createElement("div");
      r.style.cssText = "display:flex;gap:6px;";
      rij.forEach(function (cel) {
        var gegeven = cel.i >= oplossing.length - N;
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:52px;height:46px;padding:0;font-size:1.1rem;font-weight:700;background:" +
          (gegeven ? "#eef1f9" : (cel.i === gekozen ? "#dbeafe" : "#fff")) + ";";
        b.textContent = invoer[cel.i] || "";
        (function (idx) { b.addEventListener("click", function () { if (!gegeven) { gekozen = idx; teken(); } }); })(cel.i);
        r.appendChild(b);
      });
      bord.appendChild(r);
    });
    toetsen.innerHTML = "";
    for (var d = 0; d <= 9; d++) {
      var nb = document.createElement("button");
      nb.type = "button"; nb.className = "knopje"; nb.textContent = d;
      nb.style.cssText = "width:40px;height:40px;margin:2px;font-size:1rem;";
      (function (cijfer) { nb.addEventListener("click", function () {
        if (gekozen >= 0 && !klaar) { invoer[gekozen] = (invoer[gekozen] + cijfer).slice(-2); teken(); proef(); }
      }); })(d);
      toetsen.appendChild(nb);
    }
    var wis = document.createElement("button");
    wis.type = "button"; wis.className = "knopje"; wis.textContent = "Wis";
    wis.style.cssText = "height:40px;margin:2px;";
    wis.addEventListener("click", function () { if (gekozen >= 0) { invoer[gekozen] = ""; teken(); } });
    toetsen.appendChild(wis);
  }

  function proef() {
    if (invoer.some(function (x) { return x === ""; })) return;
    var goed = invoer.every(function (x, i) { return Number(x) === oplossing[i]; });
    if (goed) { klaar = true; Speelhal.klaar({ score: 1000, gewonnen: true, detail: "piramide klopt" }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
