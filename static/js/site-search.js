(function () {
  var form = document.querySelector(".site-search");
  var input = document.getElementById("site-search");
  var icon = form && form.querySelector(".search-icon");
  var results = form && form.querySelector(".search-results");
  var list = form && form.querySelector(".search-results__items");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
    });
  }
  var logo = document.getElementById("logo");
  function setLogoWidth() {
    if (!logo || !form) return;
    form.style.setProperty("--logo-w", logo.offsetWidth + "px");
  }
  function stretchSearch() {
    var nav = document.getElementById("nav");
    if (!nav || !logo || !input) return;
    var start = logo.getBoundingClientRect().left;
    var navBox = nav.getBoundingClientRect();
    var end = navBox.width ? navBox.left : icon.getBoundingClientRect().left;
    input.style.width = Math.max(0, end - start - 40) + "px";
  }
  setLogoWidth();
  stretchSearch();
  window.addEventListener("resize", function () {
    setLogoWidth();
    stretchSearch();
  });
  function closeSearch() {
    input.value = "";
    if (results) results.hidden = true;
    if (list) list.replaceChildren();
    form.classList.remove("is-open");
    icon.setAttribute("aria-expanded", "false");
  }
  if (icon && input && form) {
    icon.addEventListener("mousedown", function (event) {
      event.preventDefault();
    });
    icon.addEventListener("click", function () {
      if (form.classList.contains("is-open")) {
        closeSearch();
        return;
      }
      form.classList.add("is-open");
      icon.setAttribute("aria-expanded", "true");
      stretchSearch();
      input.focus();
    });
    input.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      closeSearch();
    });
    input.addEventListener("blur", function () {
      setTimeout(function () {
        if (input.value.trim()) return;
        if (form.contains(document.activeElement)) return;
        form.classList.remove("is-open");
        icon.setAttribute("aria-expanded", "false");
        if (results) results.hidden = true;
      }, 150);
    });
  }
  if (!input || !results || !list || !window.searchIndex || typeof elasticlunr === "undefined") return;
  var index = elasticlunr.Index.load(window.searchIndex);

  input.addEventListener("input", function () {
    var term = input.value.trim();
    list.replaceChildren();
    if (!term) {
      results.hidden = true;
      return;
    }
    var found = index.search(term, {
      bool: "OR",
      expand: true,
      fields: { title: { boost: 2 }, description: { boost: 1 }, body: { boost: 1 } },
    });
    var seen = {};
    found.forEach(function (item) {
      if (!item.ref || seen[item.ref]) return;
      seen[item.ref] = true;
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = item.ref;
      link.textContent = (item.doc && item.doc.title) || item.ref;
      li.appendChild(link);
      list.appendChild(li);
    });
    if (list.childElementCount === 0) {
      var empty = document.createElement("li");
      empty.textContent = "No such content.";
      list.appendChild(empty);
    }
    results.hidden = false;
  });
})();
