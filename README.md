# Endstation Neustadt

A1'den B1'e taşıyan, açık dünya 3D Almanca oyunu. Kurulum gerektirmez, tarayıcıda çalışır.

**Oyna:** https://hamzakivrak.github.io/almancaoyun/ (Settings > Pages > Branch: `main`, klasör `/ (root)` seçildikten sonra)

## İçinde ne var
- 24 bölümlük hikâye: A1, A2 ve B1 için sekizer bölüm
- Lüks sınıf: altı basamaklı lüks arabalar (`auto.js`), galeri, yat limanı, üç tekne, uçan taksi ve lüks helikopter (`luxus.js`). Çatılara iniş, çatıda yürüme, paraşüt ve yelken kanatla atlama (`dach.js`)
- Almanya'da ilk aylar: adres kaydı, oturum kartı, banka, sigorta, iş sözleşmesi, ehliyet ve benzeri on üç işlem; form doldurma, sıra numarası, belge seçme, resmî mektup okuma (`amt.js`)
- Soruya özel ayrıntılı anlatım: cevap kelime kelime (çekim, hâl, artikel nedeni), her yanlış şıkkın nedeni, akla takılabilecekler; anlatımdaki Almanca kelimelere dokununca anlamı çıkar (`genau.js`)
- Araç içi görünüm (cockpit.js): her aracın kendi ölçüsünde geniş ön cam, yan camlar, torpido, kapılar, koltuklar, çalışan aynalar, silecekler, canlı gösterge ve navigasyon; kamyon ve ambulansta da; görüş açısı Ayarlar’dan değişir
- Akıcı sürüş (fahrwerk.js): arabaya sabit bağlı, gidiş yönüne bakan kamera; dengeli drift ve yol tutuşu; vitrin, yolcu ve araba modelleri önceden ya da azar azar hazırlanır; düğme kıyısındaki dokunuş düğmeye sayılır
- Sürpriz hareketler (ulk.js): yumruk yerine insanlarla dans, havaya atıp tutma, bacak arası, baş üstü, birdirbir, sırtta taşıma, gıdıklama; tek başına takla, çember, salto, amuda kalkma, breakdance. Yumruk yalnız kum torbasına
- Polis (sek.js): 3 yıldızda özel tim helikopterle yakalar, karakolda gece, sabah çıkış; her an atlanabilir, konuşmadan çıkış polis sürecini bitirir
- Ekranı döndür (dreh.js): telefonun döndürmesi kapalıyken de tek düğmeyle yatay/dikey, basılı tutunca telefona bırakır
- İngilizce yolu (eng1–3.js, englisch.js): A1'den C2'ye 34 bölüm, 59 okul dersi, seviye testi, 175 soruluk laboratuvar; çocuklar için 18 bölüm
- IELTS merkezi (ielts1–2.js): iki özgün deneme, yazma, konuşma, taktikler ve tahminî bant; resmî sorular değildir, IELTS ile bağı yoktur
- Okulda ayrıntılı dersler: Almancada 31 konu ve 1097 soru, İngilizcede 16 konu ve 437 soru; adım adım anlatım, seviye testi (`lektion.js`, `schule.js`). Haritada ve Mekânlar menüsünde Almanca/Türkçe arama, üç günlük altyazı geçmişi (`suche.js`)
- Futbol: kapalı tribünlü stadyum (hareketli seyirci, ışıklı panolar, gece projektörleri), 5'e 5 ya da 7'ye 7, 8 uydurma kulüp, kadro tanıtımı, gol yazısı, oyuncu notları, Neustadt Kupası ve seri penaltılar; sokak sahası da duruyor (`fussball.js`, `stadion.js`, `liga.js`)
- Görünen her şey kullanılır: bütün banklara, taburelere oturma, yeniden sipariş, binaların içinde forklift, tekerlekli sandalye, vagon ve alışveriş arabası; inşa edilen salıncak, kaydırak, TV, duş ve eşyalar çalışır (`nutz.js`)
- 16 yeni dükkân türü (altı giyim mağazası, dört bar, pizzacı, müzik mağazası…), iki benzin istasyonu ve oto yıkama, katlı ve düz otoparklar, oto tamirhane
- Hastanede doktor muayenesi ve reçete, okulda tahtada 20 dilbilgisi dersi
- Şehirdeki 360 kapının hepsi açılıyor: kafe, otel, ev, okul, belediye, hastane (radyoterapi bölümü dahil), fabrika, süpermarket, eczane ve diğerleri; 26 mekânda 54 karşılıklı konuşma
- Yaklaşık 2.900 kelime, 120 örnek cümle, 144 ek dilbilgisi sorusu, 24 okuma/dinleme parçası
- Şehirdeki her nesneye dokununca Almanca adı, artikel renginde
- Taksi, artikel yarışı, kovalamaca, dedektiflik, eşleştirme, mikrofonla tekrar
- Her konu için ayrıntılı, tablolu dilbilgisi dersi
- Her soruda isteğe bağlı "Neden?" bölümü: cümle çözümlemesi, yanlış şıkların nedeni, 39 dilbilgisi konusu
- 87 ürün modeli: pazar kasaları, raflar ve vitrinler tamamen 3B, her biri dokununca adını söyler
- Eşya alma, bırakma ("Ich lege den Apfel auf den Tisch."), yeme, zıplama, yumruk; konuşma ve testten istediğin an çıkış
- Kıyafet giyme, sandalyeye oturma, yatakta uyuma, yeme içme ve eşya verme ("Ich gebe der Frau den Apfel."); 17 görevde ve Besorgung yan işinde getir, yerleştir, giy adımları
- Gezi sekmesi: mola modu (soru yok), sıcak hava balonu, rehberli şehir turu, e-scooter, süreli turlar, rampa ve drift, futbol, 40 altın simit, fotoğraf albümü, beş radyo seçeneği
- Yedek: Ayarlar içinden bütün oyuncular ve kurslar tek .txt dosyası olarak iner, aynı yerden geri yüklenir
- Kurs seçimi (giriş ekranı ve Ayarlar): yetişkin ya da ilkokul (6-9 yaş); Türkçeden Almanca, Türkçeden İngilizce, İngilizceden Almanca. Her kursun kaydı ayrı
- Oyuncu seçimi: aynı telefonda herkesin kaydı, dili ve yaş ayarı ayrı (`spieler.js`)
- **Goethe** sekmesi: A1, A2 ve B1 için gereken dilbilgisi konuları, konuşma kalıpları, kelimeler ve her seviyenin deneme sınavı
- Metinlerde kelimeye dokununca Türkçesi (şıklarda basılı tutunca)
- Goethe-Zertifikat B1 biçiminde iki tam deneme sınavı (sorular bu oyun için yazıldı, resmî değildir)

