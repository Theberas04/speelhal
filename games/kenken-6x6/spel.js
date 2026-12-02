// Kenken/Calcudoku: vul het rooster in; elke kooi heeft een som of product.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var oplossing, kooien, cel, invoer, gekozen, klaar;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + N + ", 46px)";
  grid.style.gap = "4px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);
  var cijfervak = document.createElement("p");
  vlak.appendChild(cijfervak);
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik een vak en dan een getal. Elk getal komt een keer per rij en kolom voor.";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function maakOplossing() {
    var basis = []; for (var i = 0; i < N; i++) basis.push(i + 1);
    basis = schud(basis);
    oplossing = [];
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) oplossing.push(basis[(c + r) % N]);
  }

  function buren(i) {
    var x = i % N, y = Math.floor(i / N), uit = [];
    if (x > 0) uit.push(i - 1); if (x < N - 1) uit.push(i + 1);
    if (y > 0) uit.push(i - N); if (y < N - 1) uit.push(i + N);
    return uit;
  }

  function maakKooien() {
    kooien = new Array(N * N).fill(-1);
    var labels = [], orde = schud(Array.apply(null, { length: N * N }).map(function (_, i) { return i; }));
    orde.forEach(function (start) {
      if (kooien[start] >= 0) return;
      var id = labels.length, leden = [start], doel = 1 + Math.floor(Math.random() * 3);
      kooien[start] = id;
      while (leden.length < doel) {
        var kans = [];
        leden.forEach(function (c) { buren(c).forEach(function (b) { if (kooien[b] < 0) kans.push(b); }); });
        if (!kans.length) break;
        var k = kans[Math.floor(Math.random() * kans.length)];
        kooien[k] = id; leden.push(k);
      }
      var som = 0, prod = 1;
      leden.forEach(function (c) { som += oplossing[c]; prod *= oplossing[c]; });
      var op = leden.length === 1 ? "" : (Math.random() < 0.5 ? "+" : "x");
      var doelw = leden.length === 1 ? oplossing[start] : (op === "+" ? som : prod);
      labels.push({ tekst: (op ? op : "") + doelw, leden: leden });
    });
    var celKooi = [];
    for (var c = 0; c < N * N; c++) celKooi.push(labels[kooien[c]]);
    return { labels: labels, cel: celKooi };
  }

  function nieuw() {
    maakOplossing();
    var res = maakKooien(); kooien = res.labels; cel = res.cel;
    invoer = new Array(N * N).fill(0);
    gekozen = -1; klaar = false;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    grid.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var kooi = cel[i];
      var eerste = kooi.leden[0] === i;
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:46px;height:46px;padding:0;font-size:1.2rem;font-weight:700;position:relative;" +
        "background:" + (i === gekozen ? "#dbeafe" : "#fff") + ";";
      if (eerste) b.innerHTML = '<span style="position:absolute;top:1px;left:3px;font-size:0.62rem;color:#888;font-weight:400;">' + kooi.tekst + "</span>";
      if (invoer[i]) b.appendChild(document.createTextNode(invoer[i]));
      (function (idx) { b.addEventListener("click", function () { gekozen = idx; teken(); }); })(i);
      grid.appendChild(b);
    }
    cijfervak.innerHTML = "";
    for (var c = 1; c <= N; c++) {
      var nb = document.createElement("button");
      nb.type = "button"; nb.className = "knopje"; nb.textContent = c;
      nb.style.cssText = "width:42px;height:42px;margin:2px;font-size:1.1rem;";
      (function (v) { nb.addEventListener("click", function () { plaats(v); }); })(c);
      cijfervak.appendChild(nb);
    }
    var w = document.createElement("button");
    w.type = "button"; w.className = "knopje"; w.textContent = "Wissen";
    w.style.cssText = "height:42px;margin:2px;";
    w.addEventListener("click", function () { if (gekozen >= 0) { invoer[gekozen] = 0; teken(); } });
    cijfervak.appendChild(w);
  }

  function plaats(v) {
    if (klaar || gekozen < 0) return;
    invoer[gekozen] = v;
    var open = invoer.filter(function (x) { return x; }).length;
    Speelhal.bezig(open);
    teken();
    if (open === N * N) {
      var goed = invoer.every(function (x, i) { return x === oplossing[i]; });
      if (goed) { klaar = true; Speelhal.klaar({ score: 1000, gewonnen: true, detail: "rooster klopt" }); }
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
