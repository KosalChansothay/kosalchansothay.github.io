(function () {
  "use strict";

  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-reading-card]"));
  var filters = Array.prototype.slice.call(document.querySelectorAll("[data-topic]"));
  var search = document.getElementById("reading-search");
  var count = document.getElementById("reading-result-count");
  var empty = document.getElementById("reading-empty");
  var selectedTopic = "all";

  if (!cards.length || !search || !count || !empty) return;

  function updateResults() {
    var query = search.value.trim().toLowerCase();
    var visibleCount = 0;

    cards.forEach(function (card) {
      var topics = (card.getAttribute("data-topics") || "").split("||");
      var text = card.getAttribute("data-search") || "";
      var matchesTopic = selectedTopic === "all" || topics.indexOf(selectedTopic) !== -1;
      var matchesQuery = !query || text.indexOf(query) !== -1;
      var visible = matchesTopic && matchesQuery;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    count.textContent = visibleCount + (visibleCount === 1 ? " paper" : " papers");
    empty.hidden = visibleCount !== 0;
  }

  filters.forEach(function (filter) {
    filter.addEventListener("click", function () {
      selectedTopic = filter.getAttribute("data-topic") || "all";
      filters.forEach(function (button) {
        var active = button === filter;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", active ? "true" : "false");
      });
      updateResults();
    });
  });

  search.addEventListener("input", updateResults);
  updateResults();
})();
