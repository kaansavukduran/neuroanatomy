## Görme modelinin yerel denetimi

Chromium, Playwright, NumPy ve Pillow gerekir. Kaynak depoda `npm ci` çalıştırıldıktan sonra boş bir çıktı dizininden aşağıdaki komutları çalıştırın. `REPO` depo kökünün mutlak yoludur. İstenirse `EYES` başka bir JavaScript dosyasını işaret edebilir.

```sh
export REPO=/projenin/yolu
export EYES="$REPO/src/eyes.js"
python /betiklerin/yolu/render_eyes.py whole cut path
python /betiklerin/yolu/audit_eyes.py
```

Betik yerel Three.js ve `brain.glb` ile uygulamanın ışık düzenini kullanır. Gözleri ve ana görme yolunu başsız Chromium içinde çizer. Varsayılan kamera ile gözlerin ve tüm kortikal yüzeyin görüntüsü `whole.png` olur. `cut.png` ve `path.png` görsel kontrol içindir. WebGL yoksa kullanılacak çıktılar `cut.webp`, `cut-map.png`, `path.webp`, `path-map.png` ve `eyes.json` dosyalarıdır. Piksel haritalarında 0 arka plandır. 1 ile 11 arasındaki kimlikler sırayla `eye optic chiasm tract lgn radiation iris cornea lens retina disc` alanlarına karşılık gelir.

`audit_eyes.py` göz kürelerinin konumunu, görme sinirlerinin çıkışlarını, talamus işaretlerinin yüzeye temasını ve ışınım uçlarının perikalkarin bölgedeki üçgenlere uzaklığını denetler. Bu denetim ayrıca kesit ve yol yedeklerindeki her işaretçinin doğru bölgeye düştüğünü doğrular. Sonuçlar tıbbi doğrulama veya uzman incelemesi anlamına gelmez.
