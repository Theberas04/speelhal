// Mijnenveger: 10 bij 10 met 15 mijnen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 10, H = 10, MIJNEN = 15;
  var mijnen, open, vlag, klaar, begonnen, beginTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 40px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Links klikken opent, rechts klikken zet een vlag. De klok loopt bij de eerste klik.";
  vlak.appendChild(klad);

  var KLEUR = ["", "#2563eb", "#0f9d58", "#c0272d", "#7c3aed", "#b45309", "#0e7490", "#111827", "#6b7280"];

  function nieuw() {
    mijnen = new Array(B * H).fill(false);
    open = new Array(B * H).fill(false);
    vlag = new Array(B * H).fill(false);
    klaar = false; begonnen = false; beginTijd = 0; klad.textContent = "";
    var gelegd = 0;
    while (gelegd < MIJNEN) {
      var i = Math.floor(Math.random() * B * H);
      if (!mijnen[i]) { mijnen[i] = true; gelegd++; }
    }
    Speelhal.bezig(0);
    teken();
  }

  function buren(i) {
    var x = i % B, y = Math.floor(i / B), uit = [];
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      var nx = x + dx, ny = y + dy;
      if ((dx || dy) && nx >= 0 && ny >= 0 && nx < B && ny < H) uit.push(ny * B + nx);
    }
    return uit;
  }
  function aantal(i) { return buren(i).filter(function (j) { return mijnen[j]; }).length; }

  function openVak(i) {
    if (klaar || open[i] || vlag[i]) return;
    if (!begonnen) { begonnen = true; beginTijd = Date.now(); }
    open[i] = true;
    if (mijnen[i]) { klaar = true; teken(true); return eindig(false); }
    if (!aantal(i)) buren(i).forEach(openVak);
    teken();
    if (open.filter(Boolean).length === B * H - MIJNEN) eindig(true);
  }

  function eindig(gewonnen) {
    klaar = true;
    if (gewonnen) open = open.map(function (o, i) { return o || !mijnen[i]; });
    teken();
    Speelhal.klaar({
      score: gewonnen ? Math.max(0, 600 - Math.round((Date.now() - beginTijd) / 1000)) : 0,
      tijdMs: begonnen ? Date.now() - beginTijd : 0,
      gewonnen: gewonnen,
      detail: gewonnen ? "alle veilige vakjes open" : "op een mijn"
    });
  }

  function teken(alles) {
    rooster.innerHTML = "";
    for (var i = 0; i < B * H; i++) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:40px;height:40px;font-weight:700;font-size:1rem;border-radius:7px;" +
        "background:" + (open[i] || alles ? "#fff" : "#eef1f9") + ";";
      if (open[i]) {
        var n = aantal(i);
        vak.textContent = mijnen[i] ? "\U0001F4A3" : (n || "");
        if (!mijnen[i] && n) vak.style.color = KLEUR[n];
      } else if (vlag[i]) {
        vak.textContent = "\U0001F6A9";
      }
      (function (index) {
        vak.addEventListener("click", function () { openVak(index); });
        vak.addEventListener("contextmenu", function (e) {
          e.preventDefault();
          if (klaar || open[index]) return;
          vlag[index] = !vlag[index];
          teken();
        });
      })(i);
      rooster.appendChild(vak);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
