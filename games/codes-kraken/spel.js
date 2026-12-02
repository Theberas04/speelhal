// Codes kraken: Kraak de code met hints.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LEN = 4, MAX = 6, MAXPOG = 10;
  var geheim = [], slots = [], active = 0, geschiedenis = [], klaar = false;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var slotVak = document.createElement("div"); slotVak.style.cssText = "display:flex;gap:8px;justify-content:center;margin-bottom:8px;";
  vlak.appendChild(slotVak);
  var cijferVak = document.createElement("div"); cijferVak.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;";
  vlak.appendChild(cijferVak);
  var radKnop = document.createElement("button"); radKnop.type = "button"; radKnop.className = "knopje klein";
  radKnop.textContent = "Rad de code"; radKnop.style.cssText = "margin:10px auto;display:block;";
  radKnop.addEventListener("click", raad); vlak.appendChild(radKnop);
  var geschVak = document.createElement("div"); geschVak.style.cssText = "margin-top:10px;"; vlak.appendChild(geschVak);

  function nieuw() {
    geheim = []; slots = []; geschiedenis = []; active = 0; klaar = false;
    for (var i = 0; i < LEN; i++) { geheim.push(1 + Math.floor(Math.random() * MAX)); slots.push(1); }
    Speelhal.bezig(0); kop.textContent = "Er is een geheime code van 4 cijfers (elk 1 t/m 6). Zwart = goed cijfer op de goede plek, wit = goed cijfer op de verkeerde plek.";
    teken();
  }
  function teken() {
    slotVak.innerHTML = "";
    slots.forEach(function (d, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:52px;height:52px;font-size:1.5rem;font-weight:700;border-radius:10px;" + (i === active ? "outline:3px solid #2563eb;" : "");
      b.textContent = String(d);
      b.addEventListener("click", function () { active = i; teken(); });
      slotVak.appendChild(b);
    });
    cijferVak.innerHTML = "";
    for (var c = 1; c <= MAX; c++) {
      (function (n) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:48px;height:48px;font-size:1.2rem;font-weight:700;border-radius:10px;";
        b.textContent = String(n);
        b.addEventListener("click", function () { if (klaar) return; slots[active] = n; active = (active + 1) % LEN; teken(); });
        cijferVak.appendChild(b);
      })(c);
    }
    geschVak.innerHTML = "";
    geschiedenis.forEach(function (rij) {
      var r = document.createElement("div"); r.style.cssText = "display:flex;gap:6px;align-items:center;justify-content:center;margin:3px 0;";
      var code = document.createElement("span"); code.style.cssText = "font:700 1.1rem monospace;letter-spacing:3px;"; code.textContent = rij.gok.join(" ");
      r.appendChild(code);
      var zwart = document.createElement("span"); zwart.style.cssText = "font:.85rem system-ui;color:#111;";
      zwart.textContent = " \u25CF".repeat(rij.zwart); r.appendChild(zwart);
      var wit = document.createElement("span"); wit.style.cssText = "font:.85rem system-ui;color:#9aa1ad;";
      wit.textContent = " \u25CB".repeat(rij.wit); r.appendChild(wit);
      geschVak.appendChild(r);
    });
  }
  function feedback(gok) {
    var zwart = 0, wit = 0, gTel = {}, sTel = {};
    for (var i = 0; i < LEN; i++) {
      if (gok[i] === geheim[i]) zwart++;
      else { gTel[gok[i]] = (gTel[gok[i]] || 0) + 1; sTel[geheim[i]] = (sTel[geheim[i]] || 0) + 1; }
    }
    for (var d = 1; d <= MAX; d++) wit += Math.min(gTel[d] || 0, sTel[d] || 0);
    return { zwart: zwart, wit: wit };
  }
  function raad() {
    if (klaar) return;
    var gok = slots.slice();
    var f = feedback(gok);
    geschiedenis.unshift({ gok: gok, zwart: f.zwart, wit: f.wit });
    Speelhal.bezig(geschiedenis.length);
    if (f.zwart === LEN) {
      klaar = true;
      kop.textContent = "Gekraakt! De code was " + geheim.join(" ") + ".";
      Speelhal.klaar({ score: Math.max(0, 100 - geschiedenis.length * 10), zetten: geschiedenis.length, gewonnen: true, detail: "gekraakt in " + geschiedenis.length + " pogingen" });
      teken();
      return;
    }
    if (geschiedenis.length >= MAXPOG) {
      klaar = true;
      kop.textContent = "Helaas, de code was " + geheim.join(" ") + ".";
      Speelhal.klaar({ score: 0, zetten: geschiedenis.length, gewonnen: false, detail: "de code was " + geheim.join("") });
    }
    teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
