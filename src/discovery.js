// The first scene doubles as the free atlas. A tap on any structure opens it.
export const journey = [
 ['Gözden beyne','Kırmızı bir top düşün. Toptan gelen ışık gözüne girer. Peki, beynin topu nasıl görür?',null],
 ['Işık içeri girer','Işık önce saydam bir pencereden geçer. Adı kornea. Gözünün önünde, saatin camı gibi durur.','cornea'],
 ['Resim netleşir','İçeride küçük bir mercek var. Topun görüntüsünü gözünün arkasına odaklar.','lens'],
 ['Işık habere dönüşür','Gözünün içini kaplayan ince tabakaya retina denir. Buradaki hücreler ışığı algılar. Şimdi bir haber yola çıkabilir.','retina'],
 ['Gözden çıkan yol','Her gözün arkasında bir görme siniri var. İçindeki incecik lifler retinadan gelen haberleri taşır.','optic'],
 ['Yollar buluşur','İki yol ortada buluşur. Bazı lifler karşıya geçer. Diğerleri kendi tarafında kalır.','chiasm'],
 ['Beyinde bir durak','Haber talamus denen yere uğrar. Burada görme için küçük bir durak bulunur.','lgn'],
 ['Arkaya doğru','Bu duraktan çıkan lifler yelpaze gibi açılır. Haberi beyninin arkasına taşır.','radiation'],
 ['Çizgileri bul','Başının arkasını elinle göster. Buradaki görme alanı, topun kenarındaki küçük çizgileri ayırt etmeye yardım eder.','pericalcarine'],
 ['Sıra sende','Gözden gelen haber beynin hangi lobuna ulaştı? Modelde o bölgeye dokun.','occipital'],
 ['Bu bir top!','Buldun! Oksipital lob görme bilgisini işler. Başka bölgelerle birlikte topu tanımana ve yerini bulmana yardım eder.','occipital']
].map(([title,text,region])=>({title,text,region}))
export const challenges=[
 ['occipital','Görme','Hangi lob gözlerinden gelen haberleri işler?','Başının arkasında, mor renkle gösterilen yere bak.'],
 ['temporal','İşitme','Bir kuş ötüyor. Bu sesi duymana hangi lob yardım eder?','Kulağının üstündeki yeşil bölgeyi bul.'],
 ['parietal','Dokunma','Elinde bir top var. Topun eline nerede değdiğini hangi lob bulmana yardım eder?','Başının üstündeki mavi bölgeyi bul.'],
 ['frontal','Hareket','Parmaklarını oynatmaya karar verdin. Bu hareketi başlatmana hangi lob yardım eder?','Alnının arkasındaki turuncu bölgeyi bul.']
].map(([region,title,text,hint])=>({region,title,text,hint}))
const o=(name,latin,color,simple,detail,links)=>({name,latin,color,simple,detail,links:links.split(' ')})
export const ocular={
 eye:o('Göz','Bulbus oculi','#91d6f7','Gözün ışığı toplar. Arkasındaki duyarlı tabaka ışığı alır ve beyne giden haberi başlatır.','Retina ve görme siniri merkezi sinir sisteminin parçalarıdır. Retina, gelişim sırasında beynin ön bölümünden uzanan bir keseden oluşur. Kornea ve mercek ise ışığı odaklayan saydam yapılardır.','cornea iris lens retina disc optic'),
 optic:o('Görme siniri','Nervus opticus · II','#ffc579','Gözünün arkasından çıkan ince lifler, haberi beynine götürür.','Retinanın ganglion hücrelerinin uzantıları optik diskte birleşir. Bu lifleri gözden çıktıktan sonra merkezi sinir sistemindeki oligodendrositler miyelinle sarar. Her sinir bir gözden gelir.','disc chiasm'),
 chiasm:o('Görme kavşağı','Chiasma opticum','#fa918e','Yollar burada buluşur. Liflerin bir kısmı karşıya geçer.','Yalnızca retinanın buruna yakın yarısından gelen lifler çaprazlaşır. Şakağa yakın yarının lifleri aynı tarafta kalır. Böylece sol görme alanı sağ beyin yarısına, sağ görme alanı sol yarıya iletilir.','optic tract'),
 tract:o('Optik traktus','Tractus opticus','#f5b085','İki gözünle de solda gördüğün bir topun haberi artık aynı yoldan gider.','Kavşaktan sonraki her demet, karşı görme alanını iki gözden taşır. Liflerin çoğu talamustaki lateral genikulat çekirdekte sonlanır. Bazı lifler göz bebeği refleksi gibi başka devrelere katılır.','chiasm lgn brainstem'),
 lgn:o('Görme çekirdeği','Corpus geniculatum laterale · LGN','#ffe07d','Beyninin ortasında, talamusta, görme haberlerini alan bir durak var.','Lateral genikulat çekirdek talamusun arka ve dış kesimindedir. Sağ ve sol gözden gelen bilgiler ayrı hücre katlarına ulaşır. Çekirdek görme korteksinden de geri bildirim alır.','tract thalamus radiation'),
 radiation:o('Görme ışınımı','Radiatio optica','#a9dcff','Bu lifler yelpaze gibi açılır. Haberi beyninin arkasına taşır.','Çekirdekten çıkan aksonların alt bölümü temporal lobda öne kıvrılır ve üst görme alanını taşır. Üst bölüm parietal lobdan geçerek alt görme alanını taşır. İkisi de kalkarin oluğun çevresine ulaşır.','lgn pericalcarine occipital'),
 iris:o('İris','Iris','#6ddbc2','Gözünün renkli halkasıdır. Ortasındaki açıklık büyüyüp küçülebilir.','Göz bebeği, irisin ortasındaki açıklıktır. İristeki halka biçimli kas ışıkta göz bebeğini daraltır. Işınsal kas genişletir. Böylece göze giren ışık miktarı değişir.','cornea lens brainstem'),
 cornea:o('Kornea','Cornea','#89cdff','Gözünün önündeki saydam pencere ışığı içeri alır ve büker.','Gözün ön yüzünde yer alır. Hava ile kornea arasındaki kırılma indisi farkı, gözün toplam kırma gücünün büyük kısmını sağlar.','iris lens'),
 lens:o('Mercek','Lens crystallina','#98eff1','Tıpkı bir büyüteç gibi ışığı toplar. Yakına bakarken şekli değişir.','Yakına bakarken siliyer kas kasılır ve merceği geren lifler gevşer. Mercek daha yuvarlak hale gelerek kırma gücünü artırır. Bu ayara akomodasyon denir.','iris retina'),
 retina:o('Retina','Retina · Ağ tabaka','#ff936e','Gözünün içindeki ince tabakadır. Işığı algılayan minicik hücreler burada yaşar.','Retina merkezi sinir sistemi dokusudur. Çubuklar ve koniler ışıkla elektriksel durumlarını değiştirir. Bipolar hücreler bilgiyi ganglion hücrelerine iletir. Onların uzantıları görme sinirini oluşturur.','lens disc optic'),
 disc:o('Optik disk','Discus nervi optici','#ffd475','İncecik lifler gözden burada çıkar. Bu küçük noktada ışığı gören hücre yoktur.','Ganglion hücresi aksonlarının birleştiği bölgede çubuk ve koni bulunmaz. Bu yüzden her gözün görme alanında küçük, doğal bir kör nokta vardır.','retina optic')
}
export const pathKeys=['eye','optic','chiasm','tract','lgn','radiation']
export const cutKeys=['cornea','iris','lens','retina','disc','optic']
