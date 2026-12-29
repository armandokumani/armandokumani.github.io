(function () {
  var root = document.documentElement;
  root.classList.add("js");

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Type the hero line once, like a terminal prompt
  var typed = document.querySelector(".typed");
  if (typed && !reduce) {
    var full = typed.textContent, n = 0;
    typed.textContent = "";
    var tick = function () {
      typed.textContent = full.slice(0, ++n);
      if (n < full.length) setTimeout(tick, 55);
    };
    setTimeout(tick, 350);
  }

  // Fade sections in as they scroll into view
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { observer.observe(el); });
  }

  // Underline the side-nav entry of the section in view
  var links = document.querySelectorAll(".side-nav a");
  if (links.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id || "top";
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".hero, main section[id]").forEach(function (s) { spy.observe(s); });
  }

  // Copy the email address
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy");
      var done = function () {
        button.textContent = "copied";
        setTimeout(function () { button.textContent = "copy"; }, 1800);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    });
  });
})();
