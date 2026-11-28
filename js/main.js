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
      }, 680);
    });
  });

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
    el.hidden = false;
  });

  var section = document.querySelector("[data-lineup-section]");
  var list = document.querySelector("[data-lineup]");
  var empty = document.querySelector("[data-lineup-empty]");
  var acts = festival.lineup || [];

  if (section && list && acts.length) {
    section.hidden = false;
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
