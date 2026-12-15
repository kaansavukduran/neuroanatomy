# Dört araştırma grubunda bölgesel beyin hacimleri

## Kaynak

A. Manzouri ve I. Savic, *Possible Neurobiological Underpinnings of Homosexuality and Gender Dysphoria*, Cerebral Cortex, 29(5), 2084–2101, 2019. Makale 31 Temmuz 2018 tarihinde çevrimiçi yayımlandı. [DOI 10.1093/cercor/bhy090](https://doi.org/10.1093/cercor/bhy090) · [Tam metin](https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/)

`volumeStudy.json` yalnızca toplu yayımlanmış değerlerden hesaplandı. Dosyada katılımcı MR görüntüsü, kişisel ölçüm veya kimlik tahmini bulunmaz.

## Örneklem ve ölçüm

Stockholm'de yürütülen bu kesitsel çalışmada 207 yetişkin yer aldı. Trans katılımcıların görüntüleri cinsiyet uyumuna yönelik hormon tedavisi ve cerrahi girişim öncesinde alındı. Araştırmacılar 3 teslalık GE Discovery MR750 cihazında elde edilen T1 ağırlıklı görüntüleri FreeSurfer 5.1 ile işledi, bölge sınırlarını görsel olarak kontrol etti ve gerektiğinde düzeltti.

- [Katılımcılar ve Tablo 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/#bhy090TB1) örneklemi ve yaşları verir.
- [Data acquisition](https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/#bhy090s3) cihazı ve görüntü işleme yöntemini açıklar.
- [Tablo 4, Structural volumes](https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/#bhy090TB5) sağ ve sol taraftaki beşer yapının hacimlerini cm³ cinsinden verir. 1 cm³ tam olarak 1 mL'dir.
- [Tablo 4 dipnotu](https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/#bhy090tfn5) yazarların istatistiksel grup karşılaştırmalarında bölge hacminin kafa içi hacme oranını kullandığını belirtir. Burada aktarılanlar tablonun ham hacim ortalamalarıdır.

## Altı sütundan dört gruba

Tablo 1 ile Tablo 4'ün sütun sıraları farklıdır. Yaş ve örneklem bilgileri sütun etiketlerine göre eşleştirildi. Tablo 4'te sıralama HeM, HeW, TrM, TrW, HoM, HoW biçimindedir. Yazarlar cis katılımcıları cinsel yönelime göre iki alt gruba ayırdı. HeM ve HeW heteroseksüel, HoM ve HoW eşcinsel kontrol gruplarıdır. Çalışmanın yöntem bölümünde tüm cis kadınları ve tüm cis erkekleri kendi içlerinde bir araya getiren bir analiz de tarif edilir.

| Dosya anahtarı | Araştırma grubu | Katılımcı | Her hacim için işlem |
| --- | --- | ---: | --- |
| `cw` | Cis kadın | 70 | (40 × HeW + 30 × HoW) / 70 |
| `cm` | Cis erkek | 70 | (40 × HeM + 30 × HoM) / 70 |
| `tw` | Trans kadın | 27 | TrW sütununda yayımlanan ortalama |
| `tm` | Trans erkek | 40 | TrM sütununda yayımlanan ortalama |

Örneğin cis kadınlarda sol hipokampus için (40 × 4,0 + 30 × 4,2) / 70 işlemi yaklaşık 4,086 mL verir. Kaynakta ortalamalar bir ondalık basamağa yuvarlandığı için iki cis grubu için hesaplanan değerler yaklaşıktır. Dosya ara hesaplama için en çok üç ondalık basamak taşır. Gösterimde yaklaşık 4,1 mL yeterlidir. Tablo 4'te ± işaretini izleyen değerlerin türü açıkça belirtilmediği için bunlardan güven aralığı veya standart sapma hesaplanmadı.

## Satırların izlenmesi

Satırlar, [PubMed Central tam metninin](https://pmc.ncbi.nlm.nih.gov/articles/PMC6677918/) incelenen HTML kopyasındaki başlangıç numaralarıdır. Sayfa düzeni değişirse tablo ve satır adlarını esas alın.

| Veri | Yayındaki konum | HTML satırı |
| --- | --- | ---: |
| Katılımcı seçimi ve tedavi geçmişi | Tablo 1 öncesindeki katılımcı paragrafı | 1412 |
| Gruplar ve sayıları | Tablo 1, başlık ve N satırı | 1439–1462 |
| Cihaz ve hacim ölçümü | Data acquisition, ilk iki paragraf | 1541–1542 |
| Alt grupların birleştirilmesi ve oranlar | Subcortical structural volumes | 1552–1553 |
| Birim, sütunlar ve örneklem | Tablo 4, Structural volumes | 2144–2171 |
| `caudate_L` ve `caudate_R` | L ve R caudate volume | 2173, 2190 |
| `putamen_L` ve `putamen_R` | L ve R putamen volume | 2207, 2224 |
| `hippocampus_L` ve `hippocampus_R` | L ve R hippocampus volume | 2241, 2258 |
| `amygdala_L` ve `amygdala_R` | L ve R amygdala | 2275, 2292 |
| `thalamus_L` ve `thalamus_R` | L ve R thalamus volume | 2309, 2326 |
| Dışarıda tutulan kafa içi hacim | ICV volume | 2343 |
| İstatistiksel yöntemin açıklaması | Tablo 4 dipnotu | 2362 |

## Yorum sınırları

Bu ortalamalar belirli bir araştırma örneklemini özetler. Yaş, eğitim ve kafa içi hacim dağılımları gruplara göre değişir. Ham ortalamalar arasındaki farkların istatistiksel anlamlılığı, nedeni veya bir kişi için ne ifade ettiği bu dosyadan çıkarılamaz.

Kafa içi hacme beyin omurilik sıvısı da dahildir. İncelenen on bölgenin toplamı beynin yalnızca küçük bir kısmını kapsar. Bu ölçülerden beynin tamamının hacmi, bireysel anatomi, kimlik, zekâ veya beceri çıkarılamaz. Hacim tek başına bir yapının biçimini ve konumunu vermez. Makale, dört gruba ait üç boyutlu ortalama yüzeyler sunmuyor. Ortak atlas üzerindeki görsel karşılaştırmalarda ölçümün hangi yapı ve yarımküreye ait olduğu belirtilmelidir.
