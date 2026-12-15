(function () {
  var dialog = document.querySelector("[data-lightbox]");
  var shot = dialog.querySelector("img");
  var caption = dialog.querySelector("p");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motionKey = "ibb-motion-off";
  var motionToggle = document.querySelector("[data-motion-toggle]");

  if (motionToggle) {
    motionToggle.hidden = false;
    if (reduce || localStorage.getItem(motionKey) === "1") {
      document.documentElement.classList.add("no-motion");
      motionToggle.textContent = "Motion on";
    }
    motionToggle.addEventListener("click", function () {
      var off = document.documentElement.classList.toggle("no-motion");
      localStorage.setItem(motionKey, off ? "1" : "0");
      motionToggle.textContent = off ? "Motion on" : "Motion off";
    });
  }

  document.querySelectorAll("[data-zoom]").forEach(function (button) {
    button.addEventListener("click", function () {
      var img = button.querySelector("img");
      shot.src = img.currentSrc || img.src;
      shot.alt = img.alt;
      caption.textContent = button.getAttribute("data-caption") || "";
      dialog.showModal();
    });
  });

  dialog.querySelector("[data-close]").addEventListener("click", function () {
    dialog.close();
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  function motionAllowed() {
    return !reduce && !document.documentElement.classList.contains("no-motion");
  }

  var nodes = document.querySelectorAll("[data-rise]");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    nodes.forEach(function (node) {
      if (motionAllowed()) observer.observe(node);
      else node.classList.add("is-in");
    });
  } else {
    nodes.forEach(function (node) {
      node.classList.add("is-in");
    });
  }

  if (!motionAllowed()) return;

  var heroImg = document.querySelector("[data-hero-img]");
  var hero = document.querySelector("[data-hero]");
  var chapters = document.querySelectorAll("[data-parallax] img");
  var ticking = false;

  function onScroll() {
    if (!motionAllowed() || ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      if (heroImg && hero && y < window.innerHeight * 1.2) {
        heroImg.style.transform =
          "scale(1.06) translate3d(0, " + y * 0.14 + "px, 0)";
      }
      chapters.forEach(function (img) {
        var rect = img.parentElement.getBoundingClientRect();
        var mid = rect.top + rect.height * 0.5 - window.innerHeight * 0.5;
        var shift = Math.max(-40, Math.min(40, mid * 0.06));
        img.style.transform = "scale(1.08) translate3d(0, " + shift + "px, 0)";
      });
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();