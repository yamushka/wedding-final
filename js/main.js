(function () {
  document.documentElement.classList.add("js");

  var STR = {
    nl: {
      lang: "Taal",
      "skip-in": "Naar de ingang",
      skip: "Naar de inhoud",
      "fest-title": "Weddingfestival",
      tagline: "Less tradition. More celebration.",
      welcome: "Welcome to our weddingfestival!",
      pitch: "Vier mensen, twee liefdesverhalen en één dansvloer.",
      headliner: "Love is the headliner.",
      guestlist: "En jij? Jij staat op onze guestlist!",
      "moments-a": "De schoonste momenten beleef je samen.",
      "moments-b": "Een éénmalige editie die je niet wil missen!",
      "are-you-in": "Are you in?",
      love: "Lots of love,",
      enter: "Claim your ticket",
      "date-label": "Date",
      date: "Zaterdag 28.08.2027",
      "time-label": "Time",
      time: "Welkom vanaf 15:30 uur",
      "place-label": "Location",
      "dress-label": "Dresscode",
      dress: "A touch of festival",
      "lineup-title": "Line-up",
      soon: "De uren volgen.",
      "sleep-title": "Sleep & recover",
      "sleep-lead":
        "Van de eerste kus tot de laatste dansplaat. We willen je er graag bij.",
      "sleep-copy":
        "Geen zin om na ons festival nog ver naar huis te rijden? Groot gelijk.",
      "sleep-camp": "In je eigen tent of camper kan op de locatie zelf.",
      "gift-title": "Cadeautip",
      "gift-punch": "Two couples. One mainstage.",
      gift: "Drop your present on Benny & Jojo’s.",
      "signup-title": "Don’t forget to sign up!",
      signup: "Graag elk apart jouw voorkeurswensen doorgeven.",
      confirm: "Bevestig je aanwezigheid",
      newtab: "opent in een nieuw tabblad",
      "close-title": "Double the love. Double the party!",
      "close-line": "See you on the dancefloor.",
      strip: "Johanna, Joanna, Liesbeth en Kenny.",
      copy: "Kopieer IBAN",
      copied: "Gekopieerd",
      "count-label": "Nog",
      "count-done": "Het feest is begonnen.",
      "count-days": "dagen",
      "count-hours": "uur",
      "count-mins": "min",
      "count-secs": "sec",
    },
    pl: {
      lang: "Język",
      "skip-in": "Do wejścia",
      skip: "Do treści",
      "fest-title": "Weddingfestival",
      tagline: "Less tradition. More celebration.",
      welcome: "Welcome to our weddingfestival!",
      pitch: "Cztery osoby, dwie historie miłosne i jeden parkiet.",
      headliner: "Love is the headliner.",
      guestlist: "A Ty? Jesteś na naszej guestliście!",
      "moments-a": "Najpiękniejsze chwile przeżywa się razem.",
      "moments-b": "Jednorazowa edycja, której nie chcesz przegapić!",
      "are-you-in": "Are you in?",
      love: "Lots of love,",
      enter: "Claim your ticket",
      "date-label": "Date",
      date: "Sobota 28.08.2027",
      "time-label": "Time",
      time: "Zapraszamy od 15:30",
      "place-label": "Location",
      "dress-label": "Dresscode",
      dress: "A touch of festival",
      "lineup-title": "Line-up",
      soon: "Godziny wkrótce.",
      "sleep-title": "Sleep & recover",
      "sleep-lead":
        "Od pierwszego pocałunku do ostatniego kawałka. Chcemy Cię tam mieć.",
      "sleep-copy":
        "Nie chce Wam się jechać daleko po naszym festiwalu? Dobrze myślicie.",
      "sleep-camp": "Własny namiot lub camper na miejscu.",
      "gift-title": "Prezent",
      "gift-punch": "Two couples. One mainstage.",
      gift: "Drop your present on Benny & Jojo’s.",
      "signup-title": "Don’t forget to sign up!",
      signup: "Prosimy, żeby każda osoba osobno podała swoje preferencje.",
      confirm: "Potwierdź obecność",
      newtab: "otwiera się w nowej karcie",
      "close-title": "Double the love. Double the party!",
      "close-line": "See you on the dancefloor.",
      strip: "Johanna, Joanna, Liesbeth i Kenny.",
      copy: "Kopiuj IBAN",
      copied: "Skopiowano",
      "count-label": "Jeszcze",
      "count-done": "Impreza się zaczęła.",
      "count-days": "dni",
      "count-hours": "godz.",
      "count-mins": "min",
      "count-secs": "sek.",
    },
  };

  var lang = "nl";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasVT = "CSSViewTransitionRule" in window;
  var EVENT = new Date("2027-08-28T15:30:00+02:00");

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

  function t(key) {
    return (STR[lang] || STR.nl)[key] || STR.nl[key] || "";
  }

  function applyLang(code) {
    lang = code === "pl" ? "pl" : "nl";
    var dict = STR[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.classList.contains("is-copied")) {
        el.textContent = "✓ " + t("copied");
        return;
      }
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
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-lang") === lang ? "true" : "false"
      );
    });
    var q = lang === "pl" ? "?lang=pl" : "";
    document.querySelectorAll("[data-enter]").forEach(function (link) {
      link.setAttribute("href", "festival.html" + q);
    });
    document.querySelectorAll("a.brand").forEach(function (link) {
      link.setAttribute("href", "index.html" + q);
    });
    paintCountdown();
  }

  applyLang(currentLang());

  window.addEventListener("pageshow", function () {
    document.body.classList.remove("is-leaving");
    applyLang(currentLang());
  });

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.getAttribute("data-lang") === "pl" ? "pl" : "nl";
      try {
        localStorage.setItem("jb-lang", code);
      } catch (e) {}
      try {
        var url = new URL(window.location.href);
        if (code === "pl") url.searchParams.set("lang", "pl");
        else url.searchParams.delete("lang");
        history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (e) {}
      applyLang(code);
    });
  });

  document.querySelectorAll("[data-enter]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (
        reduce ||
        hasVT ||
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
      }, 210);
    });
  });

  function tick(value, label) {
    return (
      '<span class="tick"><strong>' +
      value +
      "</strong><small>" +
      label +
      "</small></span>"
    );
  }

  function paintCountdown() {
    var nodes = document.querySelectorAll("[data-countdown]");
    if (!nodes.length) return;
    var now = Date.now();
    var diff = EVENT.getTime() - now;
    var html;
    if (diff <= 0) {
      html = '<p class="clock-done">' + t("count-done") + "</p>";
    } else {
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var mins = Math.floor((diff % 3600000) / 60000);
      var secs = Math.floor((diff % 60000) / 1000);
      html =
        '<p class="clock-label">' +
        t("count-label") +
        '</p><div class="clock-row">' +
        tick(days, t("count-days")) +
        tick(hours, t("count-hours")) +
        tick(mins, t("count-mins")) +
        tick(secs, t("count-secs")) +
        "</div>";
    }
    nodes.forEach(function (el) {
      el.innerHTML = html;
    });
  }

  paintCountdown();
  window.setInterval(paintCountdown, 1000);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) paintCountdown();
  });

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(area);
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-copy");
      var target = document.querySelector('[data-account="' + key + '"]');
      var value = target ? target.textContent.trim() : "";
      if (!value) return;
      var done = function () {
        if (btn._copyTimer) window.clearTimeout(btn._copyTimer);
        btn.classList.add("is-copied");
        if (target) target.classList.add("is-copied");
        btn.textContent = "✓ " + t("copied");
        btn._copyTimer = window.setTimeout(function () {
          btn.classList.remove("is-copied");
          if (target) target.classList.remove("is-copied");
          btn.textContent = t("copy");
          btn._copyTimer = null;
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
          fallbackCopy(value);
          done();
        });
      } else {
        fallbackCopy(value);
        done();
      }
    });
  });

  var tickets = document.querySelectorAll(".deck > .tkt");
  if (tickets.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      tickets.forEach(function (el) {
        el.classList.add("is-in");
      });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px" }
      );
      tickets.forEach(function (el) {
        io.observe(el);
      });
    }
  }

  var festival = window.FESTIVAL;
  if (!festival) return;

  var form = document.getElementById("form-link");
  if (form && festival.formUrl) form.href = festival.formUrl;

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
