// Dobbelbingo: vul je kaart met de sommen van twee dobbelstenen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAXWORPEN = 18;
  var kaart, worpen, klaar, laatste;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gridTemplateColumns = "repeat(6, 48px)";
  bord.style.gap = "6px";
  bord.style.justifyContent = "center";
  vlak.appendChild(bord);
  var gooiKnop = document.createElement("button");
  gooiKnop.type = "button"; gooiKnop.className = "knopje"; gooiKnop.textContent = "Gooien";
  gooiKnop.addEventListener("click", gooi);
  vlak.appendChild(gooiKnop);

  function nieuw() { kaart = new Array(13).fill(false); kaart[0] = true; kaart[1] = true; worpen = 0; klaar = false; laatste = "-"; Speelhal.bezig(0); teken(); }

  function teken() {
    var aantal = 0; for (var i = 2; i <= 12; i++) if (kaart[i]) aantal++;
    kop.textContent = "Worp " + worpen + " van " + MAXWORPEN + " -- laatst " + laatste + " -- " + aantal + " van 11 vakjes vol.";
    bord.innerHTML = "";
    for (var n = 2; n <= 12; n++) {
      var d = document.createElement("div");
      d.style.cssText = "width:48px;height:48px;display:grid;place-items:center;border-radius:8px;font-weight:700;" +
        "background:" + (kaart[n] ? "#d7f5e0" : "#eef1f9") + ";";
      d.textContent = n;
      bord.appendChild(d);
    }
  }

  function gooi() {
    if (klaar) return;
    var a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
    laatste = a + b;
    kaart[laatste] = true;
    worpen++;
    var aantal = 0; for (var i = 2; i <= 12; i++) if (kaart[i]) aantal++;
    Speelhal.bezig(aantal * 10);
    teken();
    if (aantal === 11) { klaar = true; Speelhal.klaar({ score: 110, gewonnen: true, detail: "kaart vol in " + worpen + " worpen" }); }
    else if (worpen >= MAXWORPEN) { klaar = true; Speelhal.klaar({ score: aantal * 10, gewonnen: false, detail: aantal + " van 11 vakjes vol" }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
