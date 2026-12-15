# Anatomi 0.5.0

Kaynak [kaansavukduran/neuroanatomy](https://github.com/kaansavukduran/neuroanatomy), dal `main`. Başlangıç kaydı [32c159b](https://github.com/kaansavukduran/neuroanatomy/commit/32c159b). Sürüm kaydı [v0.5.0](https://github.com/kaansavukduran/neuroanatomy/tree/v0.5.0). Paketleme dalı `packages/v0.5.0` ve [Pages](https://kaansavukduran.github.io/neuroanatomy/).

## Bu sürüm

- Türkçe ve İngilizce menüler, dersler, vaka içerikleri ve yapı başlıkları. Dil anahtarı `na-lang`, yeni atlasın doğru yanıtları `na-anatomy-done` içinde. Eski ilerleme ve Android paket kimliği korunur.
- `#anatomi/all` 12 sistem ve 70 yapı, `#goz/optics` 32 yapı. Her yapı için dört ders adımı ve açıklamalı bir test. Ayrıca 13 tur ve 73 rehberli adım. [Anatomi kaynakları](docs/bodySources05.md) ve [göz kaynakları](docs/eyeSources.md).
- Sinir hattı ile ışık her kamera değişikliğinde aynı 3B eğrinin aynı izdüşümüyle güncellenir. Göz kesitinde ışık, retinada ışık ve sinir iletimi oynatılır. Model değişince sabit görünümleri ve ışık yollarını `python3 docs/render_anatomy.py` ile üret.
- [0.4.0](https://github.com/kaansavukduran/neuroanatomy/tree/v0.4.0) sürümündeki beyin grupları ve çevrimdışı paket uyumluluğu korundu.

## Önceki atlas

- Grup seçimi tam beynin ve gözlerin görünümünü korur. [29 kişinin ham toplam hacmi](docs/totalBrainStudy.md) ortak şablon için göreli ölçek sağlar. [207 kişilik iç hacim](docs/volumeStudy.md) ve [140 kişilik yüzey](docs/cortical.md) ölçümleri ayrı gösterilir. Harita aynı veriyle hesaplanan 24 sabit görünüm ve dokunma maskesi içerir. Üretim betiği `docs/render_comparisons.py`.
- [Vücut](https://kaansavukduran.github.io/neuroanatomy/#vucut) için 32 konu, 97 adım, 32 soru, model, iki sabit açı, [ders kaynakları](docs/bodySources.md) ve [üretim notları](docs/BODY.md) eklendi. Öğrenme menüsündeki mevcut ilerleme sayacı dersler ve klinik vakalar içindir.
- Dört grup bağımsız MR yüzeyleri olarak yorumlanmamalıdır. Şeffaflık eşitlik kanıtı sağlamaz. [Yorum sınırları](docs/group-evidence.md).

## Korunan akışlar

- Dört lobda kalıcı göz kısayolu, 13 anatomik yapı ve 29 alt bölge için ayrı üç adımlı örnek ve soru. Tüm beyin görünümünde gözler **Ayır** sırasında bağlı kalır. Lob görünümü yalnız seçili lobu ayrıntılı gösterir.
- İlk 112 dersin kimlikleri, tamamlanma kayıtları ve sesleri korunur. Öğrenme yoluna 12 basamak, ardından 43 tıp vakası eklendi. [Kaynak ve kapsam](docs/curricula.md).
- 114 T1 kesiti ile 3B düzlem, tek bir FreeSurfer ortalama şablonunun koordinatlarını paylaşır. [Yöntem](public/licenses/SLICES.md).
- Dört laboratuvar animasyonu, WebGL 2 destekli cihazlarda döndürülebilen kan-beyin bariyeri ve klavyeyle seçilebilir sinir yolu durakları.
- Sandbox etkinlik miktarlarını hesaplar. Araştırma sonuçları çalışma koşullarıyla birlikte verilir. Örnek plan yalnız o sekmede kalır. Süreler takvim günlerini temel alır. Besin matriksi ve üç konumlu hatırlama alıştırması ayrı araçlardır.

## Yeniden doğrulama

Node 24, Chromium ve Python Playwright ile `npm ci`, `npm test`, `npm run build` ve `npm run preview -- --port 4202` kullan. Ayrı terminalde aşağıdaki kontrolleri çalıştır.

```sh
python3 tests/browser.py
python3 tests/atlas_ui.py
python3 tests/lab_motion.py
python3 tests/barrier.py
python3 tests/features.py
BASE=http://127.0.0.1:4202/ python3 tests/nerve_signal.py
BASE=http://127.0.0.1:4202/ python3 tests/anatomy.py
```

`tests/features.py` tam sonucu 2.296 bulmaca olan 6 yıl 3 ay 14 günlük senaryoyu, 10 yıllık üst sınırı, dört eşzamanlı etkinliği, bir porsiyon değişikliğini, iki talamusu, bir tıp vakası kaydını ve yol seçimini sınar. [Paketleme](packaging/README.md) ve sürüm dosyalarında Android uygulama kimliği ile imza sürekliliğini koru.

## Açık işler

Çocuklarla yetişkin eşliğinde görev testi ve bağımsız nöroanatomi eğitmeni incelemesi yapılmadı. Tek şablon üzerinden bireysel MR ve histoloji çeşitliliği öğretilmez. Sonraki içerik çalışmasında kaynakları ve kullanım hakları doğrulanmış farklı kesitler, beyin sapı çekirdekleri ve omurilik düzeyleri önceliklidir. Klinik muayene yeterliği ve tıp fakültesi denkliği ileri sürülmez.
