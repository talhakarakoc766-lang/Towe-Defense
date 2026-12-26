---
name: sprite-pipeline
description: "Arven, düşmanlar, askerler ve kuleler için özgün 2D sprite kareleri, yürüyüş, saldırı, ölüm, efekt veya ekipman değişimi hazırlanırken kullan."
---

# Karakter ve kule animasyonları

1. docs/02-evren-ve-hikaye.md ile docs/01-oyun-tasarimi.md belgelerindeki onaylı silüetleri ve ekipman katmanlarını karşılaştır. Karar bekleyen tasarım seçimini onaylanmış sayma. Yalnızca özgün veya kullanım hakkı doğrulanmış çizim kullan.
2. Tek bir referans kareyi temel al. Tüm karelerde ortak ölçek, ayak hizası, yön, temas gölgesi ve şeffaf boşluk sınırı kullan. Ekipman bağlantı noktalarını sabitle. Kare boyutu, yön, hız ve döngü bilgisini kaydet.
3. Boşta, yürüme, saldırı, hasar ve düşme durumlarını ayır. Vuruşu tek bir anla eşleştir; çizim tekrarından çift hasar üretme. Yavaşlama ve duraklatmada animasyonla simülasyonun eşleşmesini kontrol et.
4. Küçük telefon ölçeğinde kare şeridini ve gerçek sahnedeki çevrimi gözden geçir. Ayak kayması, kesilen silah ve can çubuğunu örten efektleri raporla. Phaser demosunda ayrıca animations dosyasına bak.

## Kaynaklar

- [OpenAI Game Studio · sprite-pipeline](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/plugins/game-studio/skills/sprite-pipeline/SKILL.md)
