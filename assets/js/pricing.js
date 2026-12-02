/* ALTRAWARE — transparent project estimator */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var select = $("#estimate-type");
  if (!select) return;
  var boxes = Array.prototype.slice.call(document.querySelectorAll(".feature-option input[type=checkbox][value]"));
  var vatBox = $("#vat-toggle"), supportBox = $("#support-toggle");
  var fmt = function (n) { return "TSh " + Math.round(n).toLocaleString("en-US"); };
  var short = function (n) { return "TSh " + Math.round(n / 1000).toLocaleString("en-US") + "K"; };
  var labels = { website: "Website", app: "Web / Mobile App", system: "Business System" };
  var timelines = { website: "~1–2 weeks", app: "~4–6 weeks", system: "~6–10 weeks" };

  function update() {
    var base = Number(select.value) || 350000;
    var kind = select.options[select.selectedIndex].dataset.kind || "website";
    var featureTotal = 0, count = 0;
    boxes.forEach(function (box) { if (box.checked) { featureTotal += Number(box.value); count++; } });
    var subtotal = base + featureTotal;
    var complexity = Math.min(10, 2 + count);
    var contingency = Math.round(subtotal * .18);
    var preTax = subtotal + contingency;
    var vat = vatBox.checked ? Math.round(preTax * .18) : 0;
    var total = preTax + vat;
    var low = Math.round((subtotal + vatBox.checked * Math.round(subtotal * .18)) / 1000) * 1000;
    var high = total;

    $("#est-kind").textContent = labels[kind];
    $("#est-feature-count").textContent = count;
    $("#est-base").textContent = fmt(base);
    $("#est-features").textContent = fmt(featureTotal);
    $("#est-subtotal").textContent = fmt(subtotal);
    $("#est-contingency").textContent = fmt(contingency);
    $("#est-vat").textContent = fmt(vat);
    $("#est-vat-line").hidden = !vatBox.checked;
    $("#est-total").textContent = fmt(total);
    $("#est-complexity").textContent = complexity + "/10";
    $("#estimate-total").textContent = short(low) + "–" + short(high);
    $("#estimate-time").textContent = "⏱ " + timelines[kind] + " · includes design + training";
    $("#est-support-line").hidden = !supportBox.checked;
    var description = "I'm interested in a " + labels[kind].toLowerCase() + " project (" + short(low) + " – " + short(high) + "). Features: " + (count ? count + " selected" : "standard") + (supportBox.checked ? ". Include monthly support." : "") + (vatBox.checked ? " VAT included in estimate." : "");
    $("#estimate-link").href = "contact.html?estimate=" + encodeURIComponent(description);
  }
  [select, vatBox, supportBox].concat(boxes).forEach(function (input) { input.addEventListener("change", update); });
  update();
})();