// Woorden aanvullen: kies het woord uit balsporten dat op de lege plekken past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"patroon": "v _ e t _ a l", "opties": [[true, "voetbal"], [false, "basketbal"], [false, "volleybal"]]}, {"patroon": "t _ n n _ s", "opties": [[true, "tennis"], [false, "tafeltennis"], [false, "badminton"]]}, {"patroon": "b a s _ e t _ a l", "opties": [[true, "basketbal"], [false, "voetbal"], [false, "volleybal"]]}, {"patroon": "h a n d _ a l", "opties": [[true, "handbal"], [false, "honkbal"], [false, "korfbal"]]}, {"patroon": "k o _ f _ a l", "opties": [[true, "korfbal"], [false, "voetbal"], [false, "hockey"]]}, {"patroon": "h _ c k _ y", "opties": [[true, "hockey"], [false, "korfbal"], [false, "handbal"]]}];
  var n = 0, goed = 0;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var patroon = document.createElement("p");
  patroon.style.cssText = "font-size:1.7rem;font-weight:700;letter-spacing:6px;margin:10px 0;";
  vlak.appendChild(patroon);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(2, 150px)";
  grid.style.gap = "10px";
  vlak.appendChild(grid);

  function nieuw() { n = 0; goed = 0; Speelhal.bezig(0); teken(); }

  function teken() {
    if (n >= VRAGEN.length) { eindig(); return; }
    var v = VRAGEN[n];
    kop.textContent = "Woord " + (n + 1) + " van " + VRAGEN.length + ": wat hoort er op de lege plekken?";
    patroon.textContent = v.patroon;
    grid.innerHTML = "";
    v.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "height:52px;font-size:1rem;";
      b.textContent = o[1];
      b.addEventListener("click", function () { kies(o[0]); });
      grid.appendChild(b);
    });
  }

  function kies(goedOfFout) { if (goedOfFout) goed++; n++; Speelhal.bezig(goed * 100); teken(); }

  function eindig() {
    Speelhal.klaar({ score: goed * 100, gewonnen: goed >= VRAGEN.length - 1,
      detail: goed + " van " + VRAGEN.length + " goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
