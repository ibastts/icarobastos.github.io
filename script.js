document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  // Init AOS animations
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 900,
      once: true,
      disable: "mobile",
    });
  }

  var header = document.querySelector("header.navbar-fixed-top");
  var progressBar = document.getElementById("scroll-progress");
  var backToTop = document.getElementById("back-to-top");
  var sections = Array.prototype.slice.call(document.querySelectorAll(".section"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("header nav a"));

  function updateScrollState() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    var winH = window.innerHeight;
    var docH = document.documentElement.scrollHeight;
    var total = docH - winH;
    var pct = total > 0 ? Math.min(100, Math.max(0, (scrollY / total) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = pct + "%";
    }
    if (header) {
      header.classList.toggle("bg-nav", scrollY > 80);
    }
    if (backToTop) {
      backToTop.classList.toggle("show-btn", scrollY > 300);
    }

    var activeId = "home";
    if (scrollY + winH >= docH - 60) {
      activeId = "contact";
    } else {
      var navH = header ? header.offsetHeight : 65;
      for (var i = 0; i < sections.length; i++) {
        var sec = sections[i];
        var top = sec.offsetTop - navH - 30;
        if (scrollY >= top) {
          activeId = sec.id;
        }
      }
    }

    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("active", isMatch);
    });
  }

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // Smooth tactile toggle on skill pills
  var skillPills = Array.prototype.slice.call(document.querySelectorAll(".skill-pill"));
  skillPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      pill.classList.toggle("is-selected");
    });
  });

  // Portfolio category filter
  var filterLinks = Array.prototype.slice.call(document.querySelectorAll(".portfolio_filter a"));
  var projectCols = Array.prototype.slice.call(document.querySelectorAll(".portfolio-col"));

  filterLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      filterLinks.forEach(function (item) {
        item.classList.remove("active");
      });
      link.classList.add("active");

      var filter = link.getAttribute("data-filter");
      projectCols.forEach(function (col) {
        var cats = (col.getAttribute("data-categories") || "").split(/\s+/);
        var show = filter === "*" || cats.indexOf(filter) !== -1;
        col.classList.toggle("is-hidden", !show);
      });
    });
  });
});
