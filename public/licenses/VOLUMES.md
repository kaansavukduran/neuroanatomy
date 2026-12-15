## Derin yapıların hacimlerini karşılaştırma

`volumes.glb` için ana atlasla aynı **FreeSurfer fsaverage** şablonu, merkez, eksen yönleri ve birim kullanıldı. Kaynak `mri/aseg.mgz` dosyasındaki etiketler aşağıdaki gibidir.

| Yapı | Sol etiket | Sağ etiket |
|---|---:|---:|
| Kaudat çekirdek | 11 | 50 |
| Putamen | 12 | 51 |
| Talamus | 10 | 49 |
| Hipokampus | 17 | 53 |
| Amigdala | 18 | 54 |

Kaudat çekirdek ve putamen bu görünümde ayrı işlenir. Talamus, hipokampus ve amigdala yüzeyleri ana modelle aynı nokta ve üçgenleri kullanır. Yüzey gölgeleri on yapının birlikte göründüğü yerleşime göre yeniden hesaplanır. Bu model de [FreeSurfer lisansı ve değişiklik notuyla](FreeSurfer.txt) dağıtılır.

`volumes.json` dosyasında `center` her yapıyı çevreleyen kutunun orta noktasıdır. `ml` sadeleştirme sonrasındaki kapalı yüzeyin çevrelediği hacimdir. Her üçgen ile merkez arasındaki işaretli dört yüzlü hacimler toplanır ve mm³ değerinden mL değerine geçmek için sonuç 1000'e bölünür. Voksel yumuşatma ve yüzey sadeleştirme işlemleri hacmi etkiler. Kaydedilen ondalıklar çizim için kullanılır, klinik ölçüm hassasiyetini göstermez.

Temsili karşılaştırmada bir yapının doğrusal boyutları kendi merkezi çevresinde, hedef hacmin model hacmine oranının küpköküyle çarpılabilir. Bir araştırma iki tarafın **toplamını** veriyorsa modelde de iki hacim toplanarak tek bir ortak ölçek hesaplanır. Bu işlem yapının şablondaki şeklini korur. Grup ortalamaları bireyin anatomisini, cinsiyet kimliğini veya yeteneklerini belirlemez.

Ana atlas için doğrulanmış arşiv açıldıktan sonra aynı ortamda çalıştırın.

```sh
python build_brain.py --volumes fsaverage/mri/aseg.mgz
```

Derleyici kaynak dosyanın SHA-256 değerini, yüzeylerin kapalı olmasını, üçgen yönlerini ve dışa bakan birim normalleri denetler. On yüzeyin toplamı 13.920 nokta ve 27.800 üçgendir. Khronos glTF Validator dosya biçiminde sıfır hata ve sıfır uyarı bildirdi.

### Sabit görünümler

`render_volumes.py` çizimi WebGL çalışmayan tarayıcılar için hazırlar. Üç boyutlu görünümle aynı kaynak yüzeyler, ölçekler, ayrılma yönleri, renkler ve ışıklar kullanılır. Dört grupta da görünür boyutları korumak için kamera aynı uzaklık ve aynı ölçekte tutulur. İki taraftaki şekillerin bir kısmı bakış açısı nedeniyle birbirini örtebilir.

Paket bağımlılıklarını depoda `npm ci` ile yükleyin. Python ortamına NumPy, Pillow ve Playwright kurun. Chromium yolu farklıysa `CHROMIUM` ortam değişkenini ayarlayın. Boş bir dizinde çalıştırın.

```sh
python /projenin/yolu/docs/render_volumes.py /projenin/yolu
```

Çıktıda dört saydam WebP dosyası, dört PNG seçim haritası ve `volumeViews.json` vardır. PNG piksellerinin kırmızı kanalında 0 arka planı, 1 kaudat çekirdeği, 2 putameni, 3 talamusu, 4 hipokampusu ve 5 amigdalayı gösterir. JSON konumları her görselin sol üst köşesinden ölçülen yatay ve dikey yüzdelerdir.
