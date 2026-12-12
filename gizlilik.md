---
title: Gizlilik Politikası
permalink: /gizlilik/
karsi: /en/privacy/
description: "Uç Beyi 2: Osmanlı Savaş Oyunu gizlilik politikası: hangi veriler, hangi hizmetlerde, ne için işlenir."
---

# Gizlilik Politikası

<p class="ust-not"><b>Uç Beyi 2: Osmanlı Savaş Oyunu</b> (App Store’daki İngilizce adıyla <i>Uç Beyi 2: Ottoman Empire</i>; “Oyun”)<br>
<b>Yürürlük tarihi:</b> 12 Aralık 2026 (ilk sürüm 9 Aralık 2026; Apple Game Center bölümü eklendi)<br>
<b>Yayıncı (veri sorumlusu):</b> Sema Şahin, Türkiye<br>
<b>İletişim:</b> <a href="mailto:semasahin3527@gmail.com">semasahin3527@gmail.com</a><br>
<a href="../en/privacy/" lang="en">English version</a> · <a href="../sartlar/">Kullanım Şartları</a> · <a href="../destek/">Destek</a></p>

## Kısaca

- Oyunda **hesap açılmaz**; ad, e-posta, telefon ya da şifre istenmez. Oyun ilk açılışta **anonim bir oyuncu kimliği** oluşturur.
- Oyunda **reklam yoktur**. Oyun seni **izlemez**: cihazın reklam kimliğini (IDFA) okumaz, “izleme izni” (App Tracking Transparency) istemez,
  verilerini reklam için kullanmaz, satmaz, veri simsarlarıyla paylaşmaz.
- Cihazından çıkan veriler yalnız şu işler içindir: kaydını bulutta yedeklemek (Unity), uygulama içi satın almaları ve aboneliği
  yürütmek (Apple, Unity, RevenueCat), oyunu iyileştirmek için **anonim kullanım ölçümü** (Google Analytics for Firebase; oyunun
  ayarlarından kapatılabilir), izin verirsen **bildirim** göndermek (Firebase Cloud Messaging) ve Game Center’a giriş yaptıysan
  başarılarını ve sıralama skorlarını Apple’a bildirmek (Apple Game Center).
- Ödeme bilgilerin (kart vb.) bize hiç gelmez; ödemeyi Apple (iPhone, iPad) ya da Google Play (Android) alır.

## 1. Cihazında tutulan bilgiler

- **Oyun kaydı:** ilerlemen, şehrin, ordun, kahramanların, ayarların, oyunda yazdığın **Bey adı** ve **beylik adı**, satın almalarının
  oyundaki karşılığı (teslim defteri: ürün, işlem kimliği, tarih). Kayıt cihazının uygulama alanında durur.
- **Yerel bildirim zamanlamaları:** hatırlatmalar (ör. inşaat bitti, günün fırsatı yenilendi) **cihazının kendisinde** zamanlanır; bu
  zamanlamalar için hiçbir sunucuya veri gönderilmez.
- Uygulamayı silersen cihazındaki kayıt da silinir. Cihaz yedeğin (iCloud) açıksa kayıt, Apple’ın kendi hizmeti olan cihaz yedeğine
  katılabilir.

## 2. Cihazından çıkan veriler ve hizmet sağlayıcılar

Oyun, aşağıdaki hizmet sağlayıcıları kullanır. Her biri veriyi kendi gizlilik politikasına göre ve bizim adımıza (hizmet sağlayıcı
olarak) işler. Oyunun kendisinin ayrı bir sunucusu yoktur.

### 2.1 Unity Gaming Services (Unity Technologies)

- **Authentication (anonim giriş):** her açılışta, bağlantı varsa, anonim bir **oyuncu kimliği** oluşturulur ya da yenilenir. Apple,
  Google ya da kullanıcı adı ile giriş yoktur.
- **Cloud Save (kayıt yedeği):** oyun kaydının tamamı (yukarıda § 1’deki içerik; Bey adı ve beylik adı dahil) anonim oyuncu kimliğine bağlı
  olarak Unity Cloud Save’de saklanır. Amaç: kaydını korumak ve satın alma teslimlerinin kaybolmamasını sağlamak.
- **Bağlantı bilgisi:** Unity’nin hizmetleri bağlantı sırasında IP adresinden **ülke düzeyinde kaba konum** çıkarabilir. Oyun cihazının
  konum hizmetini kullanmaz.
- **Unity oyun motoru:** Unity, cihazın donanımı ve işletim sistemi hakkında teknik bilgi (cihaz modeli, iOS sürümü, ekran ve işlemci
  özellikleri) ile motor hatası bilgisi toplayabilir.

Unity’nin gizlilik politikası: <https://unity.com/legal/privacy-policy>

