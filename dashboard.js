(function () {
  var stages = [
    ["new", "New"],
    ["qualifying", "Qualifying"],
    ["proposal", "Proposal"],
    ["negotiation", "Negotiation"],
    ["won", "Won"],
    ["lost", "Lost"]
  ];
  var filter = "All";
  var seen = {};
  var board = document.querySelector("[data-board]");
  var flash = document.querySelector("[data-flash]");

  function deals() {
    return window.IbbDeals.load();
  }

  function paint() {
    var list = deals().filter(function (deal) {
      return filter === "All" || deal.qualify === filter;
    });
    board.innerHTML = stages.map(function (pair) {
      var cards = list.filter(function (deal) { return deal.stage === pair[0]; });
      var body = cards.length
        ? cards.map(card).join("")
        : '<p class="empty">No deals</p>';
      return '<section class="col"><h2>' + pair[1] + " " + cards.length + "</h2>" + body + "</section>";
    }).join("");
  }

  function card(deal) {
    return '<article class="card"><span class="tag">' + deal.qualify + '</span><b>' + escape(deal.name) + '</b><p>' + escape(deal.job) + " · " + escape(deal.area) + "<br>" + escape(deal.phone) + "<br>" + escape(deal.reason) + '</p><button type="button" data-move="' + deal.id + '">Next</button></article>';
  }

  function escape(value) {
    return String(value).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function notify(deal) {
    flash.hidden = false;
    flash.textContent = "Isaiah notified · " + deal.name + " · " + deal.qualify;
  }

  function watch() {
    deals().forEach(function (deal) {
      if (!seen[deal.id]) {
        if (Object.keys(seen).length) notify(deal);
        seen[deal.id] = true;
      }
    });
    paint();
  }

  document.querySelectorAll("[data-filter]").forEach(function (button) {
    button.addEventListener("click", function () {
      filter = button.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function (item) {
        item.classList.toggle("is-on", item === button);
      });
      paint();
    });
  });

  board.addEventListener("click", function (event) {
    var button = event.target.closest("[data-move]");
    if (!button) return;
    var order = stages.map(function (pair) { return pair[0]; });
    var list = window.IbbDeals.load();
    var deal = list.find(function (item) { return item.id === button.getAttribute("data-move"); });
    if (!deal) return;
    var next = order[Math.min(order.indexOf(deal.stage) + 1, order.length - 1)];
    deal.stage = next;
    window.IbbDeals.save(list);
    paint();
  });

  deals().forEach(function (deal) { seen[deal.id] = true; });
  paint();
  window.addEventListener("storage", function (event) {
    if (event.key === window.IbbDeals.key) watch();
  });
  setInterval(watch, 1000);
})();
