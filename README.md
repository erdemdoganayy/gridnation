# Gridnation web sitesi

Statik HTML + CSS (framework, dış CDN, izleme, çerez yok). Barındırma: Firebase Hosting, proje `gridnation-prod`, adres `https://<site>.web.app`.
Bu klasörün içeriği deponun kökü olur (`firebase.json` içinde `"public": "."`). Depoya konmayacak: `_onizleme/` (önizleme görselleri için, `.gitignore`'da; şu an boş).

## Klasör
- `index.html` (TR ana sayfa), `en/` (EN ana sayfa)
- `gizlilik/` + `privacy/`, `kosullar/` + `terms/`, `destek/` + `support/`, `hesap-sil/` + `delete-account/`
- `d/`, `i/`: bulmaca ve davet sayfaları. `/d/**` ve `/i/**` rewrite ile bu sayfalara düşer. Android'de `assets/redirect.js` Play'e yönlendirir (`/i/<kod>` için `referrer=code=<kod>` taşınır, önceki davranışla aynı). iOS'ta Associated Domains uygulamayı açar, yüklü değilse sayfa görünür.
- `404.html`, `robots.txt`, `sitemap.xml`
- `.well-known/apple-app-site-association` (paths `/d/*`, `/i/*`) ve `.well-known/assetlinks.json`
- `assets/`: CSS, ikon, 8 ekran görüntüsü (webp), `how-1..3.svg` ("Nasıl oynanır" çizimleri; 1. çizimde `prefers-reduced-motion` kapalıysa hafif animasyon), `redirect.js`. Toplam ~0,4 MB

İç linkler site köküne göredir (`/gizlilik/` gibi), alan adı içermez.

## Sabit değerler
Site adresi `https://gridnation.web.app`, Firebase Hosting sitesi `gridnation` (proje `gridnation-prod`), destek e-postası `doganaydeveloper@gmail.com`, geliştirici adı `Erdem Doğanay` doğrudan yazıldı. Adres bilerek yazılmadı (iletişim yalnızca e-posta).

## Yer tutucular (yayından önce değiştirilecek; tümünü bul: `grep -rn "{{" .`)
| Yer tutucu | Nerede | Anlamı |
|---|---|---|
| `{{APP_STORE_URL}}` | ana sayfalar, `d/`, `i/` | App Store uygulama linki |
| `{{PLAY_URL}}` | ana sayfalar, `d/`, `i/` | `https://play.google.com/store/apps/details?id=com.doganaydeveloper.gridnation` (`/i/` yönlendirmesi sonuna `&referrer=` ekler, bu yüzden `?id=` içermeli) |
| `{{MIN_AGE}}` | gizlilik (Çocuklar) | Yaş sınırı (App Store yaş derecelendirmesine göre) |
| `{{APPLE_TEAM_ID}}` | AASA | Apple Team ID |
| `{{ANDROID_SHA256}}` | assetlinks.json | Play uygulama imzalama anahtarının SHA-256 parmak izi. Upload anahtarı için ayrı parmak izi gerekiyorsa diziye eklenir |

Değiştirme örneği: `grep -rl '{{APPLE_TEAM_ID}}' . | xargs sed -i '' 's#{{APPLE_TEAM_ID}}#ABCDE12345#g'`

Mağaza rozetleri düz metin düğmedir; resmi rozet görselleri (Apple/Google marka kuralları) isteniyorsa ayrıca eklenmeli. Gizlilik sayfasındaki "Son güncelleme" tarihi sayfalarda sabit yazılıdır (5 Aralık 2026); yayın tarihinde güncelle (`gizlilik/`, `privacy/`, `kosullar/`, `terms/`).

## Yerelde önizleme
```
npx serve .
# ya da (Firebase CLI kuruluysa; target nedeniyle gerçek proje kimliği gerekir, emülatör ağ kullanmaz):
firebase emulators:start --only hosting --project gridnation-prod
```
(`--project demo-...` ile hosting target hata verir.) Rewrite ve başlık davranışı yalnızca emülatörde test edilir; `npx serve` bunları uygulamaz.

## Dağıtım
`firebase deploy --only hosting:site --project gridnation-prod` (yer tutucular doldurulduktan ve `.firebaserc` içindeki `gridnation` gerçek site adıyla değiştirildikten sonra). `firebase.json` yalnızca hosting içerir; `ignore` listesi README, `_onizleme/` vb. dosyaları yayından çıkarır, `.well-known` yayınlanır (dosyayı gizleyen `**/.*` kuralı bilerek yok).
CSP katıdır (`script-src 'self'`, satır içi stil/betik yok); yeni sayfa eklerken satır içi `style`/`<script>` kullanma.

## Avukat kontrolü gerekir
- **Gizlilik politikası** (TR/EN): taslaktan türetildi (`07-yayin/gizlilik/`), KVKK/GDPR bakımından avukat onayı şart. Taslaktaki avukat notları sayfadan çıkarıldı; şu konular hâlâ teyit bekler: KVKK'ya aktarım bildirimi, hesap silme sonrası anonim yaptırım kaydı, saklama süreleri.
- **Kullanım koşulları** (TR/EN): bu çalışmada yeni yazılmış kısa taslaktır; hukuk incelemesinden geçmeli. Özellikle uygulanacak hukuk (Türkiye), sorumluluk sınırı, haftalık ödül kuralları (mevcut hosting taslağından alındı) ve hesap kısıtlama maddeleri.
- Hesap silme sayfası, uygulamanın gerçek davranışıyla (Profil > Hesabı sil) eşleşmeli; Play'in hesap silme URL'si bu sayfadır (`/hesap-sil/`).

## Mağaza düğmeleri (şu an "Yakında")
App Store ve Google Play düğmeleri mağaza linkleri belli olana kadar tıklanamaz `<span class="btn soon ..." data-store="appstore|play">` olarak duruyor (sayfalarda link yok). Linkler gelince bu betiği `web/` içinde çalıştır (kendi URL'lerini yaz); düğmeler gerçek `<a>` olur:
```
python3 - <<'PY'
import re, glob
URL = {"appstore": "https://apps.apple.com/...", "play": "https://play.google.com/store/apps/details?id=com.doganaydeveloper.gridnation"}
SMALL = {"tr": {"appstore": "İndir", "play": "Edinin"}, "en": {"appstore": "Download on the", "play": "Get it on"}}
for f in glob.glob("**/*.html", recursive=True):
    t = open(f, encoding="utf-8").read(); lang = "en" if 'lang="en"' in t[:60] else "tr"
    def rep(m):
        k = m.group(2); cls = m.group(1).replace(" soon2", " cta2").replace("btn soon", "btn").strip()
        inner = re.sub(r"<small>.*?</small>", "<small>%s</small>" % SMALL[lang][k], m.group(3))
        return '<a class="%s" href="%s">%s</a>' % (cls, URL[k], inner)
    t2 = re.sub(r'<span class="(btn soon[^"]*)" data-store="(\w+)" aria-disabled="true">(<span>.*?</span>)</span>', rep, t)
    if t2 != t: open(f, "w", encoding="utf-8").write(t2)
PY
```
Not: `d/` ve `i/` sayfalarında EN bölümü `lang="en"` öğesiyle başlar, sayfa dili TR olduğundan betik oradaki EN düğmeleri de TR "İndir/Edinin" yapar; bu iki sayfayı elle kontrol et. Ayrıca `{{PLAY_URL}}` `d/index.html` ve `i/index.html` içindeki `data-play` özniteliğinde kalır (Android yönlendirmesi). Değer `http` ile başlamıyorsa yönlendirme yapılmaz, yani yer tutucu kalsa bile bozuk link açılmaz.
