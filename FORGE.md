# Nöroanatomi 0.3.0

Kaynak [kaansavukduran/neuroanatomy](https://github.com/kaansavukduran/neuroanatomy), dal `main`. Başlangıç kaydı [a1af052](https://github.com/kaansavukduran/neuroanatomy/commit/a1af052). Sürüm kaydı [v0.3.0](https://github.com/kaansavukduran/neuroanatomy/tree/v0.3.0). Paketleme dalı `packages/v0.3.0` ve [Pages](https://kaansavukduran.github.io/neuroanatomy/).

## Değişen akışlar

- Dört lobda kalıcı göz kısayolu, 13 anatomik yapı ve 29 alt bölge için ayrı üç adımlı örnek ve soru. Tüm beyin görünümünde gözler **Ayır** sırasında bağlı kalır. Lob görünümü yalnız seçili lobu ayrıntılı gösterir.
- İlk 112 dersin kimlikleri, tamamlanma kayıtları ve sesleri korunur. Öğrenme yoluna 12 basamak, ardından 43 tıp vakası eklendi. [Kaynak ve kapsam](docs/curricula.md).
- 114 T1 kesiti ile 3B düzlem, tek bir FreeSurfer ortalama şablonunun koordinatlarını paylaşır. [Yöntem](public/licenses/SLICES.md). Dört grup için yalnızca beşer çift yapının ortalama hacmi karşılaştırılabilir.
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
```

`tests/features.py` tam sonucu 2.296 bulmaca olan 6 yıl 3 ay 14 günlük senaryoyu, 10 yıllık üst sınırı, dört eşzamanlı etkinliği, bir porsiyon değişikliğini, iki talamusu, bir tıp vakası kaydını ve yol seçimini sınar. [Paketleme](packaging/README.md) ve sürüm dosyalarında Android uygulama kimliği ile imza sürekliliğini koru.

## Açık işler

Çocuklarla yetişkin eşliğinde görev testi ve bağımsız nöroanatomi eğitmeni incelemesi yapılmadı. Tek şablon üzerinden bireysel MR ve histoloji çeşitliliği öğretilmez. Sonraki içerik çalışmasında kaynakları ve kullanım hakları doğrulanmış farklı kesitler, beyin sapı çekirdekleri ve omurilik düzeyleri önceliklidir. Klinik muayene yeterliği ve tıp fakültesi denkliği ileri sürülmez.
