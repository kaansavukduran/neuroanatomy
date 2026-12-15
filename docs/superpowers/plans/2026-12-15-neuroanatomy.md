# Nöroanatomi • ürün ve geliştirme planı

Amaç, öğrencinin bir nesneyi gördüğünde, ona uzandığında ve onu hatırladığında çalışan yapıları tek bir atlas üzerinde ilişkilendirmesi. Seçilen başlangıç, 3B atlasla yan yana kısa sesli keşif. İlk oturumda ad, yaş veya sağlık bilgisi istenmez. Metin ve ses Türkçedir.

## İlk sürümün kabul ölçütleri

1. **Bölgeyi bul.** `src/brain.js` ve `public/brain.glb` iki yarımküreli bir yüzey modeli sunar. Modelden ve yazılı listeden aynı bölge seçilir. Döndürme, yakınlaştırma, renk, açıklama, ayırma ve geri toplama fare, dokunma ve tuşlarla erişilebilir. Katman ayrımı bir öğretim şemasıdır. WebGL kullanılamazsa etiketli sabit görünümden ve listeden öğrenme devam eder.
2. **İşlevi takip et.** `src/atlas.js` her yapı için konum, görev, bağlantı, hasar örneği ve egzersizlerin sınırını tutar. Bir duyu yolundaki duraklar sırayla işaretlenir. Kesikli yolların şema olduğu belirtilir. Bedenle beyin arasında gerçek yön, çaprazlaşma ve ara duraklar metinde açıklanır.
3. **Dinle, dene, açıkla.** `src/course.js` ile `src/mechanisms.js` aynı olguyu kısa sesli anlatım, temel açıklama ve tıp düzeyinde ele alır. Her ders üç adımdan sonra gerekçeli soru içerir. Hatalı cevap yeniden denenebilir. Yalnız doğru yanıt her ders için bir kez kaydedilir. Sorular bir yetkinlik belgesi vermez.
4. **Mekanizmayı sınayarak öğren.** Sinaptik aktarım, bariyer, ATP ve öğrenme örneklerinde bir koşulu değiştir ve sonucu gözle. Yalnız kanıta dayalı büyüklükler göster. Sağlık önerisi, besin takviyesi dozu ve bölgesel gelişim yüzdesi üretme.
5. **Grup ortalamasını yorumla.** Dört grubu tek bir çalışmanın yöntemi, örneklemi ve yayılımıyla birlikte göster. Grup farkları birey tanımlamaz. Bölgesel ortalama MR hacimleri ve yeniden dağıtım izinleri olmadan ortak modele yapay şekil farkı verme.
6. **Denetle.** `tests` içerik, kaynak, durum ve bağlantı denetimleri. Gerçek sayfada 320, 390, masaüstü, büyütme, klavye, hareket azaltma ve ses testleri. Boş sonuç, yanlış yanıt, sıfırlama, modele erişememe ve yeniden açma denenir.
7. **Yayınla.** `.github/workflows/pages.yml` yalnız ana daldan test ve derleme sonrası Pages'e dağıtır. Aynı derlemeden Windows taşınabilir, Linux AppImage ve Android APK hazırla. Dosyaların bütünlüğünü ve ulaşılabilirliğini denetle. Gerçek cihaz testi ayrı kaydedilir.

## Sonraki aşamalar ve sınırlar

- Fakülte kapsamı için öğrenme hedeflerini kurumun ders çizelgesiyle satır satır eşleştir. Anatomi ve fizyoloji uzmanları içerik, model iç sınırları, terim ve çeldiricileri ayrı gözden geçirsin. Histoloji, kraniyal delikler, çekirdekler, klinik kesitler ve damar varyantları için lisanslı görüntü istasyonları ekle. Eksikler kapanana kadar tam müfredat eşdeğerliği ileri sürülmez.
- Yaş grubuyla, veli eşliğinde, önceden okuma gerektirmeyen görevleri dene. Yardımsız başlatma, sesi tekrarlama, doğru alanı bulma ve yanlıştan geri dönmeyi gözlemle. Kişisel veri, izleme veya reklam ekleme.
- Dört bağımsız ortalama model için aynı protokolle elde edilmiş, paylaşılabilir, yaş ve tedavi bağlamı açıklanmış grup şablonları gerekli. Uygun bilimsel veri ve etik izin bulunursa her şablonun hizalama hatası ve örneklem belirsizliğini göster.
- Kayıtlı ilerlemeyi sürüm yükseltmesinde taşı. Yeni paketleri üretirken aynı uygulama kimliğini ve imzayı doğrula. Yayın gerilemesinde önceki çalışan dağıtımı yeniden yayımla ve eski sürüm dosyalarını koru.
