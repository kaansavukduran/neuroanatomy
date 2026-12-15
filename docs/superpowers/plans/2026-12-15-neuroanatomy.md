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

## 0.2.0 için ek hedefler

1. Gözü ayrı bir sahneye girmeden bul. İki görme sinirini aynı 3B görünümde izle. Göz kesitine ve görme yoluna geç. İki görme alanını seç, çaprazlaşan ve aynı tarafta kalan lifleri karşılaştır. Hareket azaltılmışsa aynı seçim renklerle izlenebilsin.
2. Dört lobu gerçek yüzey etiketlerinden 29 bölgeye ayır. Sağ ve sol verileri ayrı tut. Model, etiket, arama ve bölüm listesi aynı açıklamaya gitsin. Geri düğmesi ve doğrudan bağlantı çalışsın.
3. Göz için 15, loblar için 29 ders ekle. İlk düzeyin adımlarını ve sorularını seslendir. Doğru cevap kayıtlarını koru. Bir ders yarıda bırakılırsa aynı adım geri gelsin.
4. Her bir alt bölgenin doğru yüzeye bağlandığını, her iki yarımküreyi, 2B maskeleri, dar ekranda görünür adım düğmelerini ve çevrimdışı sesleri denetle. Yayın öncesinde imzalı Android paketindeki her dosyayı web derlemesiyle karşılaştır.

## Sonraki aşamalar ve sınırlar

- Fakülte kapsamı için öğrenme hedeflerini kurumun ders çizelgesiyle satır satır eşleştir. Anatomi ve fizyoloji uzmanları içerik, model iç sınırları, terim ve çeldiricileri ayrı gözden geçirsin. Histoloji, kraniyal delikler, çekirdekler, klinik kesitler ve damar varyantları için lisanslı görüntü istasyonları ekle. Eksikler kapanana kadar tam müfredat eşdeğerliği ileri sürülmez.
- Yaş grubuyla, veli eşliğinde, önceden okuma gerektirmeyen görevleri dene. Yardımsız başlatma, sesi tekrarlama, doğru alanı bulma ve yanlıştan geri dönmeyi gözlemle. Kişisel veri, izleme veya reklam ekleme.
- Dört bağımsız ortalama model için aynı protokolle elde edilmiş, paylaşılabilir, yaş ve tedavi bağlamı açıklanmış grup şablonları gerekli. Uygun bilimsel veri ve etik izin bulunursa her şablonun hizalama hatası ve örneklem belirsizliğini göster.
- Kayıtlı ilerlemeyi sürüm yükseltmesinde taşı. Yeni paketleri üretirken aynı uygulama kimliğini ve imzayı doğrula. Yayın gerilemesinde önceki çalışan dağıtımı yeniden yayımla ve eski sürüm dosyalarını koru.

## Öğrenci nereden başlar?

**Okuma öncesi.** Yetişkin ilk kez Dinle düğmesini gösterir. Çocuk kırmızı topu bulur, gözünü ve başının arkasını gösterir, modelde arka bölgeye dokunur. Bir sonraki oturumda bir sesin kaynağını gösterir ve topu tutma öyküsünü tamamlar. Bir oturum tek olayla biter. Yanlış seçimde çocuk ipucunu tekrar dinler. Okumayı bilmek, renkleri adlandırmak veya Latince terimi ezberlemek ön koşul değildir.

**İlk atlas çalışması.** Beş duyusal ve motor olayı dış yüzeyde göster. Sonra aynı yolu göz, talamus ve korteks sırasıyla izle. Etiketleri kapat ve farklı açıdan tekrar dene. Bölgeyi rengine bakarak tanımakla anatomik konumuna göre bulmayı ayrı değerlendir. İsim karışırsa arama ve bölge listesi üzerinden geri dön.

**Sistem düzeyi.** İnce dokunma ile ağrı yollarını yan yana kâğıda çiz. İlk sinapsı, çaprazlaşmayı ve hedef bölgeyi yaz. Yolu tersten düşünüp hangi bağlantı kesilirse hangi işlevin etkilenebileceğini gerekçelendir. Her örneği başka olası açıklamalarla karşılaştır.

