(function () {
  var KEY = "eniwala-visit";

  function readSide() {
    try { return localStorage.getItem(KEY); } catch (err) { return null; }
  }
  function writeSide(side) {
    try { localStorage.setItem(KEY, side); } catch (err) { /* private mode */ }
  }

  document.querySelectorAll("[data-choose]").forEach(function (el) {
    el.addEventListener("click", function () {
      writeSide(el.getAttribute("data-choose"));
    });
  });

  var cont = document.querySelector("[data-continue]");
  if (cont) {
    var side = readSide();
    if (side === "personal" || side === "formal") {
      var href = side === "personal" ? "/personal.html" : "/professional.html";
      var label = side === "personal" ? "the personal side" : "the professional side";
      cont.classList.add("is-on");
      cont.innerHTML = 'Last time you opened <a href="' + href + '">' + label + "</a>. You can choose again.";
    }
  }
})();