### 2.2 Uygulama içi satın almalar: Apple, Google Play ve Unity In-App Purchasing

- Satın almalar App Store’da **Apple** tarafından yapılır ve ödemeyi Apple alır. Kart ya da ödeme bilgilerin bize gelmez.
- Oyun satın almaları Unity In-App Purchasing ile yürütür. Bu altyapı, oyunun her açılışında ve satın alma adımlarında Unity’ye teknik
  olaylar gönderir: anonim oyuncu ve kurulum kimliği, Apple’ın satıcıya özgü cihaz kimliği (**IDFV**), oturum kimliği, uygulama sürümü,
  cihaz modeli, iOS sürümü, dil ve bölge ayarı; satın alma olaylarında ürün, fiyat bilgisi ve App Store işlem kimliği. Amaç: satın
  almaların çalışmasını sağlamak ve ölçmek.

Apple’ın gizlilik politikası: <https://www.apple.com/legal/privacy/>

- **Android’de** satın almalar Google Play’de **Google** tarafından yapılır (Google Play Faturalandırma) ve ödemeyi Google alır. Kart ya da ödeme
  bilgilerin bize gelmez. Yukarıdaki Unity olaylarında Apple’a özgü kimlikler ve App Store işlem kimliği yerine Android sürümü ve Google Play
  sipariş bilgisi bulunur; IDFV yerine Android’de reklam kimliği **kullanılmaz**.

Google’ın gizlilik politikası: <https://policies.google.com/privacy>

### 2.3 RevenueCat (RevenueCat, Inc.)

RevenueCat, satın almaların ve **Hanedan Beratı** aboneliğinin kayıtlarını işler. Satın almayı oyun yapar; RevenueCat yeni alımları ve
abonelik yenilemelerini kaydeder.

- **İşlenen veriler:** RevenueCat’in oluşturduğu **anonim uygulama kullanıcı kimliği**; **satın alma geçmişi** (ürün, fiyat ve para
  birimi, satın alma ve yenileme tarihleri, App Store işlem bilgisi, abonelik durumu, iptal ve iadeler); mağaza ülkesi ve dil; uygulama ve
  iOS sürümü.
- **Amaç:** satın almaları ve aboneliği doğrulamak, abonelik durumunu izlemek, gelir ve iade kayıtlarını tutmak.
- Adını, e-postanı ya da reklam kimliğini RevenueCat’e göndermeyiz.

RevenueCat’in gizlilik politikası: <https://www.revenuecat.com/privacy>

### 2.4 Google Firebase (Google LLC / Google Ireland Ltd.)

**Google Analytics for Firebase (anonim kullanım ölçümü)**

- **İşlenen veriler:** oyun içi kullanım olayları (ör. açılan ekranlar, ders ve bölüm ilerlemesi, yapı yükseltme, av, talim ve cenk
  sonuçları, Hazine’nin açılması ve satın alma adımları, satın alma tutarı ve para birimi, bildirim izni yanıtı), oturum süresi;
  Firebase **uygulama örneği kimliği** ve **IDFV**; cihaz modeli, iOS sürümü, uygulama sürümü, dil; IP adresinden çıkarılan **kaba konum**
  (ülke, bölge).
- **Göndermediklerimiz:** Bey adın, beylik adın ya da başka bir kişisel bilgin olaylara yazılmaz. **Reklam kimliği (IDFA) toplanmaz**,
  izleme izni istenmez, veriler reklam için kullanılmaz.
- **Amaç:** oyunun nasıl oynandığını anlamak, takılan yerleri ve hataları bulmak, oyunu iyileştirmek.
- **Kapatma:** oyunun ayarlarındaki **“Oyun verisi paylaş”** anahtarını kapatırsan bu ölçüm durur.
- **Saklama:** veriler, Google Analytics’in saklama ayarına göre sınırlı bir süre tutulur ve sonra silinir.

**Firebase Cloud Messaging (uzak bildirimler)**

- **İşlenen veriler:** cihazının **bildirim belirteci** (FCM kayıt belirteci; Apple’ın bildirim belirtecine bağlıdır) ve oyunun seni
  abone ettiği **bildirim konuları** (ör. genel duyurular, dil, bölüm grubu).
- **Amaç:** duyuru ve hatırlatma bildirimlerini cihazına ulaştırmak.
- **İzin:** bildirimler yalnız sen iOS’un bildirim iznini onaylarsan gösterilir. İzni istediğin zaman iOS **Ayarlar → Bildirimler** →
  Uç Beyi 2’den kapatabilirsin.

Google’ın gizlilik politikası: <https://policies.google.com/privacy> · Firebase gizlilik ve güvenlik: <https://firebase.google.com/support/privacy>

### 2.5 Apple Game Center (Apple Inc.)

