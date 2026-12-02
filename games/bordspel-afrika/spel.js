// Bordspel Afrika: een bollen- en zaaispel (mancala).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var P = 6; // putten per speler
  var put, klaar, begin, beurt;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:560px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var bordvak = document.createElement("div");
  bordvak.style.cssText = "display:flex;gap:.6rem;width:100%;align-items:stretch;";
  kader.appendChild(bordvak);
  var linkerkorf = document.createElement("div");
  bordvak.appendChild(linkerkorf);
  var midden = document.createElement("div");
  midden.style.cssText = "flex:1;display:flex;flex-direction:column;gap:.5rem;";
  bordvak.appendChild(midden);
  var rechterkorf = document.createElement("div");
  bordvak.appendChild(rechterkorf);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function korf(element, label, aantal) {
    element.style.cssText = "width:64px;border-radius:12px;background:#fde68a;border:1px solid #f59e0b;" +
      "display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;";
    element.innerHTML = '<span style="font-size:1.5rem">' + aantal + '</span><span class="klad">' + label + '</span>';
  }
  function teken() {
    korf(linkerkorf, "jij", put[6]);
    korf(rechterkorf, "comp", put[13]);
    midden.innerHTML = "";
    var rijComp = document.createElement("div");
    rijComp.className = "grid"; rijComp.style.gridTemplateColumns = "repeat(" + P + ", 1fr)";
    for (var c = P - 1; c >= 0; c--) rijComp.appendChild(putVak(7 + c, false));
    midden.appendChild(rijComp);
    var rijIk = document.createElement("div");
    rijIk.className = "grid"; rijIk.style.gridTemplateColumns = "repeat(" + P + ", 1fr)";
    for (var i = 0; i < P; i++) rijIk.appendChild(putVak(i, true));
    midden.appendChild(rijIk);
  }
  function putVak(i, vanMij) {
    var d = document.createElement("div");
    d.style.cssText = "min-height:48px;border-radius:10px;background:" + (vanMij && beurt === 0 ? "#dbeafe" : "#eef1f9") +
      ";border:1px solid #e6e8f0;display:grid;place-items:center;font-weight:700;font-size:1.1rem;" + (vanMij ? "cursor:pointer;" : "");
    d.textContent = put[i];
    if (vanMij) (function (index) { d.addEventListener("click", function () { zaai(index); }); })(i);
    return d;
  }
  function nieuw() {
    put = new Array(14).fill(4); put[6] = 0; put[13] = 0;
    klaar = false; beurt = 0; begin = Date.now();
    tussen.textContent = "Kies een put aan jouw kant.";
    Speelhal.bezig(0); teken();
  }
  function leegKant(start) { for (var i = 0; i < P; i++) if (put[start + i]) return false; return true; }
  function zaai(i) {
    if (klaar || beurt !== 0) return;
    if (i < 0 || i >= P || !put[i]) return;
    var stenen = put[i]; put[i] = 0; var pos = i;
    while (stenen > 0) {
      pos = (pos + 1) % 14;
      if (pos === 13) continue; // sla korf van de computer over
      put[pos]++; stenen--;
    }
    if (pos === 6) { /* nog een beurt */ }
    else if (pos >= 0 && pos < P && put[pos] === 1) {
      var tegen = 12 - pos;
      put[6] += 1 + put[tegen]; put[pos] = 0; put[tegen] = 0;
    }
    Speelhal.bezig(put[6]);
    if (leegKant(0) || leegKant(7)) return einde();
    if (pos === 6) { teken(); return; }
    beurt = 1; teken();
    setTimeout(zaaiComp, 700);
  }
  function zaaiComp() {
    if (klaar) return;
    var keuzes = [];
    for (var c = 0; c < P; c++) if (put[7 + c]) keuzes.push(7 + c);
    if (!keuzes.length) return einde();
    var kies = keuzes[Math.floor(Math.random() * keuzes.length)];
    var stenen = put[kies]; put[kies] = 0; var pos = kies;
    while (stenen > 0) {
      pos = (pos + 1) % 14;
      if (pos === 6) continue;
      put[pos]++; stenen--;
    }
    if (pos === 13) { teken(); return setTimeout(zaaiComp, 700); }
    if (pos >= 7 && pos < 13 && put[pos] === 1) {
      var tegen = 12 - pos;
      put[13] += 1 + put[tegen]; put[pos] = 0; put[tegen] = 0;
    }
    if (leegKant(0) || leegKant(7)) return einde();
    beurt = 0; teken();
  }
  function einde() {
    klaar = true;
    for (var i = 0; i < P; i++) { put[6] += put[i]; put[i] = 0; put[13] += put[7 + i]; put[7 + i] = 0; }
    teken();
    tussen.textContent = "Klaar: jij " + put[6] + " tegen computer " + put[13] + ".";
    Speelhal.klaar({ score: put[6], tijdMs: Date.now() - begin, zetten: 0, gewonnen: put[6] > put[13], detail: put[6] + " tegen " + put[13] });
  }

  window.spelOpnieuw = nieuw; nieuw();
})();