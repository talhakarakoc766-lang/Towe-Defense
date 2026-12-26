---
name: tower-map
description: "Yeşil Orman ve diğer kule savunma haritalarında Tiled rota verisi, iki giriş, inşa alanı, patika, düşman hareketi veya kule yerleşimi doğrulamasında kullan."
---

# İki yollu harita

1. Önce docs/01-oyun-tasarimi.md içindeki koordinatları ve yerleşim kurallarını kontrol et. Görsel zemin ile oynanabilir rotaları ayır. Mevcut Godot sahnesini veya HTML haritasını izinsiz dönüştürme.
2. Tiled dosyası varsa nesne katmanlarından sol/sağ yol çizgilerini, inşa bölgelerini, engelleri ve kapıyı çıkar. Noktaları nesne konumuyla birlikte oyun koordinatına çevir. Dosya yoksa aynı şemayı motorun kendi verisinde kullan; editörü zorunlu kılma.
3. İki farklı girişten aynı kapıya kesintisiz ulaşımı denetle. Hedef seçerken kuş uçuşu yerine kalan yol uzunluğunu kullan. Hızlı düşmanın kısa bir parçada sapmamasını ve yolların birleştiği noktada sıçramamasını kontrol et.
4. Yarı genişliği 30 olan yolda merkez uzaklığı 71 için ret, 72 için kabul; iki kulede 79 için ret, 80 için kabul bekle. Diğer koşulları geçerli tut. Su, kaya, ekran düğmeleri ve kapı üzerinde kurulum dene. Geçersiz işlemin altın harcamadığını doğrula.
5. Giriş, rota, kapı ve inşa sınırlarını gösteren kontrol görseli veya test sonucu ver. Tarayıcı demosu Phaser 4 ise curves-and-paths becerisini de kullan.

## Kaynaklar

- [Tiled · harita nesneleri ve çizgiler](https://github.com/mapeditor/tiled/blob/16425af0e532cfdc64b067a6e05ffbcbe035cd45/docs/manual/objects.rst)
- [Tiled projesi](https://github.com/mapeditor/tiled/tree/16425af0e532cfdc64b067a6e05ffbcbe035cd45)
