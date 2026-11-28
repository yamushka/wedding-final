(function () {
  var STR = {
    nl: {
      lang: "Taal",
      "skip-in": "Naar de ingang",
      skip: "Naar de inhoud",
      ticket: "Ticket",
      letter: "In 2027 vieren wij de liefde én het leven!",
      presence: "Jullie aanwezigheid betekent de wereld voor ons.",
      love: "Alle liefs,",
      enter: "Kom binnen",
      "date-label": "Datum",
      date: "Zaterdag 28.08.2027",
      "time-label": "Tijdstip",
      time: "Welkom vanaf 15:30 uur",
      "place-label": "Locatie",
      route: "Routebeschrijving",
      soon: "De uren volgen.",
      "gift-title": "Cadeautip",
      gift: "Een centje voor het koppel van wie je de uitnodiging kreeg.",
      signup:
        "Iedereen die komt vult het formulier apart in. Ook wanneer jullie als koppel uitgenodigd zijn, vult elk van jullie de eigen form in.",
      confirm: "Bevestig je aanwezigheid",
      newtab: "opent in een nieuw tabblad",
      strip: "Fotostrip van Johanna, Joanna, Liesbeth en Kenny.",
    },
    pl: {
      lang: "Język",
      "skip-in": "Do wejścia",
      skip: "Do treści",
      ticket: "Bilet",
      letter: "W 2027 świętujemy miłość i życie!",
      presence: "Wasza obecność znaczy dla nas wszystko.",
      love: "Całujemy,",
      enter: "Wejdź",
      "date-label": "Data",
      date: "Sobota 28.08.2027",
      "time-label": "Godzina",
      time: "Zapraszamy od 15:30",
      "place-label": "Miejsce",
      route: "Dojazd",
      soon: "Godziny wkrótce.",
      "gift-title": "Prezent",
      gift: "Drobna kwota dla pary, od której dostaliście zaproszenie.",
      signup:
        "Każdy, kto przychodzi, wypełnia formularz osobno. Nawet jeśli zaproszenie jest dla pary, każda osoba wypełnia własny formularz.",
      confirm: "Potwierdź obecność",
      newtab: "otwiera się w nowej karcie",
      strip: "Fotopasek Johanny, Joanny, Liesbeth i Kenny'ego.",
    },
  };

  function currentLang() {
    var query = new URLSearchParams(window.location.search).get("lang");
    if (query === "pl" || query === "nl") {
      try {
        localStorage.setItem("jb-lang", query);
      } catch (e) {}
      return query;
    }
    try {
      return localStorage.getItem("jb-lang") === "pl" ? "pl" : "nl";
    } catch (e) {
      return "nl";
    }
  }

  function applyLang(code) {
    var dict = STR[code] || STR.nl;
    document.documentElement.lang = code === "pl" ? "pl" : "nl";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n")];
      if (value != null) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n-alt")];
      if (value != null) el.alt = value;
    });
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) {
      var value = dict[el.getAttribute("data-i18n-label")];
      if (value != null) el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === code ? "true" : "false");
    });
    var q = code === "pl" ? "?lang=pl" : "";
    document.querySelectorAll("[data-enter]").forEach(function (link) {
      link.setAttribute("href", "festival.html" + q);
    });
    document.querySelectorAll("a.mark").forEach(function (link) {
      link.setAttribute("href", "index.html" + q);
    });
  }

  applyLang(currentLang());

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.getAttribute("data-lang") === "pl" ? "pl" : "nl";
      try {
        localStorage.setItem("jb-lang", code);
      } catch (e) {}
      applyLang(code);
    });
  });

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-enter]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (
        reduce ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }
      event.preventDefault();
      try {
        sessionStorage.setItem("jb-enter", "1");
      } catch (e) {}
      document.body.classList.add("is-leaving");
      window.setTimeout(function () {
        window.location.href = link.href;
      }, 560);
    });
  });

  var links = document.querySelectorAll(".jumps a");
  if (links.length && "IntersectionObserver" in window) {
    var mark = function (id) {
      links.forEach(function (link) {
        if (link.getAttribute("href") === "#" + id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };
    var watcher = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) mark(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    links.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (section) watcher.observe(section);
    });
  }

  var festival = window.FESTIVAL;
  if (!festival) return;

  var form = document.getElementById("form-link");
  if (form && festival.formUrl) form.href = festival.formUrl;

  var route = document.getElementById("route-link");
  if (route && festival.mapsUrl) route.href = festival.mapsUrl;

  var accounts = festival.accounts || {};
  document.querySelectorAll("[data-account]").forEach(function (el) {
    var value = accounts[el.getAttribute("data-account")];
    if (!value) return;
    el.textContent = value;
  });

  var list = document.querySelector("[data-lineup]");
  var empty = document.querySelector("[data-lineup-empty]");
  var acts = festival.lineup || [];

  if (list && acts.length) {
    if (empty) empty.hidden = true;
    list.innerHTML = acts
      .map(function (act) {
        var time = esc(act.time || "");
        var stamp = /^\d{2}[:.]\d{2}$/.test(act.time || "")
          ? "2027-08-28T" + String(act.time).replace(".", ":")
          : "";
        var note = act.note ? "<p>" + esc(act.note) + "</p>" : "";
        return (
          '<article class="act"><time' +
          (stamp ? ' datetime="' + stamp + '"' : "") +
          ">" +
          time +
          "</time><div><h3>" +
          esc(act.name || "") +
          "</h3>" +
          note +
          "</div></article>"
        );
      })
      .join("");
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
})();
