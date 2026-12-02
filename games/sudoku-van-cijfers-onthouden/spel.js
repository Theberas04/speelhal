// Sudoku van cijfers onthouden: onthoud een 3 bij 3 rooster en vul het daarna na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var roosterCijfers = [], invoer = [], cel = 0, klaar = false, fase = "toon";
  var kop = document.createElement("p"); kop.className = "vraag";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 64px)"; rooster.style.gap = "6px"; rooster.style.justifyContent = "center";
  var pad = document.createElement("div"); pad.className = "grid";
  pad.style.gridTemplateColumns = "repeat(5, 52px)"; pad.style.gap = "6px"; pad.style.justifyContent = "center"; pad.style.marginTop = "12px";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(pad);

  function nieuw() {
    roosterCijfers = []; invoer = []; cel = 0; klaar = false; fase = "toon";
    for (var i = 0; i < 9; i++) { roosterCijfers.push(1 + Math.floor(Math.random() * 9)); invoer.push(0); }
    Speelhal.bezig(0);
    kop.textContent = "Onthoud dit rooster...";
    tekenRooster(); tekenPad();
    setTimeout(function () { if (klaar) return; fase = "vul"; kop.textContent = "Vul de cijfers nu op de goede plek in."; tekenRooster(); }, 4500);
  }
  function tekenRooster() {
    rooster.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:64px;height:64px;font-size:1.6rem;font-weight:700;padding:0;";
      if (fase === "toon") b.textContent = roosterCijfers[i];
      else {
        b.textContent = invoer[i] ? invoer[i] : "";
        if (i === cel) b.style.background = "#ffe9a8";
      }
      (function (idx) { b.addEventListener("click", function () { if (fase === "vul" && !klaar) { cel = idx; tekenRooster(); } }); })(i);
      rooster.appendChild(b);
    }
  }
  function tekenPad() {
    pad.innerHTML = "";
    for (var d = 1; d <= 9; d++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:52px;height:52px;font-size:1.3rem;padding:0;"; b.textContent = d;
      (function (dd) { b.addEventListener("click", function () {
        if (fase !== "vul" || klaar) return;
        invoer[cel] = dd;
        if (cel < 8) cel++;
        Speelhal.bezig(Math.min(cel, 9));
        tekenRooster();
        if (invoer.every(function (x) { return x > 0; })) nakijken();
      }); })(d);
      pad.appendChild(b);
    }
  }
  function nakijken() {
    klaar = true;
    var goed = 0;
    for (var i = 0; i < 9; i++) if (invoer[i] === roosterCijfers[i]) goed++;
    Speelhal.klaar({ score: goed, zetten: 9, gewonnen: goed === 9,
      detail: goed + " van 9 cijfers goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
