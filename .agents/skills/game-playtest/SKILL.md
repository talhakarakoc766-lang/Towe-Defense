---
name: game-playtest
description: "Oyun açılmıyor, dokunma çalışmıyor veya kule, dalga, satış, duraklatma, kayıt ve yeniden başlatma davranışları sınanacaksa kullan. Web ve yerel mobil testleri ayır."
---

# Oynanış ve dokunmatik testi

1. Test edilebilir hedefi tespit et. Sadece “Oyun hazırlanıyor” sayfası varsa bunu oyun testi sayma. Yerel Godot için sahne ve cihaz testlerini, çalışan web demosu için tarayıcı testlerini kullan.
2. Web sürümünde mevcut Playwright ortamını tercih et. Fare ve dokunma ile ayrı dene. 844×390 ve 667×375 yatay görünümde başla; dikey ekrana dönüşü de dene. Yerel mobil doğrulama yapmadıysan bunu açıkça yaz.
3. Oyunu başlat, kule önizlemesi aç, iptal et, kur, yükselt. Altın değişimini ve iptal akışını doğrula. Aynı dokunuşun hem kule kurup hem şövalyeyi hareket ettirmediğini sınayarak bir dalga başlat. Duraklat, devam et, yeniden başlat.
4. Savaş sahnesi varsa iki yolun da işlendiğini, son dalgadaki bossu, yenilgi ve zaferi ayrı dene. Krallık ödülünün yalnız bir kez verildiğini ve kayıttan sonra ekipmanın geri geldiğini doğrula.
5. Oyun tuvali için ekran görüntüsü ve oyun durumunu birlikte incele. Konsol hatası, ekran boyutu, adımlar, beklenen/gerçek sonuç ile bulguları bildir. Hiç çalıştırmadığın testi geçti sayma.

## Kaynaklar

- [OpenAI Game Studio · game-playtest](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/plugins/game-studio/skills/game-playtest/SKILL.md)
- [Microsoft Playwright CLI · tarayıcı testi](https://github.com/microsoft/playwright-cli/blob/e21cc1fbaaff0f57dedc4e1a07f174978f729403/skills/playwright-cli/SKILL.md)
