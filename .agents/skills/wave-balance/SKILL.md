---
name: wave-balance
description: "Kule savunmasında dalga zorluğu, kule fiyatı, saldırı, savunma, altın, düşman sayısı veya bölüm temposu değiştirildiğinde kullan. Simülasyon ile tasarım hesabını ayır."
---

# Dalga ve ekonomi dengesi

1. docs/01-oyun-tasarimi.md içindeki savunma, düşman, ekonomi ve dalga tablolarını oku. Onaylı kuralları önerilen sayılardan ayır. Baseline için proje kökünde `python3 .agents/skills/wave-balance/scripts/check_waves.py` çalıştır. Bir kopyayı denemek için dosya yolunu ilk argüman olarak ver. Betik yalnızca belgeyi okur. Anlaşılmış kurallar değişirse eski ve yeni beklentileri birlikte göster; testi geçirmek için değerleri sessizce yenileme.
2. Düşman adedini kendi ödülüyle çarp, dalga gelirini başlangıca ekle. Normal takvimde kaçak, harcama, erken çağrı ve kalıcı avantaj olmadan hesapla. Bossu normal düşmanlara katma. Normal ve en erken çağrı senaryolarını ayrı tut; yinelenen ödül verme. Öykü bitişini sonsuz moda uygulama.
3. Kule, düşman ve dalga verilerini çizimden ayır. Oynanabilir sürüm varsa aynı savaş kodunu sabit zaman adımı ve aynı rastgelelik tohumu ile çalıştır. Hasar formülünü ayrı bir test kopyasına yazma. Belge kontrolünü oynanış simülasyonu gibi sunma.
4. Aynı harita ve toplam bütçe ile altı farklı sınıf ikilisini, en az iki farklı konum dağılımını, geliştirme öncelikli ve yeni kule öncelikli stratejileri karşılaştır. Başlangıçta zorlu ama birden çok çözümü olan, yatırımla rahatlayan bir akış hedefle; sonraki dalgaların otomatik kazanılmadığını sına.
5. Dalga bazında kalan kale canı, kaçan düşman, harcanan/kalan altın ve kaybetme dalgasını önce/sonra tablosuyla raporla. Yalnızca bir değişkeni ayarla ve aynı deneyi tekrarla. Motor veya çalıştırılabilir sahne yoksa sadece hesap sonucunu ve eksik testi belirt.

## Kaynaklar

- [Veri tabanlı kule ve dalga ayarları (Phaser 3, yalnızca mimari)](https://github.com/rupertgermann/tower-defence/blob/a9bbd5e7ce075386458a19d0e9790e3b5822cf12/README.md)
- [Grafiksiz simülatör](https://github.com/mdkess/claude-game/blob/8b02fe3de81755536d8cb7376fc47db093a8ae00/src/simulator/Simulator.ts)
- [Strateji karşılaştırması](https://github.com/mdkess/claude-game/blob/8b02fe3de81755536d8cb7376fc47db093a8ae00/src/simulator/strategies.ts)
