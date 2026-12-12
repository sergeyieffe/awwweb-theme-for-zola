(function () {
  var input = document.getElementById("blog-search");
  var form = input && input.closest("form");
  var section = form && form.parentElement;
  var results = section && section.querySelector(".search-results");
  var list = section && section.querySelector(".search-results__items");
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
      bool: "AND",
      fields: { title: { boost: 2 }, body: { boost: 1 } },
    });
    found.forEach(function (item) {
      if (!item.ref || item.ref.indexOf("/blog/") === -1) return;
      if (item.ref.charAt(item.ref.length - 1) === "/" && item.ref.endsWith("/blog/")) return;
      var li = document.createElement("li");
      var link = document.createElement("a");
      link.href = item.ref;
      link.textContent = item.doc.title || item.ref;
      li.appendChild(link);
      list.appendChild(li);
    });
    if (list.childElementCount === 0) {
      var empty = document.createElement("li");
      empty.textContent = "No posts match.";
      list.appendChild(empty);
    }
    results.hidden = false;
  });
})();