**Hücre ve molekül düzeyi.** Bir sinapsın hangi yönde bilgi taşıdığını göster. Laboratuvarda kalsiyum kanalı kapalıyken sonucu önce tahmin et, ardından deneyi ilerlet. Bariyer deneyinde glikoz, oksijen ve albümini değiştir. ATP ve kreatin deneyinde kısa süreli tamponun hangi koşulda işe yaradığını açıkla. NAD⁺ ile NADH arasındaki elektron aktarımını enerji depolamayla karıştırmadığını bir örnekle göster.

**Tıp düzeyi.** Her dersin Tıp açıklamasını temel açıklamayla eşleştir. Bir klinik örnekte taraf, seviye, olası yol ve raporlanmayan bilgiyi ayır. Bir araştırma sonucunda örneklem, yöntem, karşılaştırma grubu, ölçü birimi ve belirsizliği bul. Başka yaştaki bir bireye neden aynı yüzdeyi uygulayamadığını açıkla.

## 0.1.0 kapsamı ve sıradaki içerik

Aşağıdaki ders sayıları yayımlanan sürüme aittir. Son sütun gelecek çalışmaların listesidir.

| Ünite | Ders | Bugünkü örnek görev | Sonraki genişletme |
| --- | ---: | --- | --- |
| Günlük keşif | 5 | Topu görmekten yakalamaya beş farklı görevi göster | Metinsiz, sesli nesne seçimi ve resimli soru seçenekleri |
| Harita ve gelişim | 6 | Yönleri, lobları, lifleri ve sinir tüpünü açıkla | Üç kesit düzleminde yön eşleştirme, veziküller ve gelişim zaman çizelgesi |
| Omurilik ve duyu | 6 | Titreşim ile sıcaklığın farklı çaprazlaşmalarını izle | Gerçek segment kesitleri, Rexed laminaları, dermatom ve miyotom haritaları |
| Hareket | 5 | Üst ve alt motor nöron etkilerini karşılaştır | Piramidal ve ekstrapiramidal devreler, serebellar pedinküller ve talamus çekirdekleri |
| Kafa sinirleri | 8 | I–XII sinirleri günlük örneklerle eşleştir | Her sinir için çıkış, ganglion, çekirdek, açıklık ve muayene bulgusu |
| İç organlar | 5 | Vagus ve otonom düzenlemenin rolünü açıkla | Hipotalamusun ayrı modeli, hipofiz, sempatik zincir ve parasempatik ganglionlar |
| Bellek ve dil | 6 | Bir anının konumunu, konuşmayı ve dikkati ayır | Hipokampus alt alanları, forniks, dil yolları ve iki taraflı ağlar |
| Damarlar ve kesitler | 6 | BOS akışını ve damar besleme alanlarını tarif et | Lisanslı BT, T1/T2, FLAIR ve difüzyon kesitlerinde işaretleme, venöz sinüsler |
| Hücre ve sinyal | 5 | Bir nöronda haberin yönünü ve eşik kavramını anlat | Histoloji preparatları, membran potansiyeli eğrisi ve miyelinli lif karşılaştırması |
| Sinaps ve reseptörler | 6 | İyon kanalı ile G proteini yolunu ayır | Reseptör seçiciliği, bağlanma ile yanıt farkı ve derişim eğrileri |
| Bariyer ve enerji | 6 | Taşınma, ATP, NAD ve fosfokreatinin rollerini ayır | Nörovasküler birim ve birimleri açık enerji bütçesi, duyarlılık analizi |
| Öğrenme ve plastisite | 4 | Görevde ilerleme ile başka bir beceriye aktarımı ayır | Gecikmeli hatırlama, alternatif sorular ve bağımsız beceri değerlendirmesi |

## Genişletme sırası

