/* Düello davet sayfası. Metinler shared/strings duel.web.* kaynağından; strings değişirse bu bloğu güncelle. */
(function () {
  var S = {"tr": {"duel.web.title": "{nick} seni düelloya çağırdı", "duel.web.body": "{size} bulmaca. Gridnation'ı indir, hesabını aç ve düelloya katıl.", "duel.web.ios": "App Store'dan indir", "duel.web.android": "Google Play'den indir", "duel.web.expired": "Bu davetin süresi doldu. {nick} yeni bir davet gönderebilir.", "duel.web.code": "Link açılmazsa uygulamada Düello sekmesinden “Davet kodunu gir” deyip {code} yaz."}, "en": {"duel.web.title": "{nick} challenged you to a duel", "duel.web.body": "A {size} puzzle. Get Gridnation, sign in and join the duel.", "duel.web.ios": "Download on the App Store", "duel.web.android": "Get it on Google Play", "duel.web.expired": "This invite has expired. {nick} can send you a new one.", "duel.web.code": "If the link does not open, go to the Duel tab in the app, choose “Enter invite code” and type {code}."}};
  var l = /^tr/i.test(navigator.language) ? "tr" : "en", T = S[l];
  var m = location.pathname.match(/\/duel\/([^\/?#]+)/);
  var code = m ? decodeURIComponent(m[1]).toUpperCase() : "";
  var IOS = "https://apps.apple.com/";
  var AND = "https://play.google.com/store/apps/details?id=com.doganaydeveloper.gridnation";
  function f(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? "" : o[k]; }); }
  function $(id) { return document.getElementById(id); }
  function links() {
    var s = $("s");
    [[IOS, T["duel.web.ios"]], [AND, T["duel.web.android"]]].forEach(function (x) {
      var a = document.createElement("a");
      a.className = "btn"; a.href = x[0]; a.textContent = x[1];
      s.appendChild(a);
    });
  }
  document.documentElement.lang = l;
  fetch("/api/duelPreview?code=" + encodeURIComponent(code)).then(function (r) { return r.json(); }).then(function (p) {
    var nick = p.nick || "";
    if (p.state === "open") {
      $("t").textContent = f(T["duel.web.title"], { nick: nick });
      $("b").textContent = f(T["duel.web.body"], { size: p.n + "x" + p.n });
      $("c").textContent = f(T["duel.web.code"], { code: code });
    } else {
      $("b").textContent = f(T["duel.web.expired"], { nick: nick });
    }
    links();
  }).catch(links);
  if (/android/i.test(navigator.userAgent) && code) {
    setTimeout(function () { location.replace(AND + "&referrer=" + encodeURIComponent("duel=" + code)); }, 1500);
  }
})();
