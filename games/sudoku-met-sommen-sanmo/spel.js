// Sudoku met sommen: vul 1 tot 4 in; sommige vakjes tonen een som.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var oplossing, invoer, gegeven, gekozen, klaar;
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gridTemplateColumns = "repeat(4, 60px)";
  bord.style.gap = "4px";
  bord.style.justifyContent = "center";
  vlak.appendChild(bord);
  var klad = document.createElement("p");
  klad.className = "klein";
  vlak.appendChild(klad);
  var cijfervak = document.createElement("p");
  vlak.appendChild(cijfervak);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function maakOplossing() {
    var rijen = [[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];
    var kaart = schud([0,1,2,3]), kol = schud([0,1,2,3]);
    var banden = [[0,1],[2,3]]; var bm = schud(banden.slice());
    var binnen = schud([0,1]);
    oplossing = [];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
      var rr = bm[Math.floor(r / 2)][r % 2 === 0 ? binnen[0] : binnen[1]];
      var cc = kaart[c];
      oplossing.push(rijen[rr][cc]);
    }
  }

  function nieuw() {
    maakOplossing();
    invoer = new Array(16).fill(0); gegeven = new Array(16).fill(0);
    var kandi = schud(Array.apply(null, { length: 16 }).map(function (_, i) { return i; }));
    for (var i = 0; i < 6; i++) {
      var idx = kandi[i], v = oplossing[idx];
      gegeven[idx] = Math.random() < 0.4 && v >= 3 ? 2 : 1;
      invoer[idx] = v;
    }
    gekozen = -1; klaar = false;
    klad.textContent = "Elk getal (1 tot 4) een keer per rij, kolom en blok. Een som zoals 1+2 betekent 3.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    bord.innerHTML = "";
    for (var i = 0; i < 16; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      var dik = (Math.floor(i / 4) % 2 === 0 ? "" : "");
      b.style.cssText = "width:60px;height:60px;padding:2px;font-size:1.2rem;font-weight:700;" +
        "background:" + (gegeven[i] ? "#eef1f9" : (i === gekozen ? "#dbeafe" : "#fff")) + ";";
      if (gegeven[i] === 2) { var a = 1 + Math.floor(Math.random() * 0); b.innerHTML = "<span style='font-size:0.8rem'>" + (invoer[i] === 3 ? "1+2" : (invoer[i] === 4 ? "2+2" : ("1+" + (invoer[i] - 1)))) + "</span>"; }
      else b.textContent = invoer[i] || "";
      (function (idx) { b.addEventListener("click", function () { if (!gegeven[idx]) { gekozen = idx; teken(); } }); })(i);
      bord.appendChild(b);
    }
    cijfervak.innerHTML = "";
    for (var v = 1; v <= N; v++) {
      var nb = document.createElement("button");
      nb.type = "button"; nb.className = "knopje"; nb.textContent = v;
      nb.style.cssText = "width:42px;height:42px;margin:2px;font-size:1.1rem;";
      (function (val) { nb.addEventListener("click", function () {
        if (gekozen >= 0 && !klaar) { invoer[gekozen] = val; Speelhal.bezig(invoer.filter(function (x) { return x; }).length); teken(); proef(); }
      }); })(v);
      cijfervak.appendChild(nb);
    }
  }

  function proef() {
    if (invoer.indexOf(0) >= 0) return;
    if (invoer.every(function (x, i) { return x === oplossing[i]; })) { klaar = true; Speelhal.klaar({ score: 1000, gewonnen: true, detail: "sudoku klopt" }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
