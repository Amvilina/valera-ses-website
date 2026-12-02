(function () {
  var root = document.querySelector("[data-partners]");
  if (!root) return;

  var scroller = root.querySelector("[data-partners-scroller]");
  var track = root.querySelector(".partners-track");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var buttons = root.querySelectorAll("[data-partners-dir]");

  function stepSize() {
    var first = track.children[0];
    var next = track.children[1];
    if (!first) return 0;
    if (!next) return first.getBoundingClientRect().width;
    return next.offsetLeft - first.offsetLeft;
  }

  function updateButtons() {
    var max = scroller.scrollWidth - scroller.clientWidth;
    var left = scroller.scrollLeft;
    buttons.forEach(function (button) {
      var dir = Number(button.getAttribute("data-partners-dir"));
      button.disabled = dir < 0 ? left <= 1 : left >= max - 1;
    });
  }

  function move(dir) {
    var distance = dir * stepSize();
    if (reduce.matches) {
      scroller.scrollLeft += distance;
      updateButtons();
      return;
    }
    scroller.scrollBy({ left: distance, behavior: "smooth" });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      move(Number(button.getAttribute("data-partners-dir")));
    });
  });

  scroller.addEventListener("wheel", function (event) {
    if (event.deltaX !== 0) event.preventDefault();
  }, { passive: false });

  scroller.addEventListener("scroll", updateButtons);
  window.addEventListener("resize", updateButtons);
  window.addEventListener("load", updateButtons);
  updateButtons();
})();
