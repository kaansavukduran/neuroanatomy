# Korteks ölçümleri

Sorouri Khorashad ve arkadaşları, İran’da 140 kişiyi aynı oturumda iki kez yapısal MR ile inceledi. Araştırmada hormon tedavisi öyküsü olan trans adaylar dışlandı. Grupların ortalama yaşı 24,37 ile 26,03 arasında değişiyordu. Katılımcı sayısı iki tarama nedeniyle iki katına çıkmaz. Çalışma yaşa, tedaviye veya topluma göre genellenemez.

- [2019 ön baskısı, Tablo 4, s. 31 ve 32](https://www.biorxiv.org/content/10.1101/861864v1.full.pdf#page=31) sayısal kaynaktır. Yalnızca “Surface area” ve “Cortical Thickness” başlıkları altındaki grup ortalamaları alındı. Kortikal hacim satırları yüzey alanı satırlarıyla bire bir örtüşüyor. Bu yüzden kortikal hacimler kullanılmadı.
- [Hakemli makale](https://doi.org/10.1002/jnr.24702), Journal of Neuroscience Research, 2020, 98(11), 2166–2177. [PubMed özeti](https://pubmed.ncbi.nlm.nih.gov/32776583/) grup büyüklüklerini, araştırma tasarımını ve kalınlıkta istatistiksel fark saptanmadığını doğruluyor. [Üniversite arşivi](https://biblio.ugent.be/publication/8686939) tam metni erişim kısıtlı listeliyor. Dergideki sayıların ön baskıyla bire bir eşleştiği doğrulanamadı.

## Dosya yapısı

Her grupta `n` katılımcı sayısıdır. `cw` cis kadın (30), `cm` cis erkek (30), `tw` trans kadın (40), `tm` trans erkek (40) grubunu belirtir. Her iki yarımkürede beş bölge ölçüldü. `_L` anatomik sol, `_R` anatomik sağdır.

| Anahtar | Bölge |
| --- | --- |
| fusiform | Fusiform girus |
| inferiorparietal | Alt parietal lobül |
| postcentral | Postsantral girus |
| precentral | Presantral girus |
| frontalpole | Frontal kutup |

`cortical.json` alanlarında ilk sayı yüzey alanının mm² cinsinden ortalaması, ikinci sayı kalınlığın mm cinsinden ortalamasıdır. `cortical-sd.json` aynı düzende grup içi standart sapmaları içerir. Bu değerler standart hata veya güven aralığı anlamına gelmez. Yalnızca aynı çalışma, aynı bölge, aynı taraf ve aynı birimdeki ölçümler karşılaştırılabilir.

## Görselleştirme

Renkler seçilen iki örneklem arasındaki betimleyici alan farkını gösterebilir. Ölçümü bulunmayan bölgeler ayrı bir açıklamayla ortak şablon olarak bırakılmalıdır. Saydamlık tek başına eşitlik kanıtı değildir. Kalınlıkta çoklu karşılaştırma düzeltmesinin ardından grup etkisi saptanmadı. Ön baskının 2. tablosundaki tekrarlı ölçüm sonuçlarında sol frontal kutup ve sağ postsantral girus alanlarında da genel grup etkisi saptanmadı. Diğer bölgelerde genel grup etkisi bulunması her ikili karşılaştırmada fark olduğu anlamına gelmez. Örneğin 3. tabloda sağ fusiform alanının cis erkek ve cis kadın karşılaştırması için p = 0,065 verilmiş, metindeki genelleme bu değerle uyuşmuyor. Ortalama farklarına anlamlılık etiketi eklenmemelidir.

Grup ortalamaları ölçülmüş bir üç boyutlu şekil veya doku sınırı sunmaz. Yüzey alanı ve kalınlıktan tüm beynin büyüklüğü çıkarılamaz. Bu ölçümler bir kişinin cinsiyet kimliği, davranışı veya zekâsı hakkında çıkarım yapmaya elverişli değildir. Farklı bir araştırmadaki iç yapı hacimleriyle birleştirildiğinde her katmanın örneklemi ayrı gösterilmelidir.
