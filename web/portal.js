// De speelhal zelf: spellen kiezen, spelen, en alles bijhouden via de server.
(function () {
  "use strict";

  var staat = { spellen: [], ik: null, soort: "", zoek: "", huidig: null, accountNieuw: false };

  var $ = function (id) { return document.getElementById(id); };
  var api = async function (pad, gegevens) {
    var opties = { headers: {} };
    if (gegevens !== undefined) {
      opties.method = "POST";
      opties.headers["Content-Type"] = "application/json";
      opties.headers["X-Speelhal"] = "1";
      opties.body = JSON.stringify(gegevens);
    }
    var antwoord = await fetch(pad, opties);
    var inhoud = await antwoord.json().catch(function () { return {}; });
    if (!antwoord.ok) throw new Error(inhoud.fout || ("Fout " + antwoord.status));
    return inhoud;
  };

  function cijfer(waarde) {
    return (typeof waarde === "number" ? waarde : 0).toLocaleString("nl-NL");
  }
  function datum(seconden) {
    if (!seconden) return "-";
    return new Date(seconden * 1000).toLocaleString("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }
  function tijd(ms) {
    if (ms === null || ms === undefined) return "-";
    return window.SpeelhalTijd ? window.SpeelhalTijd(ms) : (Math.round(ms / 100) / 10) + " s";
  }
  function besteTekst(vordering, soort) {
    if (!vordering) return "";
    if (soort === "tijd" && vordering.beste_tijd_ms != null) return "beste tijd " + tijd(vordering.beste_tijd_ms);
    if (soort === "zetten" && vordering.beste_zetten != null) return "beste " + vordering.beste_zetten + " zetten";
    if (vordering.beste_score != null) return "beste " + cijfer(vordering.beste_score);
    return "";
  }

  // ---- panelen
  function toonPaneel(naam) {
    ["spellen", "voortgang", "beheer"].forEach(function (paneel) {
      $("paneel-" + paneel).classList.toggle("actief", paneel === naam);
    });
    Array.prototype.forEach.call(document.querySelectorAll(".tab"), function (tab) {
      tab.classList.toggle("actief", tab.dataset.paneel === naam);
    });
    location.hash = naam;
    if (naam === "voortgang") laadVoortgang();
    if (naam === "beheer") laadBeheer();
  }

  // ---- spellen
  function tekenSpellen() {
    var gezocht = staat.zoek.trim().toLowerCase();
    var lijst = staat.spellen.filter(function (spel) {
      if (staat.soort && spel.soort !== staat.soort) return false;
      if (!gezocht) return true;
      return (spel.naam + " " + spel.uitleg + " " + spel.soort).toLowerCase().indexOf(gezocht) >= 0;
    });
    $("telling").textContent = lijst.length + " van " + staat.spellen.length + " spellen";
    $("leeg").classList.toggle("verborgen", lijst.length > 0);
    var rooster = $("rooster");
    rooster.innerHTML = "";
    lijst.forEach(function (spel) {
      var kaart = document.createElement("button");
      kaart.className = "spelkaart soort-" + spel.soort;
      kaart.type = "button";
      var vordering = (staat.vorderingen || []).filter(function (v) { return v.spel_id === spel.id; })[0];
      kaart.innerHTML =
        '<span class="teken">' + (spel.icoon || "\u{1F3AE}") + "</span>" +
        "<h3>" + spel.naam + "</h3>" +
        "<p>" + (spel.uitleg || "") + "</p>" +
        '<span class="onderaan"><span class="soortje">' + spel.soort + "</span>" +
        (vordering ? '<span class="beste">' + besteTekst(vordering, spel.scoreSoort) + "</span>" : "") +
        "</span>" +
        (spel.gespeeld ? '<span class="gespeeld">\u2713</span>' : "");
      kaart.addEventListener("click", function () { openSpel(spel); });
      rooster.appendChild(kaart);
    });
  }

  function tekenSoorten() {
    var soorten = ["", ...new Set(staat.spellen.map(function (s) { return s.soort; }))];
    var doel = $("soorten");
    doel.innerHTML = "";
    soorten.forEach(function (soort) {
      var knop = document.createElement("button");
      knop.className = "soort" + (staat.soort === soort ? " actief" : "");
      knop.textContent = soort === "" ? "alles" : soort;
      knop.addEventListener("click", function () { staat.soort = soort; tekenSoorten(); tekenSpellen(); });
      doel.appendChild(knop);
    });
  }

  // ---- spelen
  function openSpel(spel) {
    staat.huidig = spel;
    $("speel-naam").textContent = (spel.icoon || "\u{1F3AE}") + "  " + spel.naam;
    $("speel-stand").textContent = spel.scoreSoort;
    $("speel-score").textContent = spel.besturing && spel.besturing.length ? "\u2328 " + spel.besturing.join(", ") : "";
    $("speel-frame").src = spel.url + "?v=" + encodeURIComponent(laatsteVersie);
    $("speelscherm").classList.remove("verborgen");
    $("speel-frame").focus();
    laadRanglijst(spel.id);
  }

  function sluitSpel() {
    $("speelscherm").classList.add("verborgen");
    $("speel-frame").src = "about:blank";
    $("ranglijst").classList.add("verborgen");
    staat.huidig = null;
    laadSpellen();
  }

  window.addEventListener("message", async function (gebeurtenis) {
    var gegevens = gebeurtenis.data || {};
    if (!gegevens.speelhal || !staat.huidig) return;
    if (gegevens.speelhal === "bezig") {
      $("speel-score").textContent = "score " + cijfer(gegevens.score);
      return;
    }
    if (gegevens.speelhal !== "klaar") return;
    $("speel-score").textContent = "score " + cijfer(gegevens.score);
    if (!staat.ik) return;
    try {
      var uit = await api("/api/uitslag", {
        spel: staat.huidig.id, score: gegevens.score, tijdMs: gegevens.tijdMs,
        zetten: gegevens.zetten, gewonnen: gegevens.gewonnen, detail: gegevens.detail
      });
      if (uit.vordering && uit.vordering.record) $("speel-score").textContent = "nieuw record: " + cijfer(gegevens.score);
      laadRanglijst(staat.huidig.id);
      laadSpellen();
    } catch (fout) {
      $("speel-score").textContent = "niet opgeslagen: " + fout.message;
    }
  });

  async function laadRanglijst(spelId) {
    var doel = $("ranglijst-lijst");
    doel.innerHTML = "<li>laden...</li>";
    try {
      var uit = await api("/api/ranglijst?spel=" + encodeURIComponent(spelId));
      doel.innerHTML = "";
      if (!uit.ranglijst.length) { doel.innerHTML = "<li>Nog geen uitslagen.</li>"; return; }
      uit.ranglijst.forEach(function (rij) {
        var li = document.createElement("li");
        var waarde = uit.scoreSoort === "tijd" ? tijd(rij.beste_tijd_ms)
          : uit.scoreSoort === "zetten" ? rij.beste_zetten + " zetten"
          : cijfer(rij.beste_score);
        li.innerHTML = "<strong>" + rij.naam + "</strong> -- " + waarde;
        if (staat.ik && staat.ik.naam === rij.naam) li.className = "ik";
        doel.appendChild(li);
      });
    } catch (fout) {
      doel.innerHTML = "<li>" + fout.message + "</li>";
    }
  }

  // ---- voortgang
  async function laadVoortgang() {
    if (!staat.ik) {
      $("cijfers").innerHTML = '<p class="leeg">Log in om je voortgang te zien.</p>';
      $("prestaties").innerHTML = "";
      $("vorderingen").querySelector("tbody").innerHTML = "";
      $("voortgang-leeg").classList.remove("verborgen");
      return;
    }
    var uit = await api("/api/overzicht");
    staat.vorderingen = uit.vorderingen;
    var namen = {};
    (staat.alleSpellen || staat.spellen).forEach(function (s) { namen[s.id] = s; });
    $("cijfers").innerHTML = [
      ["Potjes gespeeld", uit.potjes],
      ["Laatste 24 uur", uit.vandaag],
      ["Spellen gespeeld", uit.vorderingen.length + " / " + staat.spellen.length],
      ["Prestaties", uit.prestaties.filter(function (p) { return p.gehaald; }).length + " / " + uit.prestaties.length]
    ].map(function (rij) {
      return '<div class="cijfer"><b>' + rij[1] + "</b><span>" + rij[0] + "</span></div>";
    }).join("");

    $("prestaties").innerHTML = uit.prestaties.map(function (p) {
      return '<div class="prestatie' + (p.gehaald ? " gehaald" : "") + '"><span class="bol">' + (p.gehaald ? "\u2705" : "\u2B1C") +
        "</span><span>" + p.tekst + "<small>" + p.stand + " van " + p.grens + "</small></span></div>";
    }).join("");

    var romp = $("vorderingen").querySelector("tbody");
    romp.innerHTML = "";
    $("voortgang-leeg").classList.toggle("verborgen", uit.vorderingen.length > 0);
    uit.vorderingen.forEach(function (v) {
      var spel = namen[v.spel_id] || { naam: v.spel_id, scoreSoort: "punten" };
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + (spel.icoon || "") + " " + spel.naam + "</td><td>" + v.gespeeld + "</td><td>" +
        (v.beste_score == null ? "-" : cijfer(v.beste_score)) + "</td><td>" + tijd(v.beste_tijd_ms) + "</td><td>" +
        (v.beste_zetten == null ? "-" : v.beste_zetten) + "</td><td>" + datum(v.laatste) + "</td>";
      romp.appendChild(tr);
    });
  }

  // ---- beheer
  async function laadBeheer() {
    if (!staat.ik || staat.ik.rol !== "beheerder") return;
    var uit = await api("/api/beheer/overzicht");
    $("beheer-versie").textContent = uit.versie;
    $("beheer-update-stand").textContent = uit.fout
      ? "(GitHub was niet bereikbaar: " + uit.fout + ")"
      : uit.laatste ? (uit.nieuwer ? "(er is een nieuwere versie: " + uit.laatste + ")" : "(je bent bij: " + uit.laatste + ")") : "";
    $("knop-bijwerken").disabled = !uit.nieuwer;
    var romp = $("gebruikers").querySelector("tbody");
    romp.innerHTML = "";
    uit.gebruikers.forEach(function (gebruiker) {
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + gebruiker.naam + (staat.ik.naam === gebruiker.naam ? " (jij)" : "") + "</td><td>" +
        gebruiker.rol + "</td><td>" + gebruiker.potjes + "</td><td>" + datum(gebruiker.laatste_login) + "</td><td></td>";
      var cel = tr.lastElementChild;
      var wachtwoord = document.createElement("button");
      wachtwoord.className = "knop zacht";
      wachtwoord.textContent = "Nieuw wachtwoord";
      wachtwoord.addEventListener("click", function () { vraagWachtwoord(gebruiker.naam); });
      cel.appendChild(wachtwoord);
      if (gebruiker.naam !== staat.ik.naam) {
        var rol = document.createElement("button");
        rol.className = "knop zacht";
        rol.textContent = gebruiker.rol === "beheerder" ? "Maak speler" : "Maak beheerder";
        rol.addEventListener("click", function () {
          api("/api/beheer/rol", { naam: gebruiker.naam, rol: gebruiker.rol === "beheerder" ? "speler" : "beheerder" }).then(laadBeheer);
        });
        cel.appendChild(rol);
        var weg = document.createElement("button");
        weg.className = "knop zacht";
        weg.textContent = "Weg";
        weg.addEventListener("click", function () {
          bevestig("Account van " + gebruiker.naam + " weghalen?", "Alle scores van deze speler verdwijnen ook.", function () {
            api("/api/beheer/verwijder", { naam: gebruiker.naam }).then(laadBeheer);
          });
        });
        cel.appendChild(weg);
      }
      romp.appendChild(tr);
    });
  }

  function vraagWachtwoord(naam) {
    var nieuw = window.prompt("Nieuw wachtwoord voor " + naam + " (minstens 8 tekens):");
    if (!nieuw) return;
    api("/api/beheer/wachtwoord", { naam: naam, wachtwoord: nieuw }).then(function (uit) {
      meldBeheer(uit.uitleg, "goed");
      laadBeheer();
    }, function (fout) { meldBeheer(fout.message, "fout"); });
  }

  function meldBeheer(tekst, soort) {
    var doel = $("beheer-update-uitslag");
    doel.textContent = tekst;
    doel.className = "melding " + (soort || "");
  }

  // ---- account
  function openAccount(nieuw) {
    staat.accountNieuw = !!nieuw;
    $("account-titel").textContent = nieuw ? "Account maken" : "Inloggen";
    $("account-doen").textContent = nieuw ? "Account maken" : "Inloggen";
    $("account-wissel").textContent = nieuw ? "Ik heb al een account" : "Nog geen account? Maak er een";
    $("account-melding").textContent = "";
    $("account").classList.remove("verborgen");
    $("account-naam").focus();
  }

  async function doeAccount() {
    var naam = $("account-naam").value.trim();
    var wachtwoord = $("account-wachtwoord").value;
    try {
      var uit = await api(staat.accountNieuw ? "/api/registreer" : "/api/inloggen", { naam: naam, wachtwoord: wachtwoord });
      staat.ik = { naam: uit.naam, rol: uit.rol };
      $("account").classList.add("verborgen");
      $("account-wachtwoord").value = "";
      toonWie();
      await laadSpellen();
      if (uit.nieuw) {
        meldBeheer("Welkom, " + uit.naam + "! Je account is gemaakt.", "goed");
      }
      toonPaneel(location.hash.replace("#", "") || "spellen");
    } catch (fout) {
      $("account-melding").textContent = fout.message;
      $("account-melding").className = "melding fout";
    }
  }

  async function uitloggen() {
    await api("/api/uitloggen", {});
    staat.ik = null;
    staat.vorderingen = [];
    toonWie();
    await laadSpellen();
  }

  function toonWie() {
    var ingelogd = !!staat.ik;
    $("wie-naam").classList.toggle("verborgen", !ingelogd);
    $("wie-naam").textContent = ingelogd ? staat.ik.naam + (staat.ik.rol === "beheerder" ? " \u2022 beheerder" : "") : "";
    $("knop-account").classList.toggle("verborgen", ingelogd);
    $("knop-uit").classList.toggle("verborgen", !ingelogd);
    $("tab-beheer").classList.toggle("verborgen", !(ingelogd && staat.ik.rol === "beheerder"));
  }

  var bevestigDoen = null;
  function bevestig(titel, tekst, doen) {
    $("bevestig-titel").textContent = titel;
    $("bevestig-tekst").textContent = tekst;
    bevestigDoen = doen;
    $("bevestig").classList.remove("verborgen");
  }

  // ---- starten
  var laatsteVersie = "1";

  async function laadSpellen() {
    var uit = await api("/api/spellen");
    laatsteVersie = uit.versie;
    // Spellen die bij een verzameling horen (sudoku 10x10 bij sudoku) staan
    // niet los in het rooster; die kies je binnen dat spel.
    staat.alleSpellen = uit.spellen;
    staat.spellen = uit.spellen.filter(function (spel) { return !spel.verborgen; });
    tekenSoorten();
    tekenSpellen();
  }

  async function start() {
    try {
      var ik = await api("/api/ik");
      if (ik.ingelogd) staat.ik = { naam: ik.naam, rol: ik.rol };
    } catch (fout) { /* niet ingelogd is geen fout */ }
    toonWie();
    await laadSpellen();
    toonPaneel((location.hash || "#spellen").replace("#", ""));
  }

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () { toonPaneel(tab.dataset.paneel); });
  });
  $("knop-account").addEventListener("click", function () { openAccount(false); });
  $("knop-uit").addEventListener("click", uitloggen);
  $("account-doen").addEventListener("click", doeAccount);
  $("account-wissel").addEventListener("click", function () { openAccount(!staat.accountNieuw); });
  $("account-sluit").addEventListener("click", function () { $("account").classList.add("verborgen"); });
  $("account-wachtwoord").addEventListener("keydown", function (e) { if (e.key === "Enter") doeAccount(); });
  $("sluit-spel").addEventListener("click", sluitSpel);
  $("speel-ranglijst").addEventListener("click", function () { $("ranglijst").classList.toggle("verborgen"); });
  // Volledig scherm: het hele speelscherm, zodat ook de knoppen en de score
  // bovenaan blijven staan. Op een toestel zonder deze functie verdwijnt de knop.
  var schermVak = document.getElementById("speelscherm");
  var volledigKnop = $("speel-volledig");
  if (!document.documentElement.requestFullscreen) volledigKnop.classList.add("verborgen");
  volledigKnop.addEventListener("click", function () {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }
    var belofte = schermVak.requestFullscreen ? schermVak.requestFullscreen()
      : (schermVak.webkitRequestFullscreen ? schermVak.webkitRequestFullscreen() : null);
    if (belofte && belofte.catch) belofte.catch(function () { /* de browser weigerde */ });
  });
  function volledigStand() {
    var aan = !!(document.fullscreenElement || document.webkitFullscreenElement);
    volledigKnop.textContent = aan ? "Klein scherm" : "Volledig scherm";
  }
  document.addEventListener("fullscreenchange", volledigStand);
  document.addEventListener("webkitfullscreenchange", volledigStand);
  $("zoek").addEventListener("input", function (e) { staat.zoek = e.target.value; tekenSpellen(); });
  $("knop-bijwerken").addEventListener("click", function () {
    bevestig("De site bijwerken?", "De nieuwste versie wordt van GitHub gehaald. De server start daarna opnieuw en je blijft ingelogd.", async function () {
      meldBeheer("Bezig met bijwerken...");
      var uit = await api("/api/beheer/update", {});
      meldBeheer(uit.uitleg, uit.ok ? "goed" : "fout");
      if (uit.ok) setTimeout(function () { location.reload(); }, 2500);
    });
  });
  $("bevestig-ja").addEventListener("click", function () {
    $("bevestig").classList.add("verborgen");
    if (bevestigDoen) bevestigDoen();
  });
  $("bevestig-nee").addEventListener("click", function () { $("bevestig").classList.add("verborgen"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$("speelscherm").classList.contains("verborgen")) sluitSpel();
  });

  start();
})();
