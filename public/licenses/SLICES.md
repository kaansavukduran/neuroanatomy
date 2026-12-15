# MR kesitleri

`slices.png` için kaynak, [FreeSurfer fsaverage](https://surfer.nmr.mgh.harvard.edu/fswiki/FsAverage) ortalama şablonundaki `mri/T1.mgz` ve `mri/aseg.mgz` hacimleridir. Görüntüler bir kişinin MR çekimini veya cinsiyet grubuna özgü bir ortalamayı temsil etmez. [Bölge etiketleri](https://github.com/freesurfer/freesurfer/blob/dev/distribution/FreeSurferColorLUT.txt) otomatik bölümlemeden gelir ve anatomik sınırlar yaklaşıktır. Görüntüler eğitim içindir. Klinik tanı, tedavi veya kişisel ölçüm için kullanılmamalıdır.

- The General Hospital Corporation (MGH), FreeSurfer Software License v1.0 (Şubat 2011). Dağıtımla birlikte [önsözü, lisansı ve değişiklik notlarını](FreeSurfer.txt) koruyun.
- Fischl ve ark. (1999), [High-resolution intersubject averaging and a coordinate system for the cortical surface](https://pubmed.ncbi.nlm.nih.gov/10619420/).
- Fischl ve ark. (2002), [Whole brain segmentation. Automated labeling of neuroanatomical structures in the human brain](https://doi.org/10.1016/S0896-6273%2802%2900569-X).
- [MNE-Python arşivi](https://github.com/mne-tools/mne-data/releases/download/fsaverage-1.1/fsaverage-root.zip), SHA-256 `17b579e5102c75ce1b8b6a1194abdee9ee75aea5bcac33ad77acf3d77b232c16`.

## Yeniden üretme

Arşivi `fsaverage.zip` adıyla kaydedin. `build_brain.py` ile aynı arşivi kullanabilirsiniz. Ayrı bir Python ortamında çalıştırın.

```sh
python3 -m pip install numpy==2.3.5 nibabel==5.5.0 Pillow==13.0.0
python3 build_slices.py fsaverage.zip
```

Betik SHA-256 değerini, 256³ hacimlerin dönüşüm matrislerini, 8 bit aralığını ve kesitlerdeki 43 yapı kodunun kapsamını denetler. Sonuç `slices.png` dosyasını uygulamanın `public` klasörüne kopyalayın. PNG veri içerir. Renk dönüşümü veya kayıplı sıkıştırma konumlara karşılık gelen yapı kodlarını bozabilir.

## Üç boyutlu atlasla eşleme

Bitişik voksellerin merkezleri arası mesafe 1 mm'dir. Sıfır tabanlı (i, j, k) indislerinin `brain.glb` koordinatları X = 110,271 − k, Y = 123,4107933 − j ve Z = i − 127,36136246 olarak hesaplanır. X arkaya, Y üste, Z anatomik sola artar.

Her görüntü 192 × 192 mm alanı 192 × 192 pikselde gösterir. Düzlemin merkezi, değişen eksen dışında, (−1,229, −0,0892067, 0,13863754) mm'dir. Aynı yöndeki kesitler arasında 4 mm vardır. Kesit yönü değiştiğinde işaretçinin yeni eksendeki konumuna en yakın mevcut görüntü seçilir.

| Düzlem | Kesitler | Görüntüde sağa | Görüntüde yukarı |
| --- | --- | --- | --- |
| Aksiyel | 35, j = 188 → 52 | +Z, anatomik sol | −X, ön |
| Koronal | 44, k = 196 → 24 | +Z, anatomik sol | +Y, üst |
| Sagittal | 35, i = 60 → 196 | +X, arka | +Y, üst |

PNG, soldan sağa 12 sütun ve 10 satırda 114 kesit ile 6 boş alan içerir. Kırmızı kanalda özgün T1 sinyal değerleri, yeşil kanalda aseg kodları tutulur. Uygulama görüntüleme sırasında T1 değerlerini 1,75 ile çarpar, en fazla 255 gösterir ve seçilen yapıların renklerini ekler. Bu işlem konum veya etiket bilgisini değiştirmez.