- iOS’ta Game Center’a giriş yaptıysan oyun, kazandığın **başarıları** ve **sıralama skorlarını** (şeref puanı gibi oyun içi sayılar)
  Apple’ın Game Center hizmetine bildirir. Game Center’a giriş yapmak zorunlu değildir; giriş yoksa bir şey gönderilmez.
- Game Center’daki takma adın ve skorun, Apple’ın ayarlarına göre sıralamalarda öbür oyunculara görünebilir. Bu verileri Apple işler.
- Game Center oyuncu kimliğin oyunun bulut kaydına, Firebase’e ya da RevenueCat’e gönderilmez.
- Game Center’ı iOS **Ayarlar → Game Center** bölümünden yönetebilir ya da kapatabilirsin.

Apple’ın gizlilik politikası: <https://www.apple.com/legal/privacy/>

## 3. Satın almalar ve abonelik

Oyunda isteğe bağlı satın almalar vardır (akçe keseleri, paketler, kılıklar, kalıcı ustalar ve aylık **Hanedan Beratı** aboneliği).
Abonelik kendiliğinden yenilenir; yenilenme, iptal ve iade koşulları [Kullanım Şartları](../sartlar/#abonelik) sayfasındadır. Satın alma
kayıtları yukarıdaki § 2.2 ve § 2.3’te yazılı hizmetlerde işlenir.

## 4. Kullanmadıklarımız

- Reklam ve reklam ağları yoktur. Veriler reklam ya da **izleme (tracking)** için kullanılmaz, satılmaz, veri simsarlarıyla paylaşılmaz.
- Reklam kimliği (IDFA) okunmaz; App Tracking Transparency izni istenmez.
- Rehberine, fotoğraflarına, kamerana, mikrofonuna ya da **kesin konumuna** erişilmez.
- Oyunda sohbet ya da mesajlaşma yoktur; yazdığın Bey ve beylik adları yalnız senin kaydında durur. Başka oyuncuların görebileceği tek
  şey, Game Center’a giriş yaptıysan, Apple’ın Game Center sıralamalarındaki takma adın ve skorundur (§ 2.5).

## 5. Hukuki dayanak ve yurt dışına aktarım

Veriler; oyunu ve satın aldığın ürünleri sana sunmak (sözleşmenin ifası), oyunu iyileştirmek (meşru menfaat; ölçümü kapatabilirsin) ve
bildirimler için verdiğin izin (açık rıza) dayanaklarıyla işlenir (6698 sayılı KVKK md. 5; AB’deki oyuncular için GDPR md. 6). Hizmet
sağlayıcıların sunucuları Türkiye dışında (ABD ve AB dahil) bulunabilir; veriler bu sağlayıcıların sözleşmesel güvenceleriyle aktarılır.

## 6. Saklama ve silme

- **Bulut kaydı ve anonim kimlik:** sen silinmesini isteyene dek saklanır.
- **Satın alma kayıtları:** RevenueCat ve Apple’da, satın almaların doğrulanması ve muhasebe ile yasal yükümlülükler için gerektiği kadar.
- **Kullanım ölçümü:** Google Analytics’in saklama süresi boyunca.
- **Silme isteği:** bulut kaydının, anonim kimliğinin ve RevenueCat’teki müşteri kaydının silinmesini
  <a href="mailto:semasahin3527@gmail.com">semasahin3527@gmail.com</a> adresine yazarak isteyebilirsin. Kaydını bulabilmemiz için oyundaki
  Bey adını ve yaklaşık başlangıç tarihini yazman yeterlidir. Apple’ın kendi satın alma kayıtları Apple’ın politikasına tabidir.

## 7. Hakların

KVKK md. 11 (ve AB’de GDPR) kapsamında verilerine erişme, düzeltilmesini ya da silinmesini isteme, işlenmesine itiraz etme ve şikâyet
hakkın vardır. İsteklerini <a href="mailto:semasahin3527@gmail.com">semasahin3527@gmail.com</a> adresine gönder; en geç 30 gün içinde
yanıtlarız. Türkiye’de Kişisel Verileri Koruma Kurumu’na başvurabilirsin.

## 8. Çocuklar

Oyun çocuklara yönelik bir kategoride sunulmaz; App Store yaş derecesi oyunun App Store sayfasında yazılıdır. 13 yaşından küçük çocuklardan
bilerek kişisel veri toplamayız. Bir çocuğun bilgilerinin işlendiğini düşünüyorsan bize yaz, sileriz. Ebeveynler satın almaları iOS’un
**Ekran Süresi** ayarlarından kısıtlayabilir.

## 9. Değişiklikler

Bu politikayı değiştirirsek güncel hâli bu adreste yayımlanır ve yürürlük tarihi güncellenir.

## 10. İletişim

Sema Şahin · <a href="mailto:semasahin3527@gmail.com">semasahin3527@gmail.com</a>
