/* Android: Play Store'a yönlendir. /i/<kod> için referrer ile kod taşınır (davranış önceki hosting ile aynı). iOS: Associated Domains uygulamayı açar, yüklü değilse sayfa görünür. */
(function () {
  var play = document.body.getAttribute("data-play");
  if (!play || play.indexOf("http") !== 0 || !/android/i.test(navigator.userAgent)) return;
  var p = location.pathname.split("/");
  var u = play;
  if (p[1] === "i") u += (u.indexOf("?") > -1 ? "&" : "?") + "referrer=" + encodeURIComponent("code=" + (p[2] || ""));
  location.replace(u);
})();
