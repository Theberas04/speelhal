// Puzzel met tandwielen: elk raakvlak moet tegengesteld draaien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var staat, begin, klaarVlag, zetten;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(4,86px);gap:8px;margin:0 auto;width:max-content;";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(klad);

  function buren(i) {
    var x = i % N, y = Math.floor(i / N), uit = [];
    if (x > 0) uit.push(i - 1);
    if (x < N - 1) uit.push(i + 1);
    if (y > 0) uit.push(i - N);
    if (y < N - 1) uit.push(i + N);
    return uit;
  }

  function opgelost() { for (var i = 0; i < N * N; i++) { var b = buren(i); for (var k = 0; k < b.length; k++) if (staat[i] === staat[b[k]]) return false; } return true; }

  function nieuw() {
    staat = []; for (var i = 0; i < N * N; i++) staat.push(Math.random() < 0.5 ? 0 : 1);
    var veilig = 0;
    while (opgelost() && veilig < 50) { veilig++; for (var j = 0; j < N * N; j++) staat[j] = Math.random() < 0.5 ? 0 : 1; }
    begin = Date.now(); klaarVlag = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaarVlag) return;
    staat[i] = 1 - staat[i];
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (opgelost()) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "tandwielen in het gelid" }); }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "position:relative;width:86px;height:86px;border-radius:50%;background:#eef1f9;border:2px solid #c4cde0;";
      var sp = document.createElement("div");
      sp.style.cssText = "position:absolute;left:50%;top:50%;width:24px;height:4px;background:" +
        (staat[i] ? "#0f9d58" : "#c0272d") + ";transform-origin:center;transform:translate(-50%,-50%) rotate(" +
        (staat[i] ? 0 : 90) + "deg);border-radius:2px;";
      b.appendChild(sp);
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      rooster.appendChild(b);
    }
    klad.textContent = "Klik een tandwiel om de draairichting om te keren. Twee tandwielen die raken draaien altijd tegengesteld. Gezet: " + zetten + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
