/* Ana sayfa oynanis videosu: azaltilmis hareket tercihinde otomatik oynatmaz; oynat/duraklat dugmesi her zaman vardir. */
(function () {
  var v = document.getElementById("demo-video");
  var b = document.getElementById("demo-toggle");
  if (!v || !b) return;
  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  function sync() {
    var playing = !v.paused && !v.ended;
    b.setAttribute("data-state", playing ? "playing" : "paused");
    b.setAttribute("aria-label", playing ? b.getAttribute("data-pause") : b.getAttribute("data-play"));
  }
  function stop() { v.pause(); try { v.currentTime = 0; } catch (e) {} sync(); }
  v.addEventListener("play", sync);
  v.addEventListener("pause", sync);
  v.addEventListener("ended", sync);
  b.addEventListener("click", function () {
    if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(sync); } else { v.pause(); }
  });
  if (mq && mq.matches) stop();
  if (mq && mq.addEventListener) mq.addEventListener("change", function (e) { if (e.matches) stop(); });
  sync();
})();
/* Tanitim videosu (sesli, otomatik oynatmaz): oynatilinca hero'daki sessiz oynanis videosu duraklar, ikisi ayni anda oynamaz. */
(function () {
  var v = document.getElementById("demo-video");
  if (!v) return;
  ["trailer-video", "trailer-video-v"].forEach(function (id) {
    var t = document.getElementById(id);
    if (t) t.addEventListener("play", function () { if (!v.paused) v.pause(); });
  });
})();