1. **Önce içerik güvenilirliği.** Bir nöroanatomi eğitmeni 68 dersin amaç, bölge, yön, terminoloji, gerekçe ve çeldiricilerini kontrol eder. Bir gelişim ve eğitim uzmanı kısa metin, ses ve görsel ipuçlarını inceler. Her düzeltmenin kaynak künyesi ve kontrol tarihi kaydedilir. Yanlış taraf, ters sinyal yönü veya yanlış klinik sonuç saptanan soru düzeltilmeden yeniden dağıtılmaz.
2. **Ardından okuma öncesi kullanım.** Yetişkin eşliğinde bir çocuk ses düğmesini, tekrar yolunu ve resimli cevabı bulabilmeli. Renk ipuçları kapalıyken de hedef erişilebilir olmalı. Aynı görev ses kapalıyken resim ve kısa yazıyla anlaşılabilmeli. Çocuklardan profil veya tıbbi veri istenmez.
3. **Makroskopik atlası genişlet.** Sağ ve sol yapılar, yüzey ile iç kesit ve aynı etiketin 2B ve 3B konumu eşleştirilir. Gerçek kesit ve öğretim çizimi belirgin biçimde ayrılır. Her model için kaynak, lisans, koordinat sistemi, çözünürlük, görünmeyen yapı ve sadeleştirme kaydı tutulur. Eşleşme bağımsız uzman işaretleriyle kontrol edilir.
4. **Duyudan harekete devre haritası kur.** Bir yolun başlangıcı, ilk nöron gövdesi, sinapsları, çaprazlaşma düzeyi, hedefi, yan dalları ve geri bildirimi ayrı veri alanları olur. Anatomik lif yolu, işlevsel ilişki ve varsayımsal örnek farklı çizgilerle belirtilir. Bir yol seçildiğinde üzerinde bulunduğu sağ veya sol taraf her durakta açıklanır.
5. **Molekül ve enerji deneylerini sayısallaştır.** Girdi, birim, kaynak popülasyon, gözlenen aralık ve belirsizlik eklenir. Koşullar değişince model varsayımları görünür kalır. Hücre düzeyi mekanizma, klinik fayda ve besin takviyesi kullanım önerisi birbirine dönüştürülmez. Kanıt yoksa ölçü sunulmaz.
6. **Fakülte hedeflerini karşılaştır.** Hedef kurumun güncel ders programı elde edilince her kazanımı ders, atlas yapısı, soru ve kaynakla eşleştir. Boş kalan satırlar ayrı iş listesi oluşturur. Tanımlama, sinyal izleme, kesit okuma, klinik akıl yürütme ve araştırma yorumlama ayrı ölçülür. Bir soruyu çözmek tek başına o konunun öğrenildiğini kanıtlamaz.
7. **Dağıtımı tekrar doğrula.** İmzalı önceki APK üzerine güncelleme, Windows klasörünü taşıma, Linux çalıştırma izni, çevrimdışı ses ve eski ilerlemenin taşınması ayrı ayrı sınanır. Webde Android Chrome, iOS Safari ve masaüstü tarayıcılar için cihaz, sürüm ve kullanılan grafik yolu kayda girer.

## Bir araştırma sonucunu okuma örneği

Yürüyüş ve hipokampus dersinde [120 ileri yaş katılımcının yer aldığı çalışma](https://pmc.ncbi.nlm.nih.gov/articles/PMC3041121/) ile [sekiz çalışmayı bir arada inceleyen analiz](https://pubmed.ncbi.nlm.nih.gov/37943486/) birlikte okunur. İlk çalışmada yürüyüş grubundaki yaklaşık yüzde iki hacim değişimi bir grup ortalamasıdır. Birleşik analizde belirsizlik aralığı sıfırı içerir. Hacim değişikliği aynı oranda bellek gelişimi anlamına gelmez. Çocuklar için aynı oran çıkarılamaz. Uygulamanın ilerleme sayacı yalnız doğru yanıtlanan farklı dersleri sayar.
