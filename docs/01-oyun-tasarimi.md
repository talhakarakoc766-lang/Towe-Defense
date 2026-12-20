# Kule Savunma • Oyun tasarımı 0.1

**Aşama 1 / 10 · Onay bekliyor**  
Bu belge ilk oynanabilir sürümün kurallarını önerir. Sayılar ilk deneme içindir. Oyun adı, karakter çizimleri ve harita henüz kesinleşmedi.

## Oyuncunun kararı

Sürgündeki şövalye, Yeşil Orman Krallığı’nda iki koldan kuşatılan bir geçidi savunur. Her iki yolu birden korumak için kulelere, kısa süreli açıkları kapatmak için hareketli birliklere ihtiyaç duyar.

Örneğin sol yolda zırhlılar, sağ yolda koşucular göründüğünde oyuncu sol tarafa bir büyücü kurabilir. Sağ tarafa şövalyeyi gönderebilir veya takviye için altın harcayabilir. Takviye alırsa bir sonraki kule yükseltmesini geciktirir.

**Özgün mekanik önerisi — Sancak nöbeti.** Şövalye bir kışlanın 120 birim yakınında kesintisiz 5 saniye kalırsa oradaki askerlere 15 saniye boyunca %25 hasar azaltma kazandırır. Şövalye ayrıldığında koruma sürer. Aynı kışla 40 saniyede bir güçlenebilir. Böylece oyuncu bir hattı hazırlayıp diğerine yetişebilir. Bu özellik ayrı test edilecek ve ilk sürümün çıkış koşulu olmayacak.

## İlk bölümün akışı

1. İki giriş ve tek kale kapısı görünür. Başlangıçta 20 kale canı ve 240 altın vardır. Hazırlık süresi sınırsızdır. İlk dalgayı oyuncu başlatır.
2. Her dalgada sıradaki düşmanlar ve girecekleri yol önceden gösterilir. İlk iki dalga sırasıyla sol ve sağ yoldan gelir. Sonraki dalgalarda türlerin içindeki düşmanlar dönüşümlü dağıtılır. Tek kalan birim tek sayılı dalgada soldan, çiftte sağdan gelir.
3. Normal hızda dalgalar 70 saniye arayla başlar. Son 10 saniyede erken çağrı açılır. Kalan her tam saniye için 1 altın, dalga başına en fazla 10 altın ödenir. Çağrı tek kullanımlıktır. Yeni sayaç gerçek başlangıçtan işler. Önceki dalganın canlıları savaşta kalır.
4. Kapıya ulaşan normal düşman 1, ağır düşman 3, boss 20 can götürür ve ödül vermeden çıkar. Can sıfıra düşerse yenilgi önceliklidir. Son dalganın tüm girişleri bitip sahada düşman kalmadığında kale ayaktaysa zafer kazanılır.
5. Zafer 30 odun ve 15 taş verir. Aynı savaşın ödülü bir kez kaydedilir. Yeniden oynanıp kazanılan bölüm yeni ödül verir. Yenilgide bölüm baştan kurulur. Harcanmamış savaş altını taşınmaz. Kazanılmış odun, taş, kahraman deneyimi ve kalıcı geliştirmeler korunur.

## Dokunmatik kontrol

- Yatay ekranda üst kenarda kale canı, altın, dalga ve duraklatma, altta dört kule, şövalye ve takviye bulunur. Düğmeler çentiklerden uzak ve en az 48 mantıksal birim genişliğinde tasarlanır.
- Bir kule seçip araziye dokun. Önizlemede menzili ve fiyatı gör. Onayla veya iptal et. Geçersiz yerlerde tarama ve neden gösterilir. Onaydan önce para kesilmez.
- 1280 × 720 tasarım alanında kule tabanı 34 birim yarıçaplıdır. Yol merkez çizgisine uzaklık, yolun yerel yarı genişliği + 42 birimden az olamaz. Kule merkezleri en az 80 birim ayrılır. Tabanın tamamı inşa alanında kalır. Su, kayalar, girişler, kapı ve arayüz alanları kapalıdır.
- Kurulu kuleye dokunarak yükselt. Seçim yokken yürünebilir araziye dokunmak şövalyeye hareket emri verir. Geçersiz hedefte mevcut emir korunur. İnşa ve çağrı emirleri şövalyeyi hareket ettirmez.
- Duraklatma veya uygulamayı arka plana alma savaş zamanını, bekleme sürelerini ve dalgaları dondurur. Devam etmek için oyuncunun dokunması gerekir.

## Savunma

