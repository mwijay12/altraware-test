/* ALTRAWARE — platforms page: tabs + Faida POS demo */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = function (n) { return "TSh " + n.toLocaleString("en-US"); };

  /* tabs */
  $$(".tabs [data-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$(".tabs [data-tab]").forEach(function (b) { b.classList.toggle("active", b === btn); b.setAttribute("aria-selected", String(b === btn)); });
      $$(".tab-panel").forEach(function (p) { p.hidden = p.id !== "panel-" + btn.getAttribute("data-tab"); });
    });
  });

  /* POS */
  var ITEMS = [
    { name: "Chai ya Maziwa", price: 1500 },
    { name: "Mandazi (3)", price: 1000 },
    { name: "Chapati Maharage", price: 3000 },
    { name: "Pilau Nyama", price: 5000 },
    { name: "Soda Baridi", price: 2000 },
    { name: "Maji Dawa", price: 1000 }
  ];
  var grid = $("#pos-items");
  if (!grid) return;
  var cart = {};
  var pay = "M-PESA";
  var toast = $("#pos-toast"), toastTimer;

  ITEMS.forEach(function (it, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "pos-item";
    b.innerHTML = "<b>" + it.name + "</b><span>" + fmt(it.price) + "</span>";
    b.addEventListener("click", function () { cart[i] = (cart[i] || 0) + 1; render(); });
    grid.appendChild(b);
  });

  function totals() {
    var sub = 0;
    Object.keys(cart).forEach(function (i) { sub += ITEMS[i].price * cart[i]; });
    var vat = Math.round(sub * .18);
    return { sub: sub, vat: vat, total: sub + vat };
  }

  function render() {
    var lines = $("#pos-lines");
    var keys = Object.keys(cart).filter(function (i) { return cart[i] > 0; });
    if (!keys.length) {
      lines.innerHTML = '<p class="pos-empty">Cart is empty —<br>tap items to start a sale</p>';
    } else {
      lines.innerHTML = "";
      keys.forEach(function (i) {
        var it = ITEMS[i], row = document.createElement("div");
        row.className = "pos-line";
        row.innerHTML = '<span class="pl-name">' + it.name + '<span class="pl-qty">×' + cart[i] + '</span></span>' +
          '<span style="display:flex;align-items:baseline"><span class="pl-amt">' + fmt(it.price * cart[i]) + '</span><span class="pl-x" data-x="' + i + '" title="Remove one">−</span></span>';
        lines.appendChild(row);
      });
      $$(".pl-x", lines).forEach(function (x) {
        x.addEventListener("click", function () { var i = x.getAttribute("data-x"); cart[i]--; if (cart[i] <= 0) delete cart[i]; render(); });
      });
    }
    var t = totals();
    $("#pos-sub").textContent = fmt(t.sub);
    $("#pos-vat").textContent = fmt(t.vat);
    $("#pos-total").textContent = fmt(t.total);
    var charge = $("#pos-charge");
    charge.textContent = "Charge " + fmt(t.total);
    charge.disabled = t.total === 0;
  }

  $("#pos-clear").addEventListener("click", function () { cart = {}; render(); });
  $$("#pos-pay button").forEach(function (b) {
    b.addEventListener("click", function () { pay = b.getAttribute("data-pay"); $$("#pos-pay button").forEach(function (x) { x.classList.toggle("active", x === b); }); });
  });

  $("#pos-charge").addEventListener("click", function () {
    var t = totals(); if (!t.total) return;
    var charge = $("#pos-charge");
    charge.disabled = true;
    charge.textContent = pay === "CASH" ? "Recording sale…" : "Sending STK push…";
    setTimeout(function () {
      toast.innerHTML = "<b>" + (pay === "CASH" ? "Sale recorded" : "M-Pesa prompt sent") + "</b> · " + fmt(t.total) + " · Asante, demo only";
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3800);
      cart = {}; render();
    }, 1000);
  });

  render();
})();