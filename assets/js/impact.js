/* ALTRAWARE — impact portfolio filters */
(function () {
  "use strict";
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("#impact-grid .work-card"));
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var category = button.getAttribute("data-filter");
      buttons.forEach(function (item) { item.classList.toggle("active", item === button); });
      cards.forEach(function (card) {
        var visible = category === "all" || card.getAttribute("data-cat") === category;
        card.classList.toggle("filtered-out", !visible);
      });
    });
  });
})();