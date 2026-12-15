# Ders seslerini yeniden oluşturma

Uygulama hazır MP3 dosyalarını yerel olarak çalar. Ses üretimi geliştirme aşamasında yapılır. Gerçek kişiye ait kayıt kullanılmaz. Model ve atıf bilgileri `voice-credit.md` dosyasındadır.

1. `generate.py`, `normalize.py`, `verify.py` ve `phrases.json` dosyalarını boş bir çalışma klasörüne koy. Python 3.12 ile ortamı oluştur.
2. İlk kurulumda yalnızca aşağıdaki bağımlılıkları ve dört açık ONNX dosyasını indir. Uygulamanın metni dosya indirme işlemine katılmaz.

```sh
python3 -m venv .env
.env/bin/python -m pip install numpy==2.3.5 scipy==1.17.0 onnxruntime==1.32.0 soundfile==0.14.0 lameenc==1.9.0
url='https://huggingface.co/ozgurguler/ahenk-cep-tr/resolve/f8782a9b237fee68587ce91ba802dfbb2f1513bb/onnx'
curl -fSL "$url/ahenk-cep.json" -o cfg.json
echo '5df4d66c71f1dd9442fd973f3b8637861243f7b01e3d17f44cf76c53f3e3d2f6  cfg.json' | sha256sum -c -
for name in text cond step decoder
do
  curl -fSL "$url/$name.onnx" -o "$name.onnx"
done
```

3. Bundan sonraki adımlar çevrimdışı çalışır. `phrases.json` içindeki dosya adları uzantısız yazılır. Kısa bir cümle ya da `{"text":"Bir cümle.","speed":0.93,"seed":7}` gibi bir nesne kullanılır. Soru ile üç seçenek arasında `|` işareti duraklama ekler. Özel adları, Romen rakamlarını ve tıbbi kısaltmaları `normalize.py` içinden kontrol et.
4. MP3 üretimini ve dosya denetimini çalıştır.

```sh
.env/bin/python generate.py phrases.json mp3
.env/bin/python verify.py phrases.json mp3
```

Üretim aracı dört ONNX dosyasının SHA-256 değerlerini manifestle karşılaştırır. Doğrulama aracı Türkçe metni, kayıt sayısını, özet değerlerini, örnekleme hızını ve sinyal seviyesini denetler. Sesletimi ayrıca dinleyerek kontrol et. Aynı modelde ve işleme adımlarında bile işlemciye göre küçük farklar olabilir. Modeli, geçici Python ortamını ve ara dosyaları son kullanıcı paketine ekleme.
