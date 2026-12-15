## Göz ve görme yolları

`src/eyes.js` gözleri, kesiti, görme sinirlerini ve ana görme yolunu uygulamanın kendi çizim koduyla oluşturur. İris, göz akı, sinir ve retina dokuları çevrimdışı çizilir. Dışarıdan göz fotoğrafı veya hazır göz modeli kullanılmaz. Çizimde [Three.js](Three.txt) ve mevcut [FreeSurfer yüzeyi](BRAIN.md) referans alınır. Birleşik atlas ve kaynak yüzeyin türevleriyle [FreeSurfer lisansı ve değişiklik notu](FreeSurfer.txt) birlikte korunmalıdır.

- **Genel görünüm** iki gözden çıkan sinirlerin beynin tabanındaki kavşağa doğru nasıl uzandığını gösterir. Retina ve görme siniri merkezi sinir sistemine dahildir. Kornea, iris ve mercek ışığın retinaya ulaşmasına yardım eder.
- **Kesit** anatomik sol gözün burun tarafındaki yarısını ve merceği gösterir. İrisin ortasındaki açıklık göz bebeğidir. Ağ tabakadaki gangliyon hücrelerinin uzantıları optik diskte bir araya gelir. Bu noktada ışığa duyarlı çubuk ve koni hücresi bulunmaz.
- **Görme yolu** her gözde iki örnek lif demeti gösterir. Burun tarafındaki retina yarısından gelen lifler kavşakta karşı tarafa geçer. Şakak tarafındakiler aynı tarafta kalır. Turkuaz lifler sol, sarı lifler sağ yarımküreye gider. Turuncu noktalar talamusun dış yanındaki görme çekirdeklerini gösterir. Mor noktalar, çekirdeklerden çıkan görme ışınımının kalkarin oluk çevresine ulaştığı örnek yerlerdir. Retina çıktısının başka hedefleri de vardır.

Gözlerin konumu, katman kalınlıkları, damarlar, liflerin sayısı ve çizdiği eğriler öğretim için sadeleştirilmiştir. Görme çekirdeği, talamus yüzeyindeki temsili bir işarettir. Işınım uçları Desikan–Killiany atlasındaki perikalkarin bölgeye yerleştirilmiştir. Bu bölgenin sınırları tek bir kişinin birincil görme korteksini kesin olarak göstermez. Model tek kişiye ait bir ölçüm, klinik traktografi veya tanı amacı taşımaz.

### Okuma kaynakları

- OpenStax, *Anatomy and Physiology 2e*, [14.1 Sensory Perception](https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception) ve [14.2 Central Processing](https://openstax.org/books/anatomy-and-physiology-2e/pages/14-2-central-processing).
- Michigan State University, *Foundations of Neuroscience*, [Vision, The Retina](https://openbooks.lib.msu.edu/neuroscience/chapter/vision-the-retina/) ve [Vision, Central Processing](https://openbooks.lib.msu.edu/neuroscience/chapter/vision-central-processing/).
