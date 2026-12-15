# Nöroanatomi

[3B atlası aç](https://kaansavukduran.github.io/neuroanatomy/) · [Uygulamayı indir](https://github.com/kaansavukduran/neuroanatomy/releases/tag/v0.1.0) · [Geliştirme planı](docs/superpowers/plans/2026-12-15-neuroanatomy.md)

Kırmızı bir topun görüntüsünün gözden beyne nasıl ulaştığını dinle. Beyni döndür, bir bölgeye dokun ve onunla birlikte çalışan yapıları bul. Türkçe ilk sürüm olan 0.1.0, 68 ders ve 293 yapay ses kaydı içerir. Çocuklarla birlikte kullanımda yetişkin eşliği önerilir.

![Uygulamada sesli keşif ve 3B atlas](docs/atlas.png)

## Nasıl kullanılır?

1. **3B Atlas** açıldığında **Dinle** ve **Sonraki adım** düğmeleriyle altı adımı izle. Son adımda görme bölgesini bul. Fare veya parmakla sürükleyerek döndür, iki parmakla ya da artı ve eksiyle yakınlaştır.
2. Bir etiketi, beyin yüzeyini veya listedeki adı seç. **Bağlantılar** ve **Alıştırma** bölümlerini aç. **Katmanlar → İç yapılar** ile derine bak. **Ayır** bir eğitim şemasıdır. Ayrı dokuların cerrahi olarak çıkarılmasını göstermez. WebGL 2 açılmazsa aynı modelin sabit ve tıklanabilir görünümü kullanılır.
3. **Dersler → İlk derse başla** ile bir konu aç. **Keşif**, **Temel** ve **Tıp** aynı basamağın farklı açıklamalarıdır. Doğru cevap verdiğinde ders tamamlanır. Keşif ve soru sesleri pakete dahildir. İleri metinlerde cihazın yerel Türkçe sesi gerekir.
4. **Sinir yolları** bölümünde görme, işitme, ince dokunma, ağrı ve sıcaklık, el hareketi, denge, koku veya tat yolunu seç. Şemadaki sayılar sırayı, kesikli çizgiler ek yolları gösterir. Şemalar liflerin gerçek üç boyutlu izleri değildir.
5. **Laboratuvar** bölümünde sinaps, kan-beyin bariyeri, ATP ve kreatin ile nöroplastisite deneylerinde koşulu değiştir. Sayısal tedavi etkisi hesaplanmaz.
6. **İnsan beyni** menüsünde dört araştırma grubundan birini seç. Grup seçimi yalnız oturumda tutulur. Beş bölgede çalışmanın yerel ağ ölçüsü ve grubun kafa içi hacim özeti görülebilir. Diğer yapıların grup ölçümleri bu uygulamada yoktur.

Klavyeyle Tab ve Enter kullan. Model odaktayken oklar döndürür. E ayırır, L etiketleri, C doku rengini, I seçili bölgeyi değiştirir, R görünümü sıfırlar. Ctrl+K veya ⌘K aramayı açar. Escape diyalogdan veya ayrıntıdan çıkar. Kaydırma çubukları görünmez. Dokunma, tekerlek ve klavyeyle metinlerin devamına erişebilirsin.

## Kapsam ve kanıt sınırı

12 ünite günlük keşif, yönler ve gelişim, omurilik ve duyu, hareket, kafa sinirleri, iç organlar, bellek ve dil, damarlar ve kesitler, hücre ve sinyal, sinaps ve reseptörler, bariyer ve enerji, öğrenme ve plastisite konularını kapsar. Derslerde 90 farklı okuma bağlantısı vardır. Uygulama, tıp eğitimi için başlangıç ve tekrar aracıdır. Tam bir fakülte müfredatı veya tanı aracı olarak doğrulanmamıştır. Uzman incelemesi ve çocuklarla kullanım testi henüz yapılmadı.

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
