(function () {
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
