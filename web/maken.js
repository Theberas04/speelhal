// De spellenmaker: zelf een spel maken zonder dat er een AI aan te pas komt.
// Je kiest een soort, vult de gegevens in en de server maakt er een compleet
// spel van. Zelfde invoer, zelfde spel -- er zit geen model tussen.
(function () {
  "use strict";

  var hoofd = document.getElementById("maken");
  var sjablonen = [];
  var eigen = [];
  var gekozen = null;
  var voorgevuld = null;

  function haal(pad, opties) {
    opties = opties || {};
    opties.headers = opties.headers || {};
    if (opties.body) {
      opties.headers["Content-Type"] = "application/json";
      opties.headers["X-Speelhal"] = "1";
    }
    return fetch(pad, opties).then(function (antwoord) {
      return antwoord.json().then(function (gegevens) {
        if (!antwoord.ok) throw new Error(gegevens.fout || "Er ging iets mis.");
        return gegevens;
      });
    });
  }

  function veld(spec, waarde) {
    var vak = document.createElement("label");
    vak.className = "maakveld" + (spec.kort ? " kort" : "") + (spec.soort === "vak" ? " breed" : "");
    var kop = document.createElement("span");
    kop.textContent = spec.label;
    vak.appendChild(kop);
    var invoer;
    if (spec.soort === "vak") {
      invoer = document.createElement("textarea");
      invoer.rows = spec.regels || 6;
      if (spec.voorbeeld) invoer.placeholder = spec.voorbeeld;
    } else if (spec.soort === "keuze") {
      invoer = document.createElement("select");
      (spec.keuzes || []).forEach(function (paar) {
        var optie = document.createElement("option");
        optie.value = paar[0]; optie.textContent = paar[1];
        invoer.appendChild(optie);
      });
    } else if (spec.soort === "getal") {
      invoer = document.createElement("input");
      invoer.type = "number";
    } else {
      invoer = document.createElement("input");
      invoer.type = "text";
    }
    invoer.name = spec.naam;
    invoer.value = waarde !== undefined && waarde !== null ? waarde : (spec.standaard !== undefined ? spec.standaard : "");
    vak.appendChild(invoer);
    return vak;
  }

  function kaartEigen() {
    var kaart = document.createElement("div");
    kaart.className = "kaart-maak";
    kaart.innerHTML = "<h2>Mijn eigen spellen</h2>";
    if (!eigen.length) {
      var leeg = document.createElement("p");
      leeg.className = "klad";
      leeg.textContent = "Je hebt nog geen eigen spel gemaakt. Kies hieronder een soort en begin.";
      kaart.appendChild(leeg);
      return kaart;
    }
    var lijst = document.createElement("div");
    lijst.className = "eigenlijst";
    eigen.forEach(function (item) {
      var rij = document.createElement("div");
      rij.className = "eigenrij";
      var naam = document.createElement("span");
      naam.innerHTML = "<strong>" + ((item.gegevens && item.gegevens.naam) || item.id) + "</strong>" +
        "<small>" + ((sjabloon(item.soort) || {}).titel || item.soort) + "</small>";
      var knoppen = document.createElement("span");
      knoppen.className = "knoppenrij";
      var bewerk = document.createElement("button");
      bewerk.type = "button"; bewerk.className = "knop zacht"; bewerk.textContent = "Bewerken";
      bewerk.addEventListener("click", function () { openEigen(item); });
      var speel = document.createElement("a");
      speel.className = "knop zacht"; speel.textContent = "Spelen";
      speel.href = "/spel/" + encodeURIComponent(item.id) + "/";
      speel.target = "_blank";
      knoppen.appendChild(bewerk);
      knoppen.appendChild(speel);
      rij.appendChild(naam);
      rij.appendChild(knoppen);
      lijst.appendChild(rij);
    });
    kaart.appendChild(lijst);
    return kaart;
  }

  function sjabloon(id) {
    return sjablonen.filter(function (s) { return s.id === id; })[0] || null;
  }

  function openEigen(item) {
    gekozen = sjabloon(item.soort) || gekozen || sjablonen[0];
    voorgevuld = item.gegevens || null;
    toonFormulier();
    var kaart = document.querySelector(".kaart-maak.formulier");
    if (kaart) kaart.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toonFormulier() {
    hoofd.innerHTML = "";
    hoofd.appendChild(kaartEigen());

    var kies = document.createElement("div");
    kies.className = "kaart-maak";
    kies.innerHTML = "<h2>Wat voor spel wil je maken?</h2>";
    var keuzelijst = document.createElement("div");
    keuzelijst.className = "soortkeuze";
    sjablonen.forEach(function (s) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "soortknop" + (gekozen && gekozen.id === s.id ? " aan" : "");
      knop.innerHTML = "<strong>" + s.titel + "</strong><small>" + s.uitleg + "</small>";
      knop.addEventListener("click", function () {
        gekozen = s;
        voorgevuld = null;
        toonFormulier();
      });
      keuzelijst.appendChild(knop);
    });
    kies.appendChild(keuzelijst);
    hoofd.appendChild(kies);
    if (gekozen) hoofd.appendChild(formulier());
  }

  function formulier() {
    var kaart = document.createElement("div");
    kaart.className = "kaart-maak formulier";
    var kop = document.createElement("h2");
    kop.textContent = gekozen.titel + (voorgevuld ? " (aanpassen)" : "");
    kaart.appendChild(kop);

    var velden = document.createElement("div");
    velden.className = "velden";
    gekozen.velden.forEach(function (spec) {
      var waarde = voorgevuld && voorgevuld[spec.naam] !== undefined ? voorgevuld[spec.naam] : undefined;
      velden.appendChild(veld(spec, waarde));
    });
    kaart.appendChild(velden);

    var melding = document.createElement("p");
    melding.className = "melding";
    kaart.appendChild(melding);

    var knoppenrij = document.createElement("div");
    knoppenrij.className = "knoppenrij";
    var maak = document.createElement("button");
    maak.type = "button";
    maak.className = "knop";
    maak.textContent = voorgevuld ? "Wijzigingen bewaren" : "Maak het spel";
    var kijk = document.createElement("a");
    kijk.className = "knop zacht verborgen";
    kijk.textContent = "Open het spel";
    kijk.target = "_blank";
    knoppenrij.appendChild(maak);
    knoppenrij.appendChild(kijk);
    kaart.appendChild(knoppenrij);

    maak.addEventListener("click", function () {
      var gegevens = { soort: gekozen.id };
      if (voorgevuld && voorgevuld.id) gegevens.id = voorgevuld.id;
      velden.querySelectorAll("input, select, textarea").forEach(function (invoer) {
        gegevens[invoer.name] = invoer.value;
      });
      maak.disabled = true;
      melding.textContent = "Bezig...";
      melding.className = "melding";
      haal("/api/maak-spel", { method: "POST", body: JSON.stringify(gegevens) })
        .then(function (uit) {
          melding.textContent = "Klaar! \"" + uit.spel.naam + "\" staat in het rooster.";
          melding.className = "melding goed";
          kijk.href = uit.url;
          kijk.classList.remove("verborgen");
          maak.disabled = false;
          return haal("/api/maken/sjablonen");
        })
        .then(function (uit) {
          if (uit) { sjablonen = uit.sjablonen; eigen = uit.eigen || []; }
        })
        .catch(function (fout) {
          melding.textContent = fout.message;
          melding.className = "melding fout";
          maak.disabled = false;
        });
    });
    return kaart;
  }

  haal("/api/maken/sjablonen")
    .then(function (uit) {
      sjablonen = uit.sjablonen;
      eigen = uit.eigen || [];
      gekozen = sjablonen[0] || null;
      toonFormulier();
    })
    .catch(function (fout) {
      hoofd.innerHTML = "";
      var kaart = document.createElement("div");
      kaart.className = "kaart-maak";
      kaart.innerHTML = "<h2>Spellen maken</h2>" +
        "<p class='melding fout'>" + fout.message + "</p>" +
        "<p>Alleen de beheerder van de speelhal kan spellen maken. " +
        "<a href='/'>Log in als beheerder</a> en kom dan terug op deze pagina.</p>";
      hoofd.appendChild(kaart);
    });
})();