## Kontroller
Telefon: sol çubuk yürüme/sürüş, ekranı sürükle etrafa bak.
Bilgisayar: W A S D, E (etkileşim), Shift (koş/turbo), Space (el freni), H (korna), R (tarifi tekrarla), M (menü).

## Dosyalar
| Dosya | İş |
|---|---|
| `content.js` | Hikâye, diyaloglar, temel kelimeler (biçimi dosyanın başında) |
| `extra.js` | Tema kelimeleri, okuma parçaları, alıştırmalar, ayrıntılı dersler |
| `exam.js` | Deneme sınavları |
| `world.js`, `people.js` | Şehir, arabalar, insan modelleri |
| `goods.js`, `tap.js` | Vitrin ürünleri, dokununca nesne adı |
| `places.js`, `shops.js`, `innen.js` | Mekân konuşmaları, kalıplar, iç mekân kelimeleri |
| `erklaer.js`, `neden.js` | Ayrıntılı açıklamalar, konu kartları, dokunma sözlüğü |
| `ware.js`, `action.js` | 3B ürünler, pazar, raflar; alma bırakma, yumruk, zıplama |
| `sprache.js`, `woerter-en.js`, `ui-en.js` | Dil katmanı, İngilizce kelimeler ve arayüz |
| `kurs.js`, `kurs2.js` | Çocuk kursu ve kısa yetişkin kursu metinleri |
| `kurz.js`, `kurz2.js` | Bu kursları oyuna bağlayan kod, çocuk alıştırmaları |
| `goethe.js`, `goethe2.js` | Goethe konu listesi, ek kelimeler, kalıplar, A1 ve A2 denemeleri |
| `tun.js` | Kıyafet, oturma, yeme içme, verme, yumruk, getir götür görevleri |
| `inside.js`, `furniture.js` | Kat planları ve mobilyalar |
| `game.js`, `learn.js` | Oyun döngüsü, tekrar sistemi, telaffuz, sınav merkezi |

Dosya değiştirince `version.js` içindeki sayıyı bir artır; telefonlar yeni sürümü buradan anlar. Model dosyası değişirse `sw.js` içindeki `neustadt-media-1` sayısını da artır. Oyun ilk açılıştan sonra internetsiz çalışır.

## Lisanslar
- İnsan modelleri ve hareketler: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), MIT, bkz. `models/LICENSE.md`. Modeller web için küçültüldü.
- [three.js](https://threejs.org) r128, MIT, bkz. `vendor/LICENSE`.

## Sesler ve dokular

- Yüzey dokuları (`tex/`) ve motor, korna, siren, kapı sesleri bu proje için hesaplanarak üretildi.
- Şehir, yağmur, kuş, kalabalık, fren, çarpma ve ayak sesleri CC0 kayıtlardır: Kenney, OpenGameArt ve Freesound (npm paketi `game-sound-effects`). Adım, düşme ve su sesleri (`klang/schritt.bin`) aynı CC0 kayıtlardan katmanlanıp hazırlandı.
