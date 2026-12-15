# Nöroanatomi

[3B atlası aç](https://kaansavukduran.github.io/neuroanatomy/) · [Uygulamayı indir](https://github.com/kaansavukduran/neuroanatomy/releases/tag/v0.2.1) · [Geliştirme planı](docs/superpowers/plans/2026-12-15-neuroanatomy.md)

Kırmızı bir topun görüntüsünün gözden beyne nasıl ulaştığını dinle. Beyni döndür, bir bölgeye dokun ve onunla birlikte çalışan yapıları bul. 0.2.1 sürümünde 19 ünite, 112 Türkçe ders, 336 adım, 112 açıklamalı soru ve 493 yapay ses kaydı var. Çocuklarla birlikte kullanımda yetişkin eşliği önerilir.

![Uygulamada sesli keşif ve 3B atlas](docs/atlas.png)

## Nasıl kullanılır?

1. **3B Atlas** açıldığında **Dinle** ve **Sonraki adım** düğmeleriyle 11 adımlık turu izle. İlk kez Dinle’ye basınca adımları değiştirdikçe yeni metin okunur. Durdur ile sesi kesebilirsin. Turun sonunda görme bölgesini bul. **Lobu bul** ile görme, işitme, dokunma ve hareket görevlerini çöz. Fare veya parmakla sürükleyerek döndür, iki parmakla ya da artı ve eksiyle yakınlaştır.
2. Bir etiketi, beyin yüzeyini veya listedeki adı seç. **Bağlantılar** ve **Alıştırma** bölümlerini aç. **Katmanlar → İç yapılar** ile derine bak. **Ayır** bir eğitim şemasıdır. Bütün beyni ayırınca gözler ve görme sinirleri birlikte hareket eder. **Göz** etiketine dokunarak kesite geçebilirsin. Ayrı dokuların cerrahi olarak çıkarılmasını göstermez. WebGL 2 açılmazsa aynı modelin sabit ve tıklanabilir görünümü kullanılır.
3. **Dersler → İlk derse başla** ile bir konu aç. **Keşif**, **Temel** ve **Tıp** aynı basamağın farklı açıklamalarıdır. Doğru cevap verdiğinde ders tamamlanır. Keşif ve soru sesleri pakete dahildir. İleri metinlerde cihazın yerel Türkçe sesi gerekir.
4. **Sinir yolları** bölümünde görme, işitme, ince dokunma, ağrı ve sıcaklık, el hareketi, denge, koku veya tat yolunu seç. Şemadaki sayılar sırayı, kesikli çizgiler ek yolları gösterir. Şemalar liflerin gerçek üç boyutlu izleri değildir.
5. **Laboratuvar** bölümünde sinaps, kan-beyin bariyeri, ATP ve kreatin ile nöroplastisite deneylerinde koşulu değiştir. Sayısal tedavi etkisi hesaplanmaz.
6. Modelin hemen üstündeki **Kadın**, **Erkek**, **Trans kadın** veya **Trans erkek** seçeneğine dokun. Başlangıçta karşılaştırma açılır. Dersteysen **5 yapıyı incele** düğmesini kullan. Talamusa dokun ve grubu değiştir. Sol ve sağ hacimler modelin altında görünür. **Tüm beyin** seçimi korur, **Genel** ölçüm katmanını kapatır. Seçim yalnız oturumda tutulur. **Gruplar** ile çalışma yöntemini okuyabilirsin.

Klavyeyle Tab ve Enter kullan. Model odaktayken oklar döndürür. E ayırır, L etiketleri, C doku rengini, I seçili bölgeyi değiştirir, R görünümü sıfırlar. Ctrl+K veya ⌘K aramayı açar. Escape diyalogdan veya ayrıntıdan çıkar. Kaydırma çubukları görünmez. Dokunma, tekerlek ve klavyeyle metinlerin devamına erişebilirsin.

## Gözden beyne

[Gözü aç](https://kaansavukduran.github.io/neuroanatomy/#atlas/eye). **Retina** ile arka tabakayı, **Optik disk** ile liflerin çıkışını incele. Retina ve görme siniri merkezi sinir sistemindendir. Kornea ve mercek, ışığı retinaya odaklar. **Yolu izle** düğmesine bas. Bakışını ortada tuttuğunu hayal et ve topun hangi tarafta belirdiğini seç. İki gözün burun tarafındaki retina yarılarından gelen lifler kavşakta taraf değiştirir. Sol görme alanı sağ yarımküreye, sağ görme alanı sol yarımküreye yönelir. Turuncu duraklar talamustaki görme çekirdeklerini, mor uçlar görme korteksi çevresini gösterir. Hız ve lif sayısı temsilidir. [Yöntem ve kaynaklar](public/licenses/EYES.md).

![Sol gözün kesiti](docs/goz.png)

## Bir lobun içini keşfet

[Frontal lobu aç](https://kaansavukduran.github.io/neuroanatomy/#atlas/frontal). **Ayır** düğmesine bas ve **Hareket kıvrımı** etiketini veya renkli parçayı seç. Lob adı, bölgenin yaygın adı, tıbbi adı ve kısa görevi modelin altında belirir. Burada **Frontal lob** bağlantısı bütün parçalara döner. **Tek başına** ile yüzeye yakından bak. **Üç adımda öğren** ile o bölgenin dersini aç. Bir üst düzeye dönmek için başlıktaki yolun ilgili bölümüne dokun. Adres çubuğundaki bağlantı seçili bölgeyi doğrudan açar.

![Frontal lobun ayrı ayrı seçilebilen 11 bölümü](docs/ayir.png)

İki yarımkürede ayrı hesaplanan 29 alt bölge var. Frontal lob 11, parietal lob 5, temporal lob 9, oksipital lob 4 bölümle gösteriliyor. Bunlar Desikan–Killiany atlasında kıvrımlara göre çizilmiş yaklaşık sınırlardır. Tek bir işlevin veya klinik bir lezyonun kesin sınırını vermezler. WebGL 2 kullanılamıyorsa bütün beyin ve gözler, göz kesiti, görme yolu ve sol yarımküreye ait lobların dış, iç ve ayrılmış görünümleri tıklanabilir sabit çizimlere geçer. Bu modda hareketli sinyal ve yarımküre değişimi kullanılamaz.

## Dört araştırma grubunu karşılaştır

![Talamusun sağ ve sol hacimleri](docs/gruplar.png)

[Manzouri ve Savic, Tablo 4](https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/#bhy090TB5) 207 yetişkinin kaudat çekirdek, putamen, talamus, hipokampus ve amigdala hacimlerini verir. Her iki tarafta ayrı ayrı ölçülen hacimler karşılaştırma görünümünde ortak şablona uygulanır. Her grupta aynı biçimi ve kamera ölçeğini koruruz. Bu çalışmadan dört ayrı ortalama beyin yüzeyi elde edilemez. Cis kadın ve cis erkek grupları için iki alt grubun kişi sayılarıyla ağırlıklandırılan yaklaşık ortalamaları kullanılır. [Veri ve yorum sınırları](docs/volumeStudy.md) · [Yüzey üretimi](public/licenses/VOLUMES.md)

## Kapsam ve kanıt sınırı

19 ünite günlük keşif, yönler ve gelişim, omurilik ve duyu, hareket, kafa sinirleri, iç organlar, bellek ve dil, damarlar ve kesitler, hücre ve sinyal, sinaps ve reseptörler, bariyer ve enerji, öğrenme ve plastisite, göz, görme devreleri ve dört lobun alt bölgelerini kapsar. Derslerde 120 farklı okuma bağlantısı vardır. Uygulama, tıp eğitimi için başlangıç ve tekrar aracıdır. Tam bir fakülte müfredatı veya tanı aracı olarak doğrulanmamıştır. Uzman incelemesi ve çocuklarla kullanım testi henüz yapılmadı.

Ortak [FreeSurfer yüzeyi](public/licenses/BRAIN.md) 24 yüzey parçasından 13 öğretim grubu oluşturur. Omurilik ve hipotalamus ayrı ağlar halinde modellenmedi. [Hahn ve ark.](https://pmc.ncbi.nlm.nih.gov/articles/PMC4585501/) 94 katılımcıda grup ölçülerini raporladı. Toplam kafa içi hacim beyin dokusuyla birlikte beyin omurilik sıvısını da içerir. Bu özetler dört bağımsız ortalama yüzey oluşturmaya yetmez. Hiçbir gruptan bir bireyin kimliği, becerisi veya zekâsı çıkarılamaz. [ENIGMA](https://pubmed.ncbi.nlm.nih.gov/34030966/) sonuçları ölçüte ve bölgeye göre değişmektedir.

## Dağıtım ve geliştirme

[Windows, Linux ve Android kurulum ve derleme yönergeleri](packaging/README.md). Paketler çevrimdışı çalışır. Pages sürümünün ilk yüklemesi, kaynak okumaları ve indirme bağlantıları internet gerektirir. İlerleme bu cihazdaki uygulama veya tarayıcı profilinde kalır. Hesap, analiz hizmeti ve sunucuya ilerleme aktarımı yoktur.

Node.js 24 ile proje dizininde çalıştır.

```sh
npm ci
npm test
npm run dev
```

Terminaldeki yerel bağlantıyı aç. Üretim derlemesi için `npm run build` ve `npm run preview` komutlarını kullan. Göreli dosya yolları `/neuroanatomy/` alt dizinini ve yerel paketleri destekler. Model kaynaklarına [atıf notlarından](public/licenses/BRAIN.md), yapay ses üretimine [ses belgelerinden](docs/audio/voice-README.md), lisanslara [katkılar sayfasından](CREDITS.md) ulaşabilirsin.

All or portions of this licensed product (such portions are the "Software") have been obtained under license from The General Hospital Corporation "MGH" and are subject to the following terms and conditions: [FreeSurfer Software License, version 1.0](public/licenses/FreeSurfer.txt).