| Kule | Altın | Menzil | Temel saldırı |
|---|---:|---:|---|
| Okçu | 80 | 175 | 0,65 saniyede 12 fiziksel hasar |
| Büyücü | 110 | 160 | 1,5 saniyede 42 büyü hasarı |
| Topçu | 130 | 190 | 2,8 saniyede 46 fiziksel hasar, 60 yarıçapta alan etkisi |
| Kışla | 90 | 120 | Elle göreve gönderilen iki muhafız, kişi başı 100 can ve saniyede 9 fiziksel hasar |

Kuleler menzil içindeki kapıya kalan yol mesafesi en kısa hedefi seçer. Fiziksel hasarı zırh, büyüyü büyü direnci yüzde olarak düşürür. Sonuç en yakın tam sayıya yuvarlanır, en az 1 hasar verilir.

İkinci seviye 65, üçüncü seviye 100 altın tutar. Her adımda temel hasara başlangıç değerinin %30’u eklenir. Okçu her adımda 15 menzil kazanır ve atış aralığı 0,05 saniye kısalır. Büyücü üçüncü seviyede her dördüncü vuruşta hedefi 2 saniye %30 yavaşlatır. Topçu patlama yarıçapı adım başına 10 artar. Muhafızlar adım başına 35 azami can kazanır. Silüetler önce güçlendirilmiş gövde, ardından sınıfa özel bir çatı veya sancakla değişir.

**Kışla emri.** Kışlayı seçip menzilindeki bir yol noktasına dokunmak iki muhafızı ücretsiz gönderir. Her muhafız bir düşmanı durdurur. Hayatta kalanlara yeni konum verilebilir. İkisi de düşünce 25 saniye sonra tekrar elle çağrılabilirler. Otomatik üretim yoktur. Kurulumda erişilebilir yol yoksa kışla yerleşimi reddedilir.

**Takviye.** Kışladan bağımsızdır. 30 altın karşılığında seçilen yol noktasına 20 saniyeliğine üç asker gelir. Her birinin 65 canı ve saniyede 7 fiziksel hasarı vardır. Bekleme süresi 45 saniyedir. Geçersiz çağrı altın veya süre tüketmez.

**Şövalye.** 300 can, saniyede 155 birim hareket, 45 birim yakın dövüş menzili ve saniyede 24 fiziksel hasarla başlar. Hedefe vardığında yakındaki bir düşmanı tutar. Hareket emri çatışmayı keser. Düşerse 25 saniye sonra kapıda döner. Yenilen her normal düşman şövalyeye 1 deneyim, boss 20 deneyim kazandırır. Son vuruşu kimin yaptığı fark etmez. Her 100 deneyimde +20 can ve +2 hasar kazanır. İlk sürümde en yüksek seviye 5’tir.

## Düşman dengesi

İsimler işlevleri anlatır. Karakter kimlikleri üçüncü aşamada geliştirilecek. Hız saniyedeki mesafeyi, saldırı saniyedeki fiziksel hasarı gösterir.

| Rol | Can | Hız | Zırh | Büyü direnci | Saldırı | Altın | Özellik |
|---|---:|---:|---:|---:|---:|---:|---|
| İzci | 65 | 40 | %0 | %0 | 8 | 4 | Yakın dövüşte ilk vuruşu çift hasarlı |
| Koşucu | 42 | 68 | %0 | %10 | 6 | 3 | İlk 3 saniye %20 hızlı |
| Zırhlı | 165 | 31 | %55 | %0 | 14 | 7 | Fiziksel saldırılara dayanıklı |
| Sisçi | 105 | 38 | %5 | %60 | 11 | 6 | Bir kez, yarı canda 2 saniye hızını ikiye katlar |
| Ağır | 350 | 24 | %25 | %15 | 22 | 10 | Her üçüncü vuruşu 40 birimdeki savunmacıları etkiler |
| Bölge bossu | 3600 | 22 | %30 | %25 | 45 | 0 | Yarı canda mevcut engeli kırar ve 5 saniye durdurulamaz |

### Dalga çizelgesi

Normal hızda ilk giriş anları verilmiştir. Türler sırayla birer birer seçilir, tükenen tür atlanır. Her 1,1 saniyede bir düşman girer. Boss son dalganın 60. saniyesinde soldan tek başına girer. Birikim, harcama ve kaçak olmadan başlangıç altını dahil toplamdır.

