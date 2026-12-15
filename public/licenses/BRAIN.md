# Nöroanatomi atlasının 3B yüzeyleri

`brain.glb`, [FreeSurfer fsaverage](https://surfer.nmr.mgh.harvard.edu/fswiki/FsAverage) şablonundan üretilmiş, eğitim için sadeleştirilmiş bir türevdir. Kaynak şablonun yazarları B. Fischl, M. I. Sereno, R. B. H. Tootell ve A. M. Dale. [Şablon ve lisans kaydı](https://github.com/templateflow/tpl-fsaverage/blob/master/template_description.json) ile [orijinal lisans](https://github.com/freesurfer/freesurfer/blob/dev/LICENSE.txt) geçerlidir.

The General Hospital Corporation (MGH), FreeSurfer Software License v1.0 (Şubat 2011). [Zorunlu önsöz, lisans ve değişiklik notu](FreeSurfer.txt) kaynak kod, kullanıcı belgeleri ve çalıştırılabilir tüm dağıtımlarda modelle birlikte korunmalıdır. Bu model, FreeSurfer'ın değiştirilmiş bir türevidir. Klinik kullanım, bireysel ölçüm veya tanı için uygun değildir.

## Verinin kapsamı

- Sağ ve sol dış korteks, FreeSurfer pial yüzeylerinden gelir. Desikan–Killiany bölgeleri [FreeSurfer'ın yaklaşık lob eşleştirmesine](https://surfer.nmr.mgh.harvard.edu/fswiki/CorticalParcellation) göre dört loba ayrıldı. İnsula ve singulat korteks ayrıca tutuldu. Etiketsiz orta hat yüzeyi çıkarıldı. Bazı kıvrımlar birden fazla lobu kapsar. Keskin renk sınırları öğretim kolaylığı içindir.
- Talamus, hipokampus, amigdala, bazal çekirdekler, beyincik, beyin sapı ve korpus kallozum, aynı şablonun `aseg.mgz` hacminden [FreeSurfer etiketleriyle](https://github.com/freesurfer/freesurfer/blob/dev/distribution/FreeSurferColorLUT.txt) çıkarıldı. Bazal çekirdekler grubu kaudat çekirdek, putamen, pallidum ve akumbens alanını içerir. Beyincik yüzeyi ince yaprak kıvrımlarını ayrı ayrı göstermez. Korpus kallozum orta hattı gösterir, tüm liflerin geçtiği yolları kapsamaz.
- 24 yüzey, 13 grubu gösterir. Sağ ve sol ayrımı, incelenen kişinin anatomik yönlerine göredir. Yüzeyler hafifçe yumuşatıldı, üçgen sayıları azaltıldı, gölgelendirme eklendi ve model merkeze taşındı. Modeli ayırmak temsili bir öğrenme işlemidir. Bu bölgeler gerçekte bağımsız parçalar gibi ayrılmaz.
- Tek bir ortak başvuru şablonu kullanılır. Bu şablon bir kişiyi, bir cinsiyet grubuna ait ortalamayı ya da kişinin kimliğini göstermez. Kişinin cinsiyet kimliği veya yetenekleri bu modelden çıkarılamaz.

## Kaynaklar ve yeniden üretim

1. Fischl ve ark. (1999), [High-resolution intersubject averaging and a coordinate system for the cortical surface](https://pubmed.ncbi.nlm.nih.gov/10619420/).
2. Desikan ve ark. (2006), [An automated labeling system for subdividing the human cerebral cortex on MRI scans into gyral based regions of interest](https://doi.org/10.1016/j.neuroimage.2006.01.021).
3. Fischl ve ark. (2002), [Whole brain segmentation. Automated labeling of neuroanatomical structures in the human brain](https://doi.org/10.1016/S0896-6273(02)00569-X).
4. [MNE-Python arşivi](https://github.com/mne-tools/mne-data/releases/download/fsaverage-1.1/fsaverage-root.zip), SHA-256 `17b579e5102c75ce1b8b6a1194abdee9ee75aea5bcac33ad77acf3d77b232c16`.

Yeniden üretim için `build_brain.py` betiğini ayrı, boş bir çalışma dizininde çalıştırın. Betik 187 MiB arşivi indirir, doğrular ve ilgili dosyaları açar. Yalnızca son `brain.glb` ile lisans ve atıf belgelerini dağıtın. Modeldeki bir birim kaynak verinin yaklaşık 1 mm'sine karşılık gelir. X arkaya, Y yukarıya, Z anatomik sola artar. Ortak başlangıç noktası modelin kuşatma kutusunun merkezidir.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install numpy==2.3.5 scipy==1.17.0 nibabel==5.5.0 scikit-image==0.26.0 fast-simplification==0.2.0 embreex==4.4.0.post1
.venv/bin/python build_brain.py
```

İlk üretimde Python 3.12.14 ve Linux x86-64 kullanıldı. Çıktı 132.765 nokta ve 260.695 üçgen içerir. Khronos glTF Validator 2.0.0-dev.3.10 dosya biçiminde sıfır hata ve sıfır uyarı bildirdi. Bu kontrol anatomik doğruluğa ilişkin klinik onay sağlamaz.

## WebGL gerektirmeyen görseller

Yandan ve iç yapılara odaklı WebP görüntüleri aynı modelin saydam, önceden hesaplanmış izdüşümleridir. Renkler uygulamanın bölge listesinden gelir. Bu görüntüler ve bölgelerin tıklama alanlarını belirleyen gri tonlu haritalar da modelle aynı lisans koşullarına tabidir. İsteğe bağlı yeniden üretim için yukarıdaki ortama Pillow ekleyin ve model dosyasının bulunduğu dizinde `python render_brain.py /projenin/yolu/src/atlas.js` komutunu kullanın.
