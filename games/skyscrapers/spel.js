// Skyscrapers: zet gebouwen zo neer dat de randgetallen kloppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var oplossing, invoer, gekozen, klaar;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + (N + 2) + ", 46px)";
  grid.style.gap = "3px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);
  var cijfervak = document.createElement("p");
  vlak.appendChild(cijfervak);
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Randgetallen: zoveel gebouwen zie je vanaf die kant. Vul 1 tot " + N + " in elke rij en kolom.";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function maakOplossing() {
    var basis = []; for (var i = 0; i < N; i++) basis.push(i + 1);
    basis = schud(basis);
    oplossing = [];
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) oplossing.push(basis[(c + r) % N]);
  }

  function zicht(lijn) { var m = 0, n = 0; lijn.forEach(function (v) { if (v > m) { m = v; n++; } }); return n; }
  function rij(r) { var a = []; for (var c = 0; c < N; c++) a.push(oplossing[r * N + c]); return a; }
  function kol(c) { var a = []; for (var r = 0; r < N; r++) a.push(oplossing[r * N + c]); return a; }

  function nieuw() { maakOplossing(); invoer = new Array(N * N).fill(0); gekozen = -1; klaar = false; Speelhal.bezig(0); teken(); }

  function teken() {
    var boven = [], onder = [], links = [], rechts = [];
    for (var c = 0; c < N; c++) { boven.push(zicht(kol(c))); onder.push(zicht(kol(c).slice().reverse())); }
    for (var r = 0; r < N; r++) { links.push(zicht(rij(r))); rechts.push(zicht(rij(r).slice().reverse())); }
    grid.innerHTML = "";
    function clue(t) { var d = document.createElement("div"); d.style.cssText = "width:46px;height:46px;display:grid;place-items:center;font-weight:700;color:#888;font-size:0.9rem;"; d.textContent = t; return d; }
    function leeg() { var d = document.createElement("div"); return d; }
    grid.appendChild(leeg()); for (var c2 = 0; c2 < N; c2++) grid.appendChild(clue(boven[c2])); grid.appendChild(leeg());
    for (var r2 = 0; r2 < N; r2++) {
      grid.appendChild(clue(links[r2]));
      for (var c3 = 0; c3 < N; c3++) {
        var i = r2 * N + c3;
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:46px;height:46px;padding:0;font-size:1.2rem;font-weight:700;" +
          "background:" + (i === gekozen ? "#dbeafe" : "#fff") + ";";
        b.textContent = invoer[i] || "";
        (function (idx) { b.addEventListener("click", function () { gekozen = idx; teken(); }); })(i);
        grid.appendChild(b);
      }
      grid.appendChild(clue(rechts[r2]));
    }
    grid.appendChild(leeg()); for (var c4 = 0; c4 < N; c4++) grid.appendChild(clue(onder[c4])); grid.appendChild(leeg());
    cijfervak.innerHTML = "";
    for (var v = 1; v <= N; v++) {
      var nb = document.createElement("button");
      nb.type = "button"; nb.className = "knopje"; nb.textContent = v;
      nb.style.cssText = "width:42px;height:42px;margin:2px;font-size:1.1rem;";
      (function (val) { nb.addEventListener("click", function () { if (gekozen >= 0 && !klaar) { invoer[gekozen] = val; Speelhal.bezig(invoer.filter(function (x) { return x; }).length); teken(); proef(); } }); })(v);
      cijfervak.appendChild(nb);
    }
    var w = document.createElement("button");
    w.type = "button"; w.className = "knopje"; w.textContent = "Wissen";
    w.style.cssText = "height:42px;margin:2px;";
    w.addEventListener("click", function () { if (gekozen >= 0) { invoer[gekozen] = 0; teken(); } });
    cijfervak.appendChild(w);
  }

  function proef() {
    if (invoer.indexOf(0) >= 0) return;
    if (invoer.every(function (x, i) { return x === oplossing[i]; })) { klaar = true; Speelhal.klaar({ score: 1000, gewonnen: true, detail: "alle randgetallen kloppen" }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
