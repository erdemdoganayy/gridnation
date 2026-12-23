/* Apple Smart App Banner: app-argument = açılan sayfanın tam URL'si. <head> içinde senkron yüklenmeli (defer/async yok). Satır içi betik CSP'ye takılır. */
(function () {
  var m = document.createElement("meta");
  m.name = "apple-itunes-app";
  m.content = "app-id=6846831626, app-argument=" + location.href.replace(/,/g, "%2C");
  document.head.appendChild(m);
})();
