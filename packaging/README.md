# Nöroanatomi için çevrimdışı paketler

Tüm hedefler `npm run build` ile üretilen `dist/` dizinini kullanır. Model, sesler, yazı tipleri ve dersler paket içindedir. Kaynak makaleleri açmak için internet gerekir. Uygulama içi kayıtlar farklı platformlar arasında eşitlenmez.

## Kullanım

- **Windows 10/11 x64**. ZIP dosyasına sağ tıklayın, **Tümünü ayıkla** seçeneğiyle yazılabilir bir klasöre açın. `Neuroanatomy/Neuroanatomy.exe` dosyasına çift tıklayın. Tam sürüm verileri aynı klasördeki `NeuroanatomyData` içinde tutar. EXE için Authenticode dağıtım sertifikası kullanılmadı.
- **Linux x86-64**. İndirme dizininde aşağıdaki iki komutu çalıştırın. FUSE çalışmıyorsa komutun sonuna `--appimage-extract-and-run` ekleyin. Tam paketin Chromium güvenlik modeli kullanıcı ad alanlarına ihtiyaç duyar. Dağıtım bu özelliği engelliyorsa Lite paketini seçin.

```sh
chmod +x Neuroanatomy-0.1.0-Linux-x86_64.AppImage
./Neuroanatomy-0.1.0-Linux-x86_64.AppImage
```

- **Lite**. Daha küçük Windows ve Linux paketlerinde dosya adı `Neuroanatomy-Lite-` ile başlar. Windows'ta Edge veya Chrome, Linux'ta Chromium tabanlı tarayıcı tercih edilir. Bulunamazsa sistem tarayıcısı açılır. Uygulama içinde yer alan dosyalar yalnızca cihazdaki geri döngü adresinden, her açılışa özel rastgele bir yolla sunulur. Pencere kapandığında bu yerel hizmet kısa süre sonra sonlanır. Kayıtlar tarayıcı profiline ve kullanılan bağlantı noktasına bağlıdır. Aynı anda ikinci bir kopya açıldığında başka bir bağlantı noktası kullanılabilir. Windows'ta Edge ve Chrome için profil `NeuroanatomyLite` klasöründe tutulur.
- **Android**. Android 8 veya sonrası ve güncel Android System WebView gerekir. APK dosyasını açın ve Android'in yükleme adımlarını izleyin. Özel imzalı bu paket Google Play sürümü değildir. Paket internet izni istemez. Dış kaynaklar cihaz tarayıcısında açılır. Ek metin seslendirme için cihazda çevrimdışı Türkçe ses bulunmalıdır.

## Kaynak koddan üretim

Linux x86-64 üzerinde Python 3.10+, Pillow, Node.js 22.20+, npm, curl, unzip, squashfs-tools 4.6 veya sonrası gerekir. Lite paketler için ayrıca Go 1.24+ kullanın. Komutları proje kökünde çalıştırın.

```sh
npm ci
npm run build
npm ci --prefix packaging --ignore-scripts
python3 packaging/build.py linux --icon public/icon.png
python3 packaging/build.py win32 --icon public/icon.png
python3 packaging/build.py linux --lite --icon public/icon.png
python3 packaging/build.py win32 --lite --icon public/icon.png
```

Android için Java 17 veya 21 JDK, SDK Platform 35 ve Build-Tools 35.0.0 gerekir. `ANDROID_HOME` Android SDK dizinine işaret etmelidir. Derleme `javac` yerine `ECJ` ortam değişkeniyle gösterilen Eclipse Java derleyici JAR'ını da destekler. İmzalama için tek anahtarlı PKCS#12 dosyasını ve onun parolasını içeren tek satırlı ayrı bir metin dosyasını depo dışında tutun. Bu dosyaları yayımlamayın. Güncellemede aynı imza anahtarını kullanın ve `--code` değerini artırın.

```sh
export PATH="$ANDROID_HOME/build-tools/35.0.0:$PATH"
export ANDROID_JAR="$ANDROID_HOME/platforms/android-35/android.jar"
export NEURO_KEYSTORE="/gizli/dizin/neuroanatomy.p12"
export NEURO_PASS_FILE="/gizli/dizin/parola.txt"
python3 packaging/build.py android --icon public/icon.png --version 0.1.0 --code 1
```

Tüm paketler varsayılan olarak `release/` dizinine yazılır. `--out` ile hedefi değiştirebilirsiniz. İmzalama dosyaları ve kişisel veriler hiçbir zaman `dist/` dizinine konmamalıdır. Android çıktısı `apksigner verify` ve `zipalign -c` ile otomatik kontrol edilir.

## Bağımlılıklar ve lisanslar

| Bileşen | Kaynak | Kapsam |
| --- | --- | --- |
| Electron 45.7.0 | [Resmî sürüm](https://github.com/electron/electron/releases/tag/v45.7.0) | MIT. Tam paketlerde LICENSE ve LICENSES.chromium.html dosyaları korunur. |
| AppImage type2-runtime | [fedfad5](https://github.com/AppImage/type2-runtime/tree/fedfad51acc2860b2916a1eef32ba4a500ff31ef) | MIT. Linux paketinde AppImage-LICENSE ve çalışma zamanının bileşen bildirimleri bulunur. |
| Go | [Go lisansı](https://go.dev/LICENSE) | BSD-3-Clause. Lite paketlerde Go-LICENSE bulunur. |
| resedit ve pe-library | [resedit](https://github.com/jet2jet/resedit-js) | MIT. Yalnız Windows ikonu ve sürüm bilgisi derlenirken kullanılır. |

İndirilen Electron arşivleri ve AppImage çalışma zamanı SHA-256 ile doğrulanır. AppImage'in `continuous` dosyası değiştiğinde derleme durur. Kaynak sürümünü, lisansı ve özet değerini doğrulamadan yeni dosyayı kullanmayın. `NEURO_CACHE` dizininde doğrulanmış kopyaları saklayabilirsiniz.
