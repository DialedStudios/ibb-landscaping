(function () {
  var jobs = ["Landscaping", "Xeriscaping", "Walls and steel", "Pavers", "Covers", "Turf and light"];
  var dialog = document.createElement("dialog");
  dialog.className = "ask";
  dialog.innerHTML = '<form method="dialog"><p class="ask-title">Book the Call</p><label>Name<input name="name" required autocomplete="name"></label><label>Phone<input name="phone" required autocomplete="tel" inputmode="tel"></label><label>Where is the house?<select name="area"><option value="austin">Around Austin</option><option value="other">Somewhere else</option></select></label><label>Job<select name="job"></select></label><label>Can we walk the yard soon?<select name="walk"><option value="yes">Yes</option><option value="later">Not yet</option></select></label><p class="ask-result" data-result></p><div class="ask-actions"><button type="button" data-close>Close</button><button type="submit" value="send">Send to Isaiah</button></div></form>';
  document.body.appendChild(dialog);
  var jobSelect = dialog.querySelector('[name="job"]');
  jobs.forEach(function (job) {
    var option = document.createElement("option");
    option.value = job;
    option.textContent = job;
    jobSelect.appendChild(option);
  });

  function open(job) {
    if (job) jobSelect.value = job;
    dialog.querySelector("[data-result]").textContent = "";
    dialog.showModal();
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-inquire]");
    if (!trigger) return;
    event.preventDefault();
    open(trigger.getAttribute("data-job") || "");
  });
  dialog.querySelector("[data-close]").addEventListener("click", function () { dialog.close(); });
  dialog.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(event.target);
    var deal = window.IbbDeals.add({
      name: data.get("name"),
      phone: data.get("phone"),
      area: data.get("area"),
      job: data.get("job"),
      walk: data.get("walk")
    });
    dialog.querySelector("[data-result]").textContent = deal.qualify + ". Isaiah was notified. " + deal.reason;
    event.target.reset();
  });
})();
