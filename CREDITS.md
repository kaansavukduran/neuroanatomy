# Kaynak ve lisans kaydı

Kontrol tarihi 15 Aralık 2026. Kamuya sunulan paketlerdeki üçüncü taraf lisanslarını koruyun.

| Varlık ve sahibi | Kaynak | Durum ve koşul | Kullanım |
| --- | --- | --- | --- |
| FreeSurfer fsaverage, The General Hospital Corporation (MGH) | [Veri ve yöntem](public/licenses/BRAIN.md) | KOŞULLU · [FreeSurfer v1.0](public/licenses/FreeSurfer.txt), MGH önsözü, özgün atıf, değişiklik notu ve koşullar saklanır | brain.glb, 29 bölgenin yüzey etiketleri, sabit WebP görünümleri, seçim maskeleri ve [114 T1 kesiti ile anatomik etiketler](public/licenses/SLICES.md) |
| Inter, Inter Project Authors | [Inter](https://github.com/rsms/inter) | KOŞULLU · [SIL OFL 1.1](public/licenses/Inter.txt), telif ve lisans korunur. Font değiştirilmedi | Yerel değişken font, Türkçe karakterler Latin ve Latin Extended dosyalarından |
| Lucide contributors ve Feather | [Lucide](https://github.com/lucide-icons/lucide) | KOŞULLU · [ISC ve MIT](public/licenses/Lucide.txt), telif ve izin bildirimleri korunur | Arayüz simgeleri |
| Three.js authors | [Three.js](https://github.com/mrdoob/three.js) | KOŞULLU · [MIT](public/licenses/Three.txt), telif ve izin bildirimi korunur | 3B sahne ve glTF yükleyici |
| Hacimlerin karşılaştırılması | [Şablonlar](public/licenses/VOLUMES.md) · [Veri](docs/volumeStudy.md) | FreeSurfer 1.0 ve Manzouri ve Savic (2019) toplu ölçümleri | Sağ ve sol tarafta beşer yapı |
| Göz küreleri, kesit ve görme yolları | [Yöntem ve kaynaklar](public/licenses/EYES.md) | Three.js ile oluşturulan özgün geometriler. Birleşik görünümler için aynı MGH koşulları korunur. | Göz, kavşak, görme çekirdeği ve korteks |
| Uygulama işareti, göz çizimi, 36 yol durumu ve 4 laboratuvar çizimi | Bu projedeki SVG, Canvas ve Three.js kaynakları | TAMAM · Codex ile bu uygulama için çizilen özgün çizimler ve animasyonlar | Atlas, keşif, yollar ve laboratuvar |
| Paketleme araçları | [Kaynaklar ve koşullar](packaging/README.md) | KOŞULLU · Electron, Chromium, AppImage ve Go bildirimleri ilgili paketlerde tutulur | Yerel paketler |

Bu lisanslar, belirtilen koşullarla dağıtıma izin verir. Proje başka markaların logolarını veya ayırt edici çizimlerini kullanmaz. İçerik ve ekranlar Türkçedir. Dersler özgün anlatımlardır. Okuma için verilen makale ve kitapların telif hakları sahiplerindedir. Bağlantı özeti [Hahn ve ark.](https://doi.org/10.1093/cercor/bhu194) çalışmasının raporladığı olguları özgün metinle özetler. Çalışmanın görüntüleri ve tabloları kopyalanmamıştır.

## Dersler, vakalar ve deneyler

[Ders programları ve temel kaynaklar](docs/curricula.md), [devre vakaları](docs/medCircuits.md) ve [araştırma verileri](docs/evidence.md) için yöntem ve kapsam notları bulunur. Kaynak bağlantıları derslerin ve deneylerin içinde de yer alır. Besinlerin miktarları USDA FoodData Central SR Legacy ve Foundation açık verilerinden, cevizin ALA değeri Oregon State University Linus Pauling Institute tablosundan hesaplandı. Her kaydın kimliği, miktarı ve birimi `src/food.js` içinde, ilgili atıflar besin matriksinde yer alır.

## Türkçe seslendirme

Başlangıç düzeyindeki MP3 dosyaları özgün ders metinlerinden yapay zekâ ile üretildi. Ses, [Ahenk Cep](https://huggingface.co/ozgurguler/ahenk-cep-tr/tree/f8782a9b237fee68587ce91ba802dfbb2f1513bb) modelinin tasarlanmış f022 sesidir. Konuşma hızı ve ses düzeyi ayarlandı, çıktı tek kanallı MP3 olarak kodlandı. Uygulamada model ağırlıkları bulunmaz.

- Özgür Güler, [Ahenk Cep, Ahenk](https://github.com/ozguradmin/ahenk-turkish-tts), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- PatientDesk AI, [Alania Turkish Synthetic Speech](https://huggingface.co/datasets/cloud0day3/alania-synthetic-speech-tr) ve [Alania Turkish Domain Text](https://huggingface.co/datasets/cloud0day3/alania-domain-text-tr), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ahenk aracılığıyla.
- [EMA Lightning](https://huggingface.co/canberkkkkkk/ema-lightning), [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).

## Anatomi 0.5.0

Göz kesiti, retina hücreleri, göz kasları ve genel anatomi organları bu uygulama için Three.js ile oluşturulmuş eğitim geometrileridir. Genel model mevcut vücut yüzeyini, beyni ve seçili sinirleri kullanır. Sabit görünümler bu geometrilerden üretilir. [Göz kaynakları](docs/eyeSources.md) ve [vücut kaynakları](docs/bodySources05.md) derslerde kullanılan terimleri ve konu kaynaklarını gösterir. Kitap sayfaları ve kaynak sitelerdeki çizimler paketlere aktarılmadı.