| Dalga | Başlangıç | İzci | Koşucu | Zırhlı | Sisçi | Ağır | Gelir | Birikim |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0:00 | 10 | 0 | 0 | 0 | 0 | 40 | 280 |
| 2 | 1:10 | 8 | 6 | 0 | 0 | 0 | 50 | 330 |
| 3 | 2:20 | 10 | 4 | 3 | 0 | 0 | 73 | 403 |
| 4 | 3:30 | 8 | 8 | 3 | 2 | 0 | 89 | 492 |
| 5 | 4:40 | 10 | 6 | 5 | 3 | 0 | 111 | 603 |
| 6 | 5:50 | 8 | 10 | 4 | 3 | 2 | 128 | 731 |
| 7 | 7:00 | 12 | 8 | 6 | 4 | 2 | 158 | 889 |
| 8 | 8:10 | 10 | 12 | 6 | 5 | 3 | 178 | 1067 |
| 9 | 9:20 | 12 | 12 | 8 | 6 | 4 | 216 | 1283 |
| 10 | 10:30 | 10 | 10 | 6 | 4 | 4 | 176 | 1459 |

## Tasarım kontrolü

- 257 normal düşman ve bir boss bulunur. Normal düşmanlardan en fazla 1.219 altın, dokuz erken çağrıdan en fazla 90 altın kazanılır.
- Dört sınıftan farklı ikili seçmenin altı yolu da 240 altına sığar. En pahalı ikili olan büyücü ve topçu seçildiğinde takviye için altın kalmaz. Okçu ve kışla seçilirse 70 altın kalır.
- Her sınıftan bir kuleyi en yüksek seviyeye çıkarmak toplam 1.070 altın tutar. Kaçaksız, bonussuz oyunda bu bütçeye dokuzuncu dalgada ulaşılır.
- Son dalga 10:30’da, boss 11:30’da gelir. Bütün dalgalar en erken çağrılırsa boss 10:00’da gelir. Harita tasarımında yaklaşık 1.100 birimlik iki yol hedeflenir. Engelsiz boss geçişi yaklaşık 50 saniyedir. Gerçek oynama süresi ve zorluk cihaz testinde ölçülecek.
- Yerleşim sınır testi için yarı genişliği 30 olan yolda 71 birim reddedilir, 72 kabul edilir. İki kule arasında 79 reddedilir, 80 kabul edilir. Diğer tüm koşulların sağlandığı varsayılır.

## Üretim planı ve onaylar

| Aşama | Çıktı | Onaydan önce kontrol |
|---|---|---|
| 1. Oyun tasarımı | Bu belge | Kapsam, zamanlama ve bütçe hesabı |
| 2. Evren | Felaket, sürgün ve geri dönüş öyküsü | Karakter amacı ve bölge bağlantıları |
| 3. Karakterler | Şövalye, beş düşman, boss ve asker çizimleri | Küçük ekranda silüet ayrımı ve özgünlük |
| 4. Harita | Renkli, çizgi film estetiğinde iki yollu orman | Yol okunurluğu ve serbest inşa alanı |
| 5. Altyapı | Godot 4, GDScript, 2D sahneler ve veri tabloları | Android ve iOS deneme derlemeleri, yatay ekran ve kayıt |
| 6. Kule savunması | Dört kule, on dalga, boss ve sonuç ekranı | Hasar, çarpışma, kaçak, erken çağrı, zafer ve yenilgi |
| 7. Birlikler | Şövalye, kışla ve takviye | Elle çağrı, engelleme, ölüm ve dönüş |
| 8. Ekonomi | Altın, odun, taş ve kalıcı deneyim | Tek ödül, yeniden başlatma ve kaydı yükleme |
| 9. Mobil arayüz | Dokunmatik menüler ve savaş ekranı | Farklı ekran oranları, yanlış dokunuş ve arka plan |
| 10. Yayın hazırlığı | Cihaz testleri ve lisans dökümü | Bölüm süresi, kare hızı, bellek, varlık kökenleri |

Her satır ayrı bir onay noktasıdır. Godot önerisinin gerekçesi iki boyutlu sahnelerle harita, düşman ve kuleleri ayrı ayrı düzenleyebilmek ve ayarları koddan ayırabilmektir. GitHub Pages ileride tarayıcı demosu için kullanılabilir. Mobil cihaz testleri ayrıca yapılır.

**İlk sürüm sonrası.** Dünya 8–10 bölgeye genişler. Her bölgede yeni arazi, yol düzeni, yerel düşmanlar, özel mekanik ve bir boss bulunur. Fetihler görevleri ve müttefikleri açar. Her kuleye üç uzmanlaşma dalı, şövalyeye yetenek ağacı eklenir. Ayrı krallık menüsünde odun ve taşla teknoloji, kahraman ve kule avantajları satın alınır. İsteğe bağlı ödüllü reklamlar ancak reklamsız ilerleme dengesi doğrulandıktan sonra değerlendirilir.

**Özgünlük.** Her çizim, ses, müzik, yazı tipi ve yazılım bileşeni için kaynak, üretici, kullanım izni ve gerekiyorsa atıf kaydedilir. Kullanım hakkı doğrulanmayan varlık oyuna girmez. İsimler yayından önce ayrıca incelenir.
