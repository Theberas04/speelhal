// Bekerspel: de bekers schuiven door elkaar; houd het bekertje met de bal in de gaten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PLEK = 3, BREED = 96, TUSSEN = 14;
  var bekers, sloten, bal, ronde, score, klaar, bezig, begin, token = 0;
  var bak = document.createElement("div");
  bak.style.cssText = "position:relative;width:" + (PLEK * BREED + (PLEK - 1) * TUSSEN) + "px;height:120px;margin:0 auto;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(bak); vlak.appendChild(uitleg);

  function rand(n) { return Math.floor(Math.random() * n); }

  function maakBeker(i) {
    var b = document.createElement("div");
    b.style.cssText = "position:absolute;bottom:0;width:" + BREED + "px;height:100px;transition:left .35s ease;" +
      "background:linear-gradient(180deg,#2563eb,#1e40af);border-radius:8px 8px 16px 16px;cursor:pointer;" +
      "display:grid;place-items:end center;color:#fff;font-weight:700;padding-bottom:8px;font-size:1.1rem;";
    b.textContent = String(i + 1);
    b.addEventListener("click", function () { raad(i); });
    bak.appendChild(b);
    return b;
  }

  function nieuw() {
    token++;
    klaar = false; bezig = true; score = 0; ronde = 0; begin = Date.now();
    bak.innerHTML = ""; bekers = []; sloten = [0, 1, 2];
    for (var i = 0; i < PLEK; i++) bekers.push(maakBeker(i));
    bal = rand(PLEK);
    zetPlekken();
    startRonde();
  }

  function zetPlekken() {
    bekers.forEach(function (b, i) { b.style.left = (sloten[i] * (BREED + TUSSEN)) + "px"; });
  }

  function startRonde() {
    if (ronde >= 5) return einde();
    bezig = true;
    bekers.forEach(function (b) { b.style.background = "linear-gradient(180deg,#2563eb,#1e40af)"; });
    uitleg.textContent = "De bal ligt onder beker " + (bal + 1) + ". Kijk goed, we schuiven.";
    var mijn = token;
    setTimeout(function () { if (mijn !== token) return; schud(ronde + 2); }, 1000);
  }

  function schud(n) {
    if (n <= 0) { bezig = false; uitleg.textContent = "Waar is de bal? Tik op een beker."; return; }
    var i = rand(PLEK), j;
    do { j = rand(PLEK); } while (j === i);
    var ci = sloten.indexOf(i), cj = sloten.indexOf(j);
    var t = sloten[ci]; sloten[ci] = sloten[cj]; sloten[cj] = t;
    zetPlekken();
    var mijn = token;
    setTimeout(function () { if (mijn !== token) return; schud(n - 1); }, 480);
  }

  function raad(cup) {
    if (klaar || bezig) return;
    bezig = true;
    if (cup === bal) { score += 100; uitleg.textContent = "Goed! De bal lag onder beker " + (bal + 1) + "."; }
    else { uitleg.textContent = "Mis. De bal lag onder beker " + (bal + 1) + "."; }
    Speelhal.bezig(score);
    ronde++;
    var mijn = token;
    setTimeout(function () {
      if (mijn !== token) return;
      bal = rand(PLEK); sloten = [0, 1, 2]; zetPlekken();
      startRonde();
    }, 1000);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "vijf beurten gespeeld" });
    uitleg.textContent = "Klaar! Score " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
