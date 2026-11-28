(function () {
  document.documentElement.classList.add("js");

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
      booth: "Fotostrip: druk om het volgende frame te bekijken",
      "booth-hint": "Druk op de strip",
      calendar: "Zet in je agenda",
      copy: "Kopieer IBAN",
      copied: "Gekopieerd",
      reel: "Photobooth",
      "reel-label": "Photobooth",
      "reel-hint": "Tik voor de volgende foto",
      "reel-btn": "Volgende fotostrook",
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
      booth: "Fotopasek: naciśnij, by zobaczyć kolejną klatkę",
      "booth-hint": "Naciśnij pasek",
      calendar: "Dodaj do kalendarza",
      copy: "Kopiuj IBAN",
      copied: "Skopiowano",
      reel: "Photobooth",
      "reel-label": "Photobooth",
      "reel-hint": "Dotknij, by zobaczyć kolejne zdjęcie",
      "reel-btn": "Kolejny kadr",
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
    document.querySelectorAll("a.mark").forEach(function (link) {
      link.setAttribute("href", "index.html" + q);
    });
    paintCountdown();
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

  document.querySelectorAll("[data-booth]").forEach(function (booth) {
    booth.addEventListener("click", function () {
      var frame = (Number(booth.getAttribute("data-frame")) + 1) % 3;
      booth.setAttribute("data-frame", String(frame));
    });
  });

  var reelFrames = [];
  for (var r = 1; r <= 27; r += 1) {
    reelFrames.push("assets/web/reel-" + String(r).padStart(2, "0") + ".jpg");
  }
  document.querySelectorAll("[data-reel]").forEach(function (reel) {
    var img = reel.querySelector("[data-reel-frame]");
    var num = reel.querySelector("[data-reel-n]");
    var total = reel.querySelector("[data-reel-total]");
    var mark = reel.querySelector(".reel-mark");
    var btn = reel.querySelector("[data-reel-btn]");
    var i = 0;
    if (!img || !btn) return;
    if (total) total.textContent = String(reelFrames.length);
    if (num) num.textContent = "1";
    btn.addEventListener("click", function () {
      i = (i + 1) % reelFrames.length;
      img.src = reelFrames[i];
      if (num) num.textContent = String(i + 1);
      if (mark) mark.style.transform = "scaleX(" + (i + 1) / reelFrames.length + ")";
      if (!reduce) {
        img.classList.remove("is-print");
        void img.offsetWidth;
        img.classList.add("is-print");
      }
    });
  });

  function icsStamp(date) {
    function pad(n) {
      return String(n).padStart(2, "0");
    }
    return (
      date.getUTCFullYear() +
      pad(date.getUTCMonth() + 1) +
      pad(date.getUTCDate()) +
      "T" +
      pad(date.getUTCHours()) +
      pad(date.getUTCMinutes()) +
      pad(date.getUTCSeconds()) +
      "Z"
    );
  }

  function calendarBody() {
    var end = new Date(EVENT.getTime() + 10.5 * 60 * 60 * 1000);
    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//JOJO'S & BENNY//Festival//NL",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:jojo-benny-20270828@wedding-final",
      "DTSTAMP:" + icsStamp(new Date()),
      "DTSTART:" + icsStamp(EVENT),
      "DTEND:" + icsStamp(end),
      "SUMMARY:JOJO'S & BENNY",
      "LOCATION:Pottemaecker\\, Loweg 2\\, 8377 Meetkerke",
      "DESCRIPTION:Elk apart\\, samen één feest. Welkom vanaf 15:30.",
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
  }

  var calendarFile = "jojo-benny.ics";
  document.querySelectorAll("[data-calendar]").forEach(function (link) {
    link.setAttribute("href", calendarFile);
    link.removeAttribute("download");
    link.addEventListener("click", function (event) {
      var mobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || "");
      if (!mobile) {
        event.preventDefault();
        var blob = new Blob([calendarBody()], {
          type: "text/calendar;charset=utf-8",
        });
        var url = URL.createObjectURL(blob);
        var temp = document.createElement("a");
        temp.href = url;
        temp.download = calendarFile;
        document.body.appendChild(temp);
        temp.click();
        temp.remove();
        window.setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 1000);
        return;
      }
      // Mobile: open the real .ics file so the phone calendar can import it.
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

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-copy");
      var target = document.querySelector('[data-account="' + key + '"]');
      var value = target ? target.textContent.trim() : "";
      if (!value) return;
      var done = function () {
        btn.textContent = t("copied");
        window.setTimeout(function () {
          btn.textContent = t("copy");
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
          done();
        });
      } else {
        done();
      }
    });
  });

  if (!reduce && "IntersectionObserver" in window) {
    document.querySelectorAll(".stamps, .poster-art, .reel, .close-frame").forEach(function (el) {
      el.classList.add("is-waiting");
    });
    var watcher = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          entry.target.classList.remove("is-waiting");
          watcher.unobserve(entry.target);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".is-waiting").forEach(function (el) {
      watcher.observe(el);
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
