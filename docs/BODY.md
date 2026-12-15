# Vücut ve sinirler

Gövdede 32 konu seçilebilir. Model 12 çift kafa sinirini, omurilik ile 31 çift spinal sinirin çıkışını, boyun, kol ve bacak sinir ağlarını, sempatik zinciri ve seçili organ dallarını gösterir. Bir sinirin uçları çok sayıda hücreye ulaşabilir. Her dal için görünen tek uç, öğrenmeyi kolaylaştıran bir örnektir.

- Birleşik modeldeki beyin, uygulamanın FreeSurfer fsaverage şablonudur. İlgili atıf ve koşullar [beyin kaydında](../public/licenses/BRAIN.md) yer alır.
- Gövde, gözler, organlar, sinir eğrileri ve dallar bu uygulama için üretildi. Dış yüzey, anatomik duruşu temsil eden kesitlerin yumuşatılarak birleştirilmesiyle oluşur. Ölçek santimetredir. Önden bakarken kişinin sağı görüntünün solunda kalır.
- Omurilik belde sonlanır. Daha aşağıdaki demet, kanal içinde aşağıya ilerleyen sinir köklerini gösterir. Kalınlıklar okunabilirlik için büyütüldü. Birbiri önünden geçen iki çizgi, o noktada sinaps yapıldığı anlamına gelmez.
- Sinir ağı şematiktir. Model kişisel ölçüm, sinir lifi izleme ya da cerrahi planlama amacıyla kullanılamaz. Organ ve kas dalları, alt çekirdekler, gangliyonlar ve kişiden kişiye değişen yollar örneklerle sınırlı tutuldu. Bu görünümdeki beden gruplar arasında fark göstermek için kullanılmaz.

## Yüzey üretimi

Python betiği için kullanılan sürümler NumPy 2.3.5, SciPy 1.17.0 ve VTK 9.3.1. Betik çalıştığı dizine body.bin yazar. İki adet little-endian uint32 sayı sırasıyla köşe ve üçgen sayısını verir. Ardından köşe başına üç int16 koordinat (santimetrenin yüzde biri) ve üçgen başına üç uint16 indis gelir. Three.js yükleyicisi normalleri yeniden hesaplar. Python bağımlılıkları yalnızca gövdeyi yeniden üretirken gerekir.
