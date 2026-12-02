// Kruiswoordpuzzel: vul de woorden in die elkaar kruisen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 6, H = 6;
  var INVULLEN = [[0, 1, "K", 1], [0, 2, "O", 1], [0, 3, "E", 1], [0, 4, "K", 1], [2, 1, "F", 2], [2, 2, "R", 2], [2, 3, "U", 2], [2, 4, "I", 2], [2, 5, "T", 2], [4, 1, "I", 3], [4, 2, "J", 3], [4, 3, "S", 3], [0, 1, "K", 4], [1, 1, "O", 4], [2, 1, "F", 4], [3, 1, "F", 4], [4, 1, "I", 4], [5, 1, "E", 4]];
  var WOORDEN = [["h", 1, "lekkernij bij de koffie"], ["h", 2, "gezond, met vitamine C"], ["h", 3, "koud en zoet nagerecht"], ["v", 4, "warm drankje, 's ochtends"]];
  var cellen, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gap = "3px";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 46px)";
  var lijst = document.createElement("div");
  lijst.style.cssText = "max-width:340px;margin-top:10px;font-size:.9rem;";
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Vul de vakjes in. Tik een vakje en typ een letter.";
  vlak.appendChild(rooster);
  vlak.appendChild(klad);
  vlak.appendChild(lijst);

  function nieuw() {
    cellen = {};
    INVULLEN.forEach(function (v) { cellen[v[0] + "," + v[1]] = { opl: v[2], nummer: v[3] }; });
    klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < H; r++) {
      for (var c = 0; c < B; c++) {
        var vak = cellen[r + "," + c];
        if (!vak) {
          var leeg = document.createElement("div");
          leeg.style.cssText = "width:46px;height:46px;";
          rooster.appendChild(leeg);
        } else {
          var doos = document.createElement("div");
          doos.style.cssText = "position:relative;width:46px;height:46px;";
          var inp = document.createElement("input");
          inp.type = "text";
          inp.maxLength = 1;
          inp.dataset.rij = r; inp.dataset.kol = c;
          inp.style.cssText = "width:46px;height:46px;text-align:center;font-size:1.4rem;font-weight:700;" +
            "text-transform:uppercase;border:1px solid #d7dbeb;border-radius:6px;padding:0;";
          inp.addEventListener("input", function (e) { vul(e.target); });
          inp.addEventListener("keydown", function (e) { alsEnter(e); });
          var nr = document.createElement("span");
          nr.textContent = vak.nummer;
          nr.style.cssText = "position:absolute;top:1px;left:3px;font-size:.6rem;color:#6b7280;";
          doos.appendChild(nr);
          doos.appendChild(inp);
          rooster.appendChild(doos);
        }
      }
    }
    lijst.innerHTML = "";
    WOORDEN.forEach(function (w) {
      var p = document.createElement("p");
      p.style.cssText = "margin:.15rem 0;";
      p.textContent = (w[0] === "h" ? "Horizontaal" : "Verticaal") + " " + w[1] + ": " + w[2];
      lijst.appendChild(p);
    });
    var inputs = rooster.querySelectorAll("input");
    if (inputs.length) inputs[0].focus();
  }

  function alsEnter(e) {
    if (e.key !== "Enter") return;
    var inputs = Array.prototype.slice.call(rooster.querySelectorAll("input"));
    var i = inputs.indexOf(e.target);
    if (i >= 0 && i + 1 < inputs.length) inputs[i + 1].focus();
  }

  function vul(inp) {
    var inputs = Array.prototype.slice.call(rooster.querySelectorAll("input"));
    var i = inputs.indexOf(inp);
    var allesGoed = true;
    inputs.forEach(function (x) {
      var vak = cellen[x.dataset.rij + "," + x.dataset.kol];
      if (!x.value) { x.style.background = "#fff"; allesGoed = false; }
      else if (x.value.toLowerCase() === vak.opl.toLowerCase()) x.style.background = "#d1fae5";
      else { x.style.background = "#f3d6d8"; allesGoed = false; }
    });
    if (allesGoed && inputs.length) eindig();
    else if (i >= 0 && i + 1 < inputs.length && inp.value) inputs[i + 1].focus();
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    klad.textContent = "Klaar!";
    Speelhal.klaar({ score: Math.max(0, 300 - Math.round((Date.now() - begin) / 1000)),
      tijdMs: Date.now() - begin, gewonnen: true, detail: "kruiswoord ingevuld" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
