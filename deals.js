(function () {
  var KEY = "ibb-deals-v1";

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function save(list) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  function qualify(input) {
    var area = input.area === "austin" ? "austin" : "other";
    var walk = input.walk === "yes" ? "yes" : "later";
    var job = String(input.job || "").trim();
    if (area !== "austin") {
      return { qualify: "Disqualified", stage: "lost", reason: "Not around Austin." };
    }
    if (!job) {
      return { qualify: "Needs info", stage: "new", reason: "No job picked." };
    }
    if (walk !== "yes") {
      return { qualify: "Needs info", stage: "new", reason: "Not ready for a walk yet." };
    }
    return { qualify: "Qualified", stage: "qualifying", reason: "Austin area, real job, ready to walk." };
  }

  function add(input) {
    var result = qualify(input);
    var deal = {
      id: "ibb-" + Date.now().toString(36),
      name: String(input.name || "").trim(),
      phone: String(input.phone || "").trim(),
      area: input.area === "austin" ? "Austin area" : "Somewhere else",
      job: String(input.job || "").trim(),
      walk: input.walk === "yes" ? "Can walk soon" : "Not yet",
      qualify: result.qualify,
      stage: result.stage,
      reason: result.reason,
      notified: "Isaiah",
      createdAt: new Date().toISOString()
    };
    var list = load();
    list.unshift(deal);
    save(list);
    return deal;
  }

  window.IbbDeals = { load: load, save: save, qualify: qualify, add: add, key: KEY };
})();
