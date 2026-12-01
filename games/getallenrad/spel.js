
// Getallenrad: draai de binnenring tot alle sommen gelijk zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, DOEL = 10;
  var doek = document.createElement("canvas");
  doek.width = doek.height = 300;
  var stift = doek.getContext("2d");
  var buiten, binnen, rot, klaarVlag, draaien;
  var klad = document.createElement("p"); klad.className = "klad";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(2, 1fr)"; rij.style.gap = "8px";
  var sommen = document.createElement("p"); sommen.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(doek); vlak.appendChild(rij); vlak.appendChild(sommen);

  function nieuw() {
    buiten = []; binnen = [];
    for (var i = 0; i < N; i++) { var v = 1 + Math.floor(Math.random() * 8); buiten.push(v); binnen.push(DOEL - v); }
    rot = Math.floor(Math.random() * N);
    draaien = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function som(i) { return buiten[i] + binnen[(i + rot) % N]; }

  function klaarCheck() {
    for (var i = 0; i < N; i++) if (som(i) !== DOEL) return;
    klaarVlag = true;
    Speelhal.klaar({ score: draaien, zetten: draaien, gewonnen: true, detail: "uitgelijnd in " + draaien + " draaien" });
  }

  function draai(stap) {
    if (klaarVlag) return;
    rot = (rot + stap + N) % N;
    draaien++;
    Speelhal.bezig(draaien);
    teken();
    klaarCheck();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 300, 300);
    var cx = 150, cy = 150;
    for (var i = 0; i < N; i++) {
      var a = i / N * Math.PI * 2 - Math.PI / 2;
      var ox = cx + Math.cos(a) * 115, oy = cy + Math.sin(a) * 115;
      var ix = cx + Math.cos(a) * 60, iy = cy + Math.sin(a) * 60;
      stift.fillStyle = "#2563eb";
      stift.beginPath(); stift.arc(ox, oy, 18, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#fff"; stift.font = "16px sans-serif"; stift.textAlign = "center"; stift.textBaseline = "middle";
      stift.fillText(String(buiten[i]), ox, oy);
      var iv = binnen[(i + rot) % N];
      stift.fillStyle = "#e08b3b";
      stift.beginPath(); stift.arc(ix, iy, 16, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#1b1f2a";
      stift.fillText(String(iv), ix, iy);
    }
    stift.strokeStyle = "#d7deee"; stift.beginPath(); stift.arc(cx, cy, 60, 0, Math.PI * 2); stift.stroke();
    stift.beginPath(); stift.arc(cx, cy, 115, 0, Math.PI * 2); stift.stroke();
    rij.innerHTML = "";
    var b1 = document.createElement("button");
    b1.type = "button"; b1.className = "knopje klein"; b1.textContent = "Draai links";
    b1.addEventListener("click", function () { draai(-1); });
    var b2 = document.createElement("button");
    b2.type = "button"; b2.className = "knopje klein"; b2.textContent = "Draai rechts";
    b2.addEventListener("click", function () { draai(1); });
    rij.appendChild(b1); rij.appendChild(b2);
    var s = [];
    for (var i2 = 0; i2 < N; i2++) s.push(som(i2));
    klad.textContent = "Maak alle sommen gelijk aan " + DOEL + ". Draaien: " + draaien;
    sommen.textContent = "Sommen: " + s.join(" - ");
    if (klaarVlag) klad.textContent = "Alle sommen kloppen!";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
