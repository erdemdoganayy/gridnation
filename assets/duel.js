/* Düello davet sayfası. Metinler shared/strings duel.web.* kaynağından; strings değişirse bu bloğu güncelle. */
(function () {
  var S = {"tr": {"duel.web.title": "{nick} seni düelloya çağırdı", "duel.web.body": "{size} bulmaca. Gridnation'ı indir, hesabını aç ve düelloya katıl.", "duel.web.ios": "App Store'dan indir", "duel.web.openapp": "Uygulamada aç", "duel.web.android": "Google Play'den indir", "duel.web.androidsoon": "Android sürümü yakında", "duel.web.expired": "Bu davetin süresi doldu. {nick} yeni bir davet gönderebilir.", "duel.web.code": "Link açılmazsa uygulamada Düello sekmesinden “Davet kodunu gir” deyip {code} yaz."}, "en": {"duel.web.title": "{nick} challenged you to a duel", "duel.web.body": "A {size} puzzle. Get Gridnation, sign in and join the duel.", "duel.web.ios": "Download on the App Store", "duel.web.openapp": "Open in app", "duel.web.android": "Get it on Google Play", "duel.web.androidsoon": "Android version coming soon", "duel.web.expired": "This invite has expired. {nick} can send you a new one.", "duel.web.code": "If the link does not open, go to the Duel tab in the app, choose “Enter invite code” and type {code}."}, "de": {"duel.web.title": "{nick} hat dich zum Duell herausgefordert", "duel.web.body": "Ein {size}-Rätsel. Hol dir Gridnation, melde dich an und tritt dem Duell bei.", "duel.web.ios": "Laden im App Store", "duel.web.openapp": "In der App öffnen", "duel.web.android": "Jetzt bei Google Play", "duel.web.androidsoon": "Android-Version folgt bald", "duel.web.expired": "Diese Einladung ist abgelaufen. {nick} kann dir eine neue schicken.", "duel.web.code": "Falls sich der Link nicht öffnet, geh in der App zum Tab „Duell“, wähle „Einladungscode eingeben“ und tippe {code} ein."}, "fr": {"duel.web.title": "{nick} t'a défié en duel", "duel.web.body": "Une grille {size}. Télécharge Gridnation, connecte-toi et rejoins le duel.", "duel.web.ios": "Télécharger sur l'App Store", "duel.web.openapp": "Ouvrir dans l'appli", "duel.web.android": "Disponible sur Google Play", "duel.web.androidsoon": "Version Android bientôt disponible", "duel.web.expired": "Cette invitation a expiré. {nick} peut t'en envoyer une nouvelle.", "duel.web.code": "Si le lien ne s'ouvre pas, va dans l'onglet Duel de l'appli, choisis « Saisir le code d'invitation » et tape {code}."}, "es": {"duel.web.title": "{nick} te retó a un duelo", "duel.web.body": "Un puzle {size}. Consigue Gridnation, inicia sesión y únete al duelo.", "duel.web.ios": "Descargar en el App Store", "duel.web.openapp": "Abrir en la app", "duel.web.android": "Disponible en Google Play", "duel.web.androidsoon": "Versión de Android próximamente", "duel.web.expired": "Esta invitación caducó. {nick} puede enviarte una nueva.", "duel.web.code": "Si el enlace no se abre, ve a la pestaña Duelo de la app, elige “Introduce el código de invitación” y escribe {code}."}, "it": {"duel.web.title": "{nick} ti ha sfidato a duello", "duel.web.body": "Un puzzle {size}. Scarica Gridnation, accedi ed entra nel duello.", "duel.web.ios": "Scarica dall'App Store", "duel.web.openapp": "Apri nell'app", "duel.web.android": "Disponibile su Google Play", "duel.web.androidsoon": "Versione Android in arrivo", "duel.web.expired": "Questo invito è scaduto. {nick} può mandartene uno nuovo.", "duel.web.code": "Se il link non si apre, vai alla scheda Duello nell'app, scegli “Inserisci il codice d'invito” e scrivi {code}."}, "pt-BR": {"duel.web.title": "{nick} desafiou você para um duelo", "duel.web.body": "Um quebra-cabeça {size}. Baixe o Gridnation, entre na sua conta e participe do duelo.", "duel.web.ios": "Baixar na App Store", "duel.web.openapp": "Abrir no app", "duel.web.android": "Disponível no Google Play", "duel.web.androidsoon": "Versão para Android em breve", "duel.web.expired": "Este convite expirou. {nick} pode enviar um novo para você.", "duel.web.code": "Se o link não abrir, vá até a aba Duelo no app, escolha “Digite o código de convite” e digite {code}."}, "ja": {"duel.web.title": "{nick}さんからデュエルを挑まれました", "duel.web.body": "{size}のパズルです。Gridnationを入手し、サインインしてデュエルに参加しましょう。", "duel.web.ios": "App Storeでダウンロード", "duel.web.openapp": "アプリで開く", "duel.web.android": "Google Playで手に入れよう", "duel.web.androidsoon": "Android版は近日公開", "duel.web.expired": "この招待は期限切れです。{nick}さんに新しい招待を送ってもらいましょう。", "duel.web.code": "リンクが開かない場合は、アプリの「デュエル」タブで「招待コードを入力」を選び、{code}と入力してください。"}, "ko": {"duel.web.title": "{nick} 님이 대결을 신청했어요", "duel.web.body": "{size} 퍼즐이에요. Gridnation을 받고 로그인해서 대결에 참여해 보세요.", "duel.web.ios": "App Store에서 다운로드", "duel.web.openapp": "앱에서 열기", "duel.web.android": "Google Play에서 받기", "duel.web.androidsoon": "Android 버전 출시 예정", "duel.web.expired": "이 초대는 만료됐어요. {nick} 님에게 새 초대를 보내 달라고 해 보세요.", "duel.web.code": "링크가 열리지 않으면 앱의 대결 탭에서 “초대 코드 입력”을 선택하고 {code}를 입력하세요."}};
  var L = ["tr", "en", "de", "fr", "es", "it", "pt-BR", "ja", "ko"], b = String(navigator.language || "").replace(/_/g, "-").toLowerCase().split("-")[0], l = b === "pt" ? "pt-BR" : (L.indexOf(b) >= 0 ? b : "en"), T = S[l];
  var m = location.pathname.match(/\/duel\/([^\/?#]+)/);
  var code = m ? decodeURIComponent(m[1]).toUpperCase() : "";
  var IOS = "https://apps.apple.com/app/id6846831626";
  /* Android uygulaması Play'de yayına çıkınca tek değişiklik: ANDROID_LIVE = true. */
  var ANDROID_LIVE = false;
  var AND = "https://play.google.com/store/apps/details?id=com.doganaydeveloper.gridnation";
  function f(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? "" : o[k]; }); }
  function $(id) { return document.getElementById(id); }
  function links() {
    var s = $("s");
    if (code && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
      var o = document.createElement("a");
      o.className = "btn cta2"; o.href = "gridnation://duel/" + encodeURIComponent(code); o.textContent = T["duel.web.openapp"];
      s.appendChild(o);
    }
    [[IOS, T["duel.web.ios"]], [AND, T["duel.web.android"]]].forEach(function (x, i) {
      if (i === 1 && !ANDROID_LIVE) {
        var p = document.createElement("p");
        p.className = "muted"; p.textContent = T["duel.web.androidsoon"];
        s.appendChild(p);
        return;
      }
      var a = document.createElement("a");
      a.className = "btn " + (s.querySelector(".cta2") ? "btn2" : "cta2"); a.href = x[0]; a.textContent = x[1];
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
  if (ANDROID_LIVE && /android/i.test(navigator.userAgent) && code) {
    setTimeout(function () { location.replace(AND + "&referrer=" + encodeURIComponent("duel=" + code)); }, 1500);
  }
})();
