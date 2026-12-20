// =====================================================================
//  BİLGİ KÜTÜPHANESİ MAKALELERİ
//  Yeni makale eklemek için listeye bir öğe ekle. "icerik" düz HTML'dir.
//  Bölüm başlıkları <h2 id="..."> ile yazılırsa içindekiler otomatik oluşur.
// =====================================================================

const MAKALELER = [
  {
    slug: "dogru-tasarim",
    baslik: "Doğru Tasarım: Çizimde Kalan Hata Atölyede Paraya Dönüşür",
    kategori: "Tasarım Yaklaşımı",
    ozet: "İyi bir tasarım sadece çalışan değil; işlenebilen, monte edilebilen, standart parçalarla kurulan ve bakımı yapılabilen tasarımdır. Parçanın nerede ve nasıl üretileceğini bilmenin, hazır ürün gruplarına hâkim olmanın ve yanlış tasarımın zaman ve maliyete etkisinin pratik rehberi.",
    tarih: "2026-12-19",
    okuma: 9,
    etiketler: ["DFM", "İmalat", "Sac metal", "CNC", "Standart parçalar", "Maliyet"],
    icerik: `
<p class="giris">Bir makineyi SolidWorks'te çizmek bugün hiç olmadığı kadar kolay. Ekranda her şey birbirine oturur, her delik tam yerindedir, her yüzey mükemmeldir. Asıl sınav, model atölyeye gittiğinde başlar. Lazer operatörü, abkantçı, CNC'ci ve montajcı tasarımı ilk kez "gerçek hayatta" görür ve tasarımcının masa başında vermediği kararlar orada, çok daha pahalıya verilir.</p>

<p>Benim için doğru tasarım şudur: <strong>işlevini yerine getiren, en uygun yöntemle üretilebilen, kolay monte edilen, bakımı yapılabilen ve gereksiz maliyet taşımayan</strong> tasarım. Bu beş maddeden biri eksikse, tasarım "çalışıyor" olsa bile doğru değildir.</p>

<h2 id="maliyet">1. Hata ne kadar geç fark edilirse o kadar pahalıdır</h2>
<p>Sektörde "on kat kuralı" diye bilinen bir yaklaşım vardır: bir tasarım hatasını düzeltmenin maliyeti, hata bir sonraki aşamaya geçtikçe kabaca on katına çıkar. Rakamlar her işte farklıdır ama yön hep aynıdır.</p>
<div class="asama">
  <div><span>Konsept / 3D model</span><i style="width:2%"></i><b>× 1</b></div>
  <div><span>Teknik resim yayınlandı</span><i style="width:6%"></i><b>× 10</b></div>
  <div><span>Parçalar üretildi</span><i style="width:22%"></i><b>× 100</b></div>
  <div><span>Montaj / devreye alma</span><i style="width:55%"></i><b>× 1.000</b></div>
  <div><span>Sahada, müşteride</span><i style="width:100%"></i><b>× 10.000</b></div>
</div>
<p class="kaynak">Temsili ölçek. Sektörde genel kabul gören "on kat kuralı" yaklaşımı.</p>
<p>Modelde bir deliği 2 mm kaydırmak birkaç saniyedir. Aynı hata lazerden çıkmış 50 adet sacda fark edilirse ya hurda ya da elle rötuş demektir. Montajda fark edilirse makine bekler, ekip bekler, teslim tarihi kayar. Sahada fark edilirse işin içine servis, garanti ve itibar girer.</p>

<h2 id="imalat">2. Parçanın nerede ve nasıl işleneceğini bilmek</h2>
<p>Bir parçayı çizmeye başlamadan önce kendime şu soruyu sorarım: <em>"Bu parça hangi tezgâhta, hangi sırayla, kaç bağlamada üretilecek?"</em> Bu sorunun cevabı geometriyi baştan belirler.</p>

<h3>Lazer kesim</h3>
<ul>
  <li>Delik çapı sac kalınlığından küçük olmamalı. Daha küçük delikler ya kesilemez ya da kalitesiz çıkar; bu durumda sonradan delinmesi gerekir.</li>
  <li>Delikler ve kesimler kenara çok yakın olmamalı; en az 1,5–2 sac kalınlığı kadar et bırakılmalı.</li>
  <li>Aynı paftadan çıkacak parçalarda nesting düşünülmeli. Parça geometrisindeki küçük bir değişiklik plakadan çıkan adet sayısını ciddi şekilde artırabilir.</li>
</ul>

<h3>Abkant (büküm)</h3>
<ul>
  <li>Flanş boyu, kullanılacak V kalıba göre minimum değerin altında olmamalı. Kısa flanş kalıba oturmaz, bükülemez. <a href="tablolar.html#sac">Sac metal büküm tablosu →</a></li>
  <li>Büküm çizgisine çok yakın delikler bükümde ovalleşir. Delik ile büküm arasında en az yaklaşık 2 × sac kalınlığı + iç yarıçap kadar mesafe bırakılmalı.</li>
  <li>Bükümün köşeye denk geldiği yerlerde büküm rahatlatma (relief) kesiği konmazsa sac yırtılır.</li>
  <li>Tüm bükümlerde mümkünse aynı iç yarıçap kullanılmalı. Her farklı yarıçap ayrı kalıp ve ayrı ayar demektir.</li>
  <li>Büküm sırası düşünülmeli: bazı kapalı formlar teoride doğru olsa da bıçak veya kalıp çarpacağı için bükülemez.</li>
</ul>
<figure data-fig="bukum-delik" data-cap="Açınım üzerinde büküm çizgisi ve delik: delik büküme çok yakınsa bükümde ovalleşir."></figure>

<h3>CNC freze</h3>
<ul>
  <li>Freze çakısı yuvarlaktır; iç köşeler asla tam keskin olmaz. İç köşelere takım yarıçapı verilmeli, karşı parça da buna göre pahlanmalı veya köşesine boşaltma yapılmalı.</li>
  <li>Derin ve dar cepler uzun takım ister; uzun takım titrer, yavaş işler ve kırılır. Cep derinliğini takım çapının 3–4 katı civarında tutmak işi hem hızlandırır hem ucuzlatır.</li>
  <li>Parçanın kaç bağlamada işleneceği düşünülmeli. Her ters çevirme yeni bir bağlama, yeni bir sıfırlama ve yeni bir hata kaynağıdır. İşlemleri mümkün olduğunca aynı yüzeyde toplamak hem süreyi hem hatayı azaltır.</li>
  <li>Tutulacak yüzey bırakılmalı: mengeneye bağlanamayan parça işlenemez.</li>
</ul>
<figure data-fig="ic-kose" data-cap="Cep köşesi: freze çakısı yuvarlak olduğu için keskin iç köşede malzeme kalır (kırmızı)."></figure>
<figure data-fig="baglama" data-cap="İşlemlerin farklı yüzlere dağılması bağlama sayısını, süreyi ve hata riskini artırır."></figure>

<h3>Torna</h3>
<ul>
  <li>Kademeli millerde kademe sayısı azaltılmalı, kademe geçişlerine radyus veya pah verilmeli; hem çentik etkisi azalır hem rulman oturur.</li>
  <li>Segman ve keçe kanalları standart ölçülerde olmalı. <a href="tablolar.html#segman-dis">Segman tabloları →</a></li>
  <li>Dişin sonunda takım çıkışı (diş boşaltma) bırakılmalı.</li>
</ul>

<h3>Kaynaklı konstrüksiyon</h3>
<ul>
  <li>Kaynakçının torcu sokabileceği erişim olmalı. Çizimde olan ama torcun ulaşamadığı kaynak dikişi atölyede yapılmaz.</li>
  <li>Kaynak ısıdan dolayı parçayı çarpıtır. Hassas yüzeyler, rulman yatakları ve bağlantı delikleri kaynaktan <strong>sonra</strong> işlenecek şekilde tasarlanmalı ve resimde buna pay bırakılmalı.</li>
  <li>Simetrik kaynak dikişleri çarpılmayı azaltır.</li>
</ul>

<h3>Delik ve dişler</h3>
<ul>
  <li>Standart matkap ve kılavuz ölçüleri kullanılmalı. 6,8'lik delik her atölyede vardır; 6,73'lük delik için özel takım gerekir. <a href="tablolar.html#civata">Metrik cıvata tablosu →</a></li>
  <li>Kör deliklerde dişin dibine kılavuz payı bırakılmalı.</li>
  <li>Alüminyum gibi yumuşak malzemelerde sık sökülecek bağlantılar için helicoil veya diş burcu düşünülmeli.</li>
</ul>

<h2 id="tolerans">3. Tolerans ve yüzey kalitesi: gerektiği kadar, gerektiği yerde</h2>
<p>Dar tolerans ve düşük yüzey pürüzlülüğü bedava değildir. Her hassasiyet adımı daha yavaş işleme, ek operasyon (taşlama gibi) ve daha fazla ölçüm demektir.</p>
<ul>
  <li>Fonksiyonel yüzeyler (rulman yatağı, geçme yüzeyi, kızak yüzeyi) için gerçekten gereken tolerans verilmeli. <a href="tablolar.html#tolerans">Tolerans ve geçmeler tablosu →</a></li>
  <li>Geri kalan her şey için genel tolerans (ör. ISO 2768-m) yeterlidir; her ölçüye ayrı tolerans yazmak gereksizdir.</li>
  <li>Temas etmeyen yüzeylere Ra 0,8 yazmak, parçayı fonksiyonu değişmeden pahalılaştırmaktır. <a href="makale.html?m=teknik-resim-hatalari">Yüzey pürüzlülüğü tablosu (Teknik Resim Hataları yazısında) →</a></li>
  <li>GD&amp;T doğru kullanıldığında, ölçüleri daraltmadan parçanın fonksiyonunu garanti eder. Referans yüzeyleri (datum) parçanın montajda nasıl konumlandığına göre seçilmeli.</li>
</ul>

<h2 id="standart">4. Hazır ürün gruplarına hâkim olmak</h2>
<p>İyi bir tasarımcının en büyük gücü, neyi çizmemesi gerektiğini bilmesidir. Piyasada yıllardır seri üretilen, test edilmiş, kataloğu ve stoku olan bir ürünü sıfırdan tasarlamak hem zaman hem para kaybıdır.</p>
<ul>
  <li><strong>Rulman ve yataklar:</strong> standart rulmanlar, hazır yatak blokları (UCP, UCF gibi), flanşlı rulmanlar. <a href="tablolar.html#rulman">Rulman tablosu →</a></li>
  <li><strong>Lineer hareket:</strong> lineer raylar ve arabalar, vidalı miller, hazır lineer modüller.</li>
  <li><strong>Şase ve konstrüksiyon:</strong> alüminyum sigma profiller ve bağlantı elemanları; kaynak ve boya gerektirmeden hızlı şase kurmayı sağlar.</li>
  <li><strong>Tahrik:</strong> redüktörlü motorlar, servo ve step motorlar, kaplinler, kayış-kasnak setleri. <a href="hesaplar.html#mot">Motor ve redüktör hesabı →</a></li>
  <li><strong>Pnömatik:</strong> ISO standart silindirler, valf adaları, hazır bağlantı parçaları. <a href="hesaplar.html#pn">Pnömatik silindir hesabı →</a></li>
  <li><strong>Bağlantı elemanları:</strong> standart cıvata, somun, pul, pim, segman, kama.</li>
</ul>
<p>Hazır ürünlere hâkim olmak, sadece kataloğu bilmek değildir. Hangi üreticinin hangi ürünü stokta tuttuğunu, teslim sürelerini ve muadillerini bilmek de tasarımın parçasıdır. Teslim süresi 12 hafta olan bir parçaya bağımlı tasarım, ne kadar iyi çizilmiş olursa olsun, projeyi 12 hafta bekletir.</p>

<h2 id="montaj">5. Montajı ve bakımı tasarlamak</h2>
<ul>
  <li>Her cıvataya anahtarın veya alyanın girebileceği bir yol olmalı.</li>
  <li>Parçalar sadece doğru yönde takılabilecek şekilde tasarlanmalı (poka-yoke). Simetrik görünen ama simetrik olmayan parçalar montajda ters takılır.</li>
  <li>Makinede kullanılan cıvata çeşidi azaltılmalı. Aynı makinede M5, M6 ve M8 yerine mümkün olduğunca tek ölçü kullanmak hem stoğu hem montaj süresini azaltır.</li>
  <li>Aşınan parçalara (kayış, rulman, keçe, bıçak) makine sökülmeden ulaşılabilmeli.</li>
  <li>Ayar gerektiren yerlerde ayar imkânı (boydan delik, ayar vidası, şim) bırakılmalı; imalat toleransları ancak böyle telafi edilir.</li>
</ul>

<h2 id="kayip">6. Doğru tasarlanmazsa: zaman ve maliyet kayıpları</h2>
<p>Yanlış tasarımın maliyeti çoğu zaman faturada ayrı bir kalem olarak görünmez; projeye dağılır. Ama her seferinde aynı yerlerden çıkar:</p>
<div class="kayip-grid">
  <div><b>Hurda ve yeniden üretim</b><span>Üretilmiş parçanın çöpe gitmesi, malzeme ve tezgâh saatinin iki kez harcanması.</span></div>
  <div><b>Elle rötuş</b><span>Montajda eğe, matkap, taşlama ile parçayı "oturtmak". Hem zaman alır hem kaliteyi düşürür.</span></div>
  <div><b>Ek operasyon ve fason</b><span>Tek bağlamada bitebilecek parçanın üç bağlamaya çıkması, gereksiz taşlama veya ısıl işlem.</span></div>
  <div><b>Revizyon yükü</b><span>Teknik resimlerin, BOM'un ve satın alma siparişlerinin yeniden düzenlenmesi.</span></div>
  <div><b>Termin kayması</b><span>Bekleyen montaj ekibi, geciken devreye alma, geciken teslim ve olası gecikme cezaları.</span></div>
  <div><b>Saha arızası</b><span>Servis, garanti, duruş maliyeti ve en pahalısı: müşteri güveni.</span></div>
</div>

<h3>Atölyede sık karşılaşılan örnekler</h3>
<ul class="ornek">
  <li><b>Büküme yakın delik:</b> Delik büküm çizgisine çok yakın çizilir, bükümde ovalleşir. Ya her parçada delik elle büyütülür ya da delik bükümden sonra açılır; ikisi de ek iş demektir.</li>
  <li><b>Keskin iç köşe:</b> CNC'de işlenen cebin köşesi modelde keskin bırakılır, karşı parçanın köşesi de keskindir. Parçalar birbirine oturmaz; sonradan pah kırılır.</li>
  <li><b>Erişilemeyen cıvata:</b> Montaj sırasında bir cıvataya alyan girmediği fark edilir. Ya parça yeniden işlenir ya da makine her bakımda yarısına kadar sökülür.</li>
  <li><b>Özel tasarlanmış standart parça:</b> Katalogda bulunan bir yatak bloğu veya mil desteği özel olarak işletilir. Maliyet katlanır, yedek parça bulunamaz.</li>
  <li><b>Kaynak sonrası işlenmeyen yatak deliği:</b> Rulman yuvası kaynaktan önce işlenir, kaynakla çarpılır. Rulmanlar eksenden kaçar, erken arızalanır.</li>
</ul>

<h2 id="kontrol">7. Teknik resmi yayınlamadan önce kontrol listesi</h2>
<ul class="kontrol">
  <li>Bu parça hangi yöntemle, kaç bağlamada üretilecek? Atölyedeki tezgâhlarla üretilebilir mi?</li>
  <li>İç köşe yarıçapları, minimum flanş, delik–kenar ve delik–büküm mesafeleri uygun mu?</li>
  <li>Toleranslar sadece fonksiyonel yüzeylerde mi? Geri kalanı genel toleransa bırakıldı mı?</li>
  <li>Standart malzeme, sac kalınlığı, profil, matkap ve kılavuz ölçüleri mi kullanıldı?</li>
  <li>Hazır alınabilecek her parça hazır mı alınıyor? Teslim süreleri kontrol edildi mi?</li>
  <li>Her cıvataya erişim var mı? Montaj sırası mümkün mü? Ters takılabilecek parça var mı?</li>
  <li>Aşınan parçalar kolay değiştirilebilir mi? Ayar gereken yerlerde ayar imkânı var mı?</li>
  <li>Kritik parçalar hesapla ve gerekiyorsa FEA ile doğrulandı mı? <a href="hesaplar.html">Mühendislik hesapları →</a></li>
</ul>

<h2 id="sonuc">Sonuç</h2>
<p>Doğru tasarım, tasarımcının masa başında atölyeyi, montajı ve sahayı düşünebilmesidir. Lazerin, abkantın, CNC'nin ve kaynakçının neye ihtiyaç duyduğunu bilen; piyasada hazır olanı yeniden icat etmeyen ve her toleransın bir maliyeti olduğunu unutmayan bir tasarım, hem üretimde hem sahada kendini öder. Modeldeki birkaç dakikalık dikkat, atölyede günler, sahada haftalar kazandırır.</p>
`,
  },
  {
    slug: "toleranslandirma",
    baslik: "Toleranslandırma: Ne Kadar Hassas, O Kadar Pahalı",
    kategori: "Tolerans ve GD&T",
    ozet: "Doğru tolerans, parçanın fonksiyonunu garanti eden en geniş toleranstır. ISO 286 geçmeleri, genel toleranslar, tolerans zinciri ve GD&T'nin temel mantığı; gereğinden dar toleransın maliyeti.",
    tarih: "2026-12-19",
    okuma: 8,
    etiketler: ["ISO 286", "Geçme", "ISO 2768", "GD&T", "Tolerans zinciri"],
    icerik: `
<p class="giris">Hiçbir parça çizildiği ölçüde üretilemez. Tezgâh, takım, sıcaklık ve operatör her ölçüye küçük bir sapma ekler. Toleranslandırma, bu sapmanın ne kadarının kabul edilebilir olduğuna tasarımcının karar vermesidir. Bu kararı vermeyen tasarımcı, kararı atölyeye bırakmış olur.</p>

<p>Temel kural basittir: <strong>tolerans, parçanın fonksiyonunu garanti eden en geniş değer olmalıdır.</strong> Daha dar tolerans parçayı daha iyi yapmaz, sadece daha pahalı yapar.</p>

<h2 id="neden">1. Tolerans neden maliyettir?</h2>
<p>Tolerans daraldıkça parça daha yavaş işlenir, daha hassas tezgâh gerekir, bazen taşlama gibi ek bir operasyon eklenir ve her parçanın ölçülmesi gerekir. Toleransı bir derece daraltmak, maliyeti doğrusal değil, giderek artan şekilde yükseltir.</p>
<figure data-fig="tolerans-maliyet" data-cap="Tolerans daraldıkça maliyet hızla artar. IT7 civarı iyi bir tornalama/frezelemede ulaşılabilir; IT5–IT6 genellikle taşlama ister."></figure>

<h2 id="iso286">2. ISO 286: Delik ve mil toleransları</h2>
<p>Geçmeler ISO 286 sistemine göre bir harf ve bir sayıyla gösterilir. <strong>Harf</strong> tolerans bölgesinin nominal ölçüye göre konumunu (büyük harf delik, küçük harf mil), <strong>sayı</strong> ise tolerans derecesini (IT) yani bölgenin genişliğini gösterir. Örneğin Ø25 H7 deliği 25,000 ile 25,021 mm arasındadır.</p>
<p>Makine imalatında en yaygın yaklaşım <strong>temel delik sistemidir</strong>: delik H (alt sınırı tam nominal ölçü) alınır, geçmenin karakteri milin toleransıyla belirlenir. Çünkü mili hassas işlemek, deliği farklı toleranslarda işlemekten (farklı rayba, farklı takım) genellikle daha kolaydır.</p>
<figure data-fig="gecme-turleri" data-cap="Aynı H7 deliği ile mil toleransını değiştirerek boşluklu, geçişli veya sıkı geçme elde edilir."></figure>
<ul>
  <li><strong>Boşluklu geçme (H7/f7, H7/g6, H7/h6):</strong> parçalar birbirine göre döner veya kayar. f7 dönen yağlı yataklar, g6 hassas kayar parçalar, h6 ise sıfır boşluklu, elle takılan konum geçmesidir.</li>
  <li><strong>Geçişli geçme (H7/k6, H7/m6, H7/n6):</strong> konumlama hassastır, parça elle veya hafif darbeyle takılır. Rulman iç bilezikleri, kaplinler, merkezleme pimleri.</li>
  <li><strong>Sıkı geçme (H7/p6, H7/s6):</strong> parça presle veya ısıtılarak takılır, tork ve kuvveti sürtünmeyle iletir. Burçlar, dişli göbekleri.</li>
</ul>
<p>Herhangi bir çap için gerçek sınır ölçülerini <a href="tablolar.html#tolerans">Tolerans ve geçmeler tablosunda</a> çapı yazarak görebilirsiniz.</p>

<h2 id="genel">3. Genel toleranslar: her ölçüye tolerans yazmayın</h2>
<p>Fonksiyonel olmayan ölçüler için teknik resmin antetine bir genel tolerans sınıfı yazmak yeterlidir. En yaygını ISO 2768'dir: <strong>f</strong> (hassas), <strong>m</strong> (orta), <strong>c</strong> (kaba), <strong>v</strong> (çok kaba). Talaşlı imalat parçalarında çoğunlukla <strong>ISO 2768-m</strong>, kaynaklı konstrüksiyonlarda ise kaynak için ayrı bir genel tolerans standardı (ör. ISO 13920) kullanılır.</p>
<p>Böylece resimde sadece gerçekten önemli ölçüler toleranslı olarak öne çıkar. Bu, atölyeye "dikkat edilmesi gereken yer burası" mesajını da verir.</p>

<h2 id="zincir">4. Tolerans zinciri: hatalar toplanır</h2>
<p>Birbirine eklenen ölçülerde her ölçünün toleransı toplama eklenir. Üç ölçünün her biri ±0,1 mm ise, toplam ölçü en kötü durumda ±0,3 mm sapabilir. Bu yüzden önemli ölçüleri zincir şeklinde değil, <strong>ortak bir referanstan (datum)</strong> vermek gerekir.</p>
<figure data-fig="zincir" data-cap="Zincir ölçülendirmede toleranslar birikir; referanstan ölçülendirmede her ölçü doğrudan referansa bağlıdır."></figure>
<p>Montajda birden fazla parçanın ölçüleri bir boşluğu veya hizayı belirliyorsa tolerans zinciri hesabı yapılmalıdır:</p>
<ul>
  <li><strong>En kötü durum (worst case):</strong> tüm toleranslar toplanır. Kesin güvenlidir ama toleransları gereksiz daraltabilir.</li>
  <li><strong>İstatistiksel (RSS):</strong> toplam tolerans = √(t₁² + t₂² + …). Çok parçalı, seri üretilen montajlarda gerçeğe daha yakındır.</li>
</ul>

<h2 id="gdt">5. GD&amp;T: şekil ve konumu tolere etmek</h2>
<p>Ölçü toleransı bir deliğin çapını kontrol eder ama deliğin <em>nerede</em> olduğunu, yüzeyin ne kadar düz olduğunu veya iki yüzeyin birbirine dik olup olmadığını tek başına garanti etmez. Bunu geometrik toleranslar (GD&amp;T, ISO 1101) sağlar:</p>
<ul>
  <li><strong>Şekil:</strong> düzlemsellik, doğrusallık, dairesellik, silindiriklik.</li>
  <li><strong>Yönelim:</strong> paralellik, diklik, açısallık.</li>
  <li><strong>Konum:</strong> pozisyon, eş merkezlilik, simetri.</li>
  <li><strong>Salgı:</strong> dairesel ve toplam salgı (dönen parçalarda).</li>
</ul>
<p>GD&amp;T'nin gücü, referans yüzeylerini (datum A, B, C) parçanın montajda gerçekten nasıl oturduğuna göre seçmektir. Örneğin bir flanşın delik konumları, flanşın oturduğu yüzeye ve merkezleme çapına göre tanımlanmalıdır; parçanın rastgele bir kenarına göre değil.</p>

<h2 id="rulman">6. Rulman yerlerinde tolerans</h2>
<p>Rulman geçmeleri, hangi bileziğin yüke göre döndüğüne göre seçilir. Yüke göre dönen bilezik sıkı, duran bilezik daha gevşek geçmelidir. Tipik bir elektrik motoru veya redüktör milinde (mil dönüyor, yük yönü sabit):</p>
<ul>
  <li>Mil (iç bilezik): <strong>k6</strong> veya <strong>m6</strong> (orta yüklerde)</li>
  <li>Gövde (dış bilezik): <strong>H7</strong> veya <strong>J7</strong>; serbest yatakta dış bileziğin kayabilmesi için <strong>H7</strong></li>
  <li>Oturma yüzeylerinde yüzey kalitesi genellikle Ra 0,8–1,6 µm, şekil toleransı (silindiriklik) ise ölçü toleransının bir kısmı kadar olmalıdır.</li>
</ul>
<p>Rulman seçimi ve yerleşimiyle ilgili ayrıntılar için <a href="makale.html?m=rulman-secimi">Rulman Seçimi</a> makalesine bakabilirsiniz.</p>

<h2 id="hatalar">7. Sık yapılan hatalar</h2>
<ul class="ornek">
  <li><b>Her ölçüye ±0,01:</b> Fonksiyonu olmayan ölçülere dar tolerans yazmak, parçayı pahalılaştırır ve asıl kritik ölçüleri gizler.</li>
  <li><b>Ölçülemeyen tolerans:</b> Atölyede ölçülemeyecek bir tolerans (ör. ulaşılamayan iç çapta mikron seviyesinde) aslında kontrol edilmeyecek demektir.</li>
  <li><b>Zincir ölçülendirme:</b> Delik konumlarını birbirinden ölçülendirmek, son deliği beklenmedik şekilde kaydırır.</li>
  <li><b>Yanlış referans:</b> Parçanın montajda oturmadığı bir yüzeyi referans almak, ölçüleri doğru ama montajı yanlış parçalar üretir.</li>
  <li><b>Kaynak sonrası tolerans:</b> Kaynaklı bir şasede işlenmemiş yüzeye talaşlı imalat toleransı vermek.</li>
</ul>

<h2 id="sonuc">Sonuç</h2>
<p>İyi toleranslandırılmış bir teknik resim, atölyeye neyin önemli olduğunu anlatan bir resimdir. Fonksiyonel yüzeyleri belirleyin, onlara gereken toleransı verin, geri kalanını genel toleransa bırakın ve ölçüleri parçanın gerçekten oturduğu referanslardan verin. Dar tolerans kalite değil, maliyettir; kaliteyi doğru tolerans getirir.</p>
`,
  },
  {
    slug: "malzeme-secimi",
    baslik: "Malzeme Seçimi: Doğru Malzeme, Doğru Yerde",
    kategori: "Malzeme",
    ozet: "Yapı çeliği mi, ıslah çeliği mi, alüminyum mu, paslanmaz mı, plastik mi? Dayanım ile rijitliği karıştırmadan, ortamı, imalatı ve tedariki düşünerek malzeme seçmenin pratik yolu.",
    tarih: "2026-12-19",
    okuma: 8,
    etiketler: ["Çelik", "Alüminyum", "Paslanmaz", "Plastik", "Rijitlik", "Korozyon"],
    icerik: `
<p class="giris">Malzeme seçimi çoğu zaman alışkanlıkla yapılır: "bu parçayı hep S235'ten yaparız" ya da "hafif olsun diye alüminyum yapalım". Bazen doğru çıkar, bazen parça gereğinden ağır, pahalı veya yetersiz olur. Doğru malzeme, parçanın gerçekten ne istediğine bakılarak seçilir.</p>

<h2 id="adimlar">1. Seçim sırası</h2>
<figure data-fig="malzeme-adim"></figure>
<p>Bu sıra önemlidir. Örneğin bir parçanın gıda ile temas ettiğini bilmek (ortam), dayanım hesabından önce seçeneklerin yarısını eler. İmalat yöntemini bilmek de bir o kadarını: kaynaklanacak bir parça için yüksek karbonlu çelik seçmek, atölyede ön ısıtma ve özel prosedür demektir.</p>

<h2 id="dayanim-rijitlik">2. Dayanım ile rijitliği karıştırmayın</h2>
<p>Malzeme seçimindeki en yaygın hata budur. <strong>Dayanım</strong> (akma, çekme), parçanın kırılmadan veya kalıcı şekil değiştirmeden ne kadar yük taşıyacağını; <strong>rijitlik</strong> (elastisite modülü E) ise yük altında ne kadar esneyeceğini belirler.</p>
<ul>
  <li>Bütün çeliklerin E değeri yaklaşık 210 GPa'dır. S235 ile 42CrMo4 arasında dayanım farkı yaklaşık 4 kat olsa da, aynı geometride <strong>aynı miktarda eğilirler.</strong> Sehimi azaltmak için daha pahalı çelik değil, daha büyük kesit gerekir.</li>
  <li>Alüminyumun E değeri yaklaşık 70 GPa, yani çeliğin üçte biridir. Aynı kesitteki alüminyum profil, çelikten yaklaşık 3 kat fazla eğilir. Hafiflik kazancı, rijitlik için kesiti büyütünce kısmen geri gider.</li>
</ul>
<p>Makine şaselerinde ve hassas konumlama sistemlerinde çoğu zaman belirleyici olan dayanım değil rijitliktir.</p>
<figure data-fig="malzeme-harita" data-cap="Sık kullanılan malzemelerin dayanım ve yoğunluk karşılaştırması. Değerler tipiktir; ayrıntılar malzeme tablosunda."></figure>

<h2 id="aileler">3. Malzeme aileleri ve tipik kullanım</h2>
<h3>Yapı çelikleri (S235, S355)</h3>
<p>Ucuz, kolay bulunur, kolay kaynaklanır, lazerde ve abkantta sorunsuz işlenir. Şaseler, sac muhafazalar ve kaynaklı konstrüksiyonların varsayılan malzemesidir. Korozyona karşı boya veya galvaniz gerekir.</p>
<h3>Islah çelikleri (C45, 42CrMo4)</h3>
<p>Mil, pim, dişli ve yüksek yüklü parçalar için. Isıl işlemle (ıslah, indüksiyonla yüzey sertleştirme) dayanım ve aşınma direnci artırılabilir. Karbon oranı yüksek olduğu için kaynakları zordur; kaynak gerekiyorsa ön ısıtma ve uygun prosedür şarttır.</p>
<h3>Paslanmaz çelikler (1.4301 / 304, 1.4404 / 316L)</h3>
<p>Gıda, ilaç, dış ortam ve korozif ortamlar için. 304'ün dayanımı S235'e yakındır ama fiyatı birkaç katıdır, talaşlı işlemesi daha zordur ve iş sertleşmesi yapar. Klorlu ortamlarda (deniz suyu, bazı temizlik kimyasalları) 316L tercih edilir. Paslanmaz, gereken yerde kullanıldığında doğru seçimdir; her yerde kullanıldığında sadece pahalıdır.</p>
<h3>Alüminyum alaşımları (6061, 6082, 5754, 7075)</h3>
<p>Hafif, iyi işlenir ve doğal olarak korozyona dayanıklıdır. 6082 ve 6061 profil, plaka ve talaşlı imalat parçaları; 5754 bükülen saclar; 7075 ise yüksek dayanım gereken hafif parçalar içindir. 7075 iyi bükülmez ve kaynaklanması uygun değildir. Eloksal ile yüzey sertliği ve görünüm iyileştirilebilir.</p>
<h3>Mühendislik plastikleri (POM, PA6, PE-UHMW)</h3>
<p>Kızaklar, burçlar, dişliler, aşınma şeritleri ve gıda temaslı kılavuzlar için. Hafif, sessiz ve kendinden yağlamalıdır. Ancak sürekli yük altında zamanla şekil değiştirir (sünme), sıcaklıkla genleşir ve PA6 nem çekerek ölçü değiştirir. Hassas geçmelerde bunlar hesaba katılmalıdır.</p>
<p>Tüm malzemelerin tipik değerleri <a href="tablolar.html#malzeme">Malzeme özellikleri tablosunda</a>.</p>

<h2 id="ortam">4. Ortam ve korozyon</h2>
<ul>
  <li><strong>Galvanik korozyon:</strong> Nemli ortamda farklı metaller (ör. alüminyum ile paslanmaz çelik veya karbon çeliği) temas ettiğinde daha "aktif" olan metal (alüminyum) korozyona uğrar. Yalıtım pulları veya uygun kaplama kullanılmalıdır.</li>
  <li><strong>Sıcaklık:</strong> Plastikler 80–100 °C civarında dayanım kaybeder; uzun parçalarda ısıl genleşme farkı (alüminyum çeliğin yaklaşık iki katı genleşir) boşlukları ve geçmeleri değiştirir.</li>
  <li><strong>Gıda teması:</strong> Malzemenin yanında yüzey kalitesi, temizlenebilirlik ve kullanılan yağ ve contaların da uygun olması gerekir.</li>
</ul>

<h2 id="tedarik">5. Tedarik ve standart ebatlar</h2>
<p>Malzeme seçimi, piyasada hangi ebatlarda bulunduğuyla birlikte yapılmalıdır. Standart sac kalınlıkları, çubuk çapları ve profil ölçüleri dışına çıkmak; daha kalından işleme, fazla talaş, uzun teslim süresi ve yüksek fiyat demektir. Örneğin 18 mm yerine 20 mm'lik standart bir plaka kullanmak çoğu zaman hem daha ucuz hem daha hızlıdır.</p>

<h2 id="hatalar">6. Sık yapılan hatalar</h2>
<ul class="ornek">
  <li><b>Rijitlik için daha pahalı çelik:</b> Sehim problemi olan bir parçada S235 yerine 42CrMo4 seçmek sehimi değiştirmez; kesit büyütülmelidir.</li>
  <li><b>Hafiflik için alüminyum, ama aynı kesitte:</b> Çelik parçayı aynı kesitle alüminyuma çevirmek, parçayı üç kat daha esnek yapar.</li>
  <li><b>Her yerde paslanmaz:</b> Korozyon riski olmayan iç parçalarda paslanmaz kullanmak maliyeti ve işleme süresini gereksiz artırır.</li>
  <li><b>Kaynaklı parçada ıslah çeliği:</b> Prosedürsüz kaynaklanan C45 parçalarda kaynak bölgesinde çatlak riski oluşur.</li>
  <li><b>Plastik burçta sıkı geçme:</b> Nemle ve ısıyla genleşen plastik burç, mili zamanla sıkıştırır.</li>
</ul>

<h2 id="sonuc">Sonuç</h2>
<p>Malzeme seçimi bir katalogdan en güçlü malzemeyi seçmek değil, parçanın fonksiyonu, yükü, ortamı, imalat yöntemi ve maliyeti arasında en iyi dengeyi kurmaktır. Önce parçanın neye ihtiyacı olduğunu sorun; çoğu zaman cevap en ucuz ve en kolay bulunan malzemedir.</p>
`,
  },
  {
    slug: "rulman-secimi",
    baslik: "Rulman Seçimi: Tipten Ömre, Yerleşimden Geçmeye",
    kategori: "Makine Elemanları",
    ozet: "Doğru rulman sadece mil çapına uyan rulman değildir. Yük yönü ve büyüklüğü, hız, beklenen ömür, sabit-serbest yerleşim, geçmeler, yağlama ve sızdırmazlık ile adım adım rulman seçimi.",
    tarih: "2026-12-19",
    okuma: 10,
    etiketler: ["Rulman", "ISO 281", "L10 ömrü", "Geçme", "Yağlama", "Makine elemanları"],
    icerik: `
<p class="giris">Rulman seçimi çoğu zaman "mil çapı 25 ise 6205 koyalım" diye yapılır. Çoğu zaman çalışır da. Ama yük eksenel ise, devir yüksekse, mil ısınıp uzuyorsa ya da makine 7/24 çalışıyorsa, bu kestirme yol erken arıza, gürültü ve sahada duruş olarak geri döner.</p>

<h2 id="adimlar">1. Seçim adımları</h2>
<ol class="mk-liste-n">
  <li><strong>Yükleri belirle:</strong> radyal ve eksenel yükün büyüklüğü, yönü, darbeli olup olmadığı.</li>
  <li><strong>Hızı belirle:</strong> devir sayısı ve çalışma süresi (günde kaç saat).</li>
  <li><strong>Rulman tipini seç:</strong> yük yönüne, hıza ve hizalama hatasına göre.</li>
  <li><strong>Boyutu seç ve ömrü kontrol et:</strong> ISO 281'e göre L<sub>10h</sub> ömrü hedefin üstünde mi?</li>
  <li><strong>Yerleşimi tasarla:</strong> sabit ve serbest yatak, eksenel tespit.</li>
  <li><strong>Geçmeleri ve iç boşluğu seç.</strong></li>
  <li><strong>Yağlama ve sızdırmazlığı seç.</strong></li>
</ol>

<h2 id="tip">2. Rulman tipi: yükün yönü belirler</h2>
<figure data-fig="rulman-tipleri" data-cap="Yaygın rulman tiplerinin görece yük, hız ve hizalama kabiliyeti."></figure>
<ul>
  <li><strong>Sabit bilyalı rulman:</strong> En yaygın tip. Radyal yük ve her iki yönde orta düzey eksenel yük taşır, yüksek devre uygundur, ucuz ve her yerde bulunur. Elektrik motorları, konveyör makaraları, genel makine milleri.</li>
  <li><strong>Eğik bilyalı rulman:</strong> Radyal yükle birlikte yüksek eksenel yük taşır ama tek yönde. Bu yüzden çift olarak (X veya O düzeninde) kullanılır. Vidalı mil uçları, takım tezgâhı iş milleri, pompalar.</li>
  <li><strong>Silindirik makaralı rulman:</strong> Çok yüksek radyal yük taşır, eksenel yükü çok az veya hiç taşımaz. Bilezikler birbirine göre eksenel kayabildiği için ideal serbest yatak rulmanıdır.</li>
  <li><strong>Konik makaralı rulman:</strong> Yüksek radyal ve tek yönde yüksek eksenel yük. Çift kullanılır, ön yüklenebilir. Tekerlek göbekleri, redüktörler.</li>
  <li><strong>Oynak makaralı rulman:</strong> Çok yüksek yük ve mil eğilmesi veya montaj hizasızlığını tolere eder. Ağır sanayi, kırıcılar, büyük fanlar.</li>
  <li><strong>Eksenel (axial) bilyalı rulman:</strong> Sadece eksenel yük. Döner tablalar, düşey miller, kaldırma vidaları.</li>
</ul>

<h2 id="omur">3. Ömür hesabı (ISO 281)</h2>
<p>Rulman ömrü, yorulma ömrü olarak hesaplanır. Temel nominal ömür L<sub>10</sub>, aynı rulmanlardan oluşan bir grubun %90'ının ulaşacağı veya aşacağı ömürdür:</p>
<ul>
  <li>Eşdeğer dinamik yük: <strong>P = X · F<sub>r</sub> + Y · F<sub>a</sub></strong> (X ve Y katalogdan, F<sub>a</sub>/F<sub>r</sub> oranına göre)</li>
  <li>Ömür (milyon devir): <strong>L<sub>10</sub> = (C / P)<sup>p</sup></strong>, bilyalıda p = 3, makaralıda p = 10/3</li>
  <li>Saat cinsinden: <strong>L<sub>10h</sub> = L<sub>10</sub> · 10⁶ / (60 · n)</strong></li>
</ul>
<p>Bu formülden önemli bir sonuç çıkar: bilyalı rulmanda yükü yarıya indirmek ömrü <strong>8 kat</strong> artırır. Bu yüzden biraz büyük rulman seçmek ömrü çok artırırken, biraz yetersiz rulman ömrü çok kısaltır. Hesabı <a href="hesaplar.html#rulman">Rulman ömrü hesaplayıcısıyla</a> yapabilirsiniz.</p>
<figure data-fig="omur-hedef" data-cap="Makine tipine göre hedeflenen yaklaşık rulman ömürleri."></figure>
<p>Statik yük de kontrol edilmelidir: çok yavaş dönen veya duran ama darbe alan rulmanlarda belirleyici olan dinamik ömür değil, statik güvenlik katsayısı s₀ = C₀ / P₀'dır. Sessiz çalışmada s₀ ≥ 1, darbeli yüklerde s₀ ≥ 1,5–2 hedeflenir.</p>

<h2 id="yerlesim">4. Yerleşim: sabit ve serbest yatak</h2>
<p>İki rulmanla yataklanan bir milde rulmanların ikisi de eksenel olarak sıkıca tespit edilirse, mil ısınıp uzadığında rulmanlar birbirine doğru zorlanır. Ortaya çıkan eksenel yük rulmanı kısa sürede bozar. Bunu önlemek için klasik çözüm <strong>sabit-serbest yerleşimdir:</strong></p>
<figure data-fig="sabit-serbest" data-cap="Sabit yatak eksenel yükü taşır ve mili konumlar; serbest yatak ısıl uzamaya izin verir."></figure>
<ul>
  <li><strong>Sabit yatak:</strong> iç ve dış bilezik eksenel olarak her iki yönde tespit edilir (segman, mil somunu, kapak). Eksenel yükü bu rulman taşır.</li>
  <li><strong>Serbest yatak:</strong> dış bilezik yuvada eksenel olarak kayabilir (veya silindirik makaralı rulman kullanılır).</li>
  <li>Kısa millerde ve eğik bilyalı / konik makaralı çiftlerde, karşılıklı (X veya O) yerleşim de kullanılır; burada ön yük ve ısıl uzama birlikte düşünülmelidir.</li>
</ul>
<p>Rulmanları eksenel tespit etmek için <a href="tablolar.html#segman-dis">dış</a> ve <a href="tablolar.html#segman-ic">iç segman tablolarını</a> kullanabilirsiniz.</p>

<h2 id="gecme">5. Geçmeler ve iç boşluk</h2>
<p>Kural: <strong>yüke göre dönen bilezik sıkı geçmelidir.</strong> Aksi halde bilezik yuvasında veya mil üzerinde yavaşça döner (sürünme), yüzeyi aşındırır ve ısınır.</p>
<ul>
  <li>Mil dönüyor, yük yönü sabit (en yaygın durum): mil <strong>k6 / m6</strong>, gövde <strong>H7 / J7</strong>.</li>
  <li>Gövde dönüyor, mil sabit (ör. makara, tekerlek): mil <strong>g6 / h6</strong>, gövde <strong>N7 / P7</strong>.</li>
</ul>
<p>Sıkı geçme, iç bileziği genişletip rulmanın iç boşluğunu azaltır. Sıkı geçme ile birlikte yüksek sıcaklık veya iç ve dış bilezik arasında sıcaklık farkı varsa, normal yerine <strong>C3</strong> (artırılmış iç boşluk) rulman seçilir. Gerçek sınır ölçüleri için <a href="tablolar.html#tolerans">tolerans tablosuna</a>, toleranslandırma için <a href="makale.html?m=toleranslandirma">Toleranslandırma</a> makalesine bakabilirsiniz.</p>

<h2 id="yaglama">6. Yağlama ve sızdırmazlık</h2>
<ul>
  <li><strong>Ömür boyu gresli kapalı rulmanlar (2Z/ZZ, 2RS):</strong> bakım gerektirmez, çoğu genel makine için yeterlidir. 2Z metal kapak sürtünmesizdir ama toza karşı sınırlı korur; 2RS lastik keçe daha iyi sızdırmazlık sağlar ama sürtünmesi ve ısınması biraz daha fazladır, devir sınırı düşer.</li>
  <li><strong>Açık rulman + gres:</strong> yüksek yük veya sıcaklıkta yeniden yağlanabilir yataklarda.</li>
  <li><strong>Yağ banyosu / sirkülasyon:</strong> redüktörler ve yüksek devirli iş milleri.</li>
  <li>Tozlu, sulu veya yıkanan ortamlarda rulmanın kendi keçesi yetmez; yatağa ek keçe veya labirent sızdırmazlık eklenmelidir.</li>
</ul>
<p>Rulman arızalarının önemli bir kısmı rulmanın kendisinden değil, yetersiz yağlama ve kirlenmeden kaynaklanır.</p>

<h2 id="hatalar">7. Sık yapılan hatalar</h2>
<ul class="ornek">
  <li><b>Sadece mil çapına göre seçim:</b> Yük ve ömür kontrol edilmeden seçilen rulman ya erken bozulur ya da gereksiz büyük olur.</li>
  <li><b>İki sabit yatak:</b> Isıl uzamaya izin verilmeyen millerde rulmanlar eksenel zorlanıp ısınır ve erken arızalanır.</li>
  <li><b>Eksenel yükte tek eğik bilyalı rulman:</b> Ters yönde gelen eksenel yükü taşıyamaz, rulman ayrılır.</li>
  <li><b>Dönen bilezikte gevşek geçme:</b> Bilezik yuvada döner, yatak aşınır, rulman ısınır.</li>
  <li><b>Montajda yanlış bileziğe darbe:</b> İç bileziği mile takarken dış bileziğe vurmak, kuvveti bilyelerden geçirir ve yuvarlanma yollarında iz bırakır.</li>
  <li><b>Kademe yüksekliği ve radyus:</b> Mil kademesindeki radyus rulmanın pah ölçüsünden büyükse rulman kademeye tam oturmaz.</li>
</ul>

<h2 id="sonuc">Sonuç</h2>
<p>Doğru rulman seçimi; yükü, hızı ve beklenen ömrü bilen, rulman tipini yüke göre seçen, mili ısıl uzamaya göre yerleştiren ve geçmeleri dönen bileziğe göre belirleyen bir süreçtir. Katalogdaki doğru satırı bulmak işin sadece bir parçasıdır; asıl iş, o rulmanın makinenin içinde nasıl çalışacağını tasarlamaktır.</p>
`,
  },
  {
    slug: "dogru-montaj",
    baslik: "Doğru Montaj Yapımı: Aynalama, Çoğaltma ve Temiz Montaj Ağacı",
    kategori: "CAD ve Tasarım Otomasyonu",
    ozet: "SolidWorks gibi CAD programlarında montajı hızlandıran aynalama ve çoğaltma komutları yanlış kullanıldığında yanlış parça, yanlış konum ve yanlış BOM üretir. Karşı el parçalar, orta düzlem hataları, çoğaltma hataları, hareketli parçalar ve esnek alt montajlar, girişim algılama ve delik hizalama alışkanlığı, konfigürasyonlar, performans ve sağlam bir montaj kurgusunun kuralları.",
    tarih: "2026-12-19",
    okuma: 14,
    etiketler: ["SolidWorks", "Montaj", "Aynalama", "Çoğaltma", "Esnek alt montaj", "Girişim algılama", "Delik hizalama", "BOM", "Montaj ağacı"],
    icerik: `
<p class="giris">Bir montajın ekranda doğru görünmesi, doğru olduğu anlamına gelmez. Aynalanmış ama aslında karşı eli olmayan bir parça, yanlış düzleme göre aynalanmış bir grup ya da deliklerle hizalanmamış bir çoğaltma; ekranda fark edilmez, BOM'da ve atölyede ortaya çıkar. Bu yazıda montaj yaparken en sık gördüğüm hataları ve bunları önlemek için kullandığım kuralları topladım.</p>

<h2 id="aynalama">1. Aynalama: kopya mı, karşı el mi?</h2>
<p>Bileşenleri aynalama komutu (SolidWorks'te <em>Bileşenleri Aynala / Mirror Components</em>) her bileşen için iki farklı şey yapabilir:</p>
<ul>
  <li><strong>Kopya (döndürülmüş örnek):</strong> Aynı parça dosyası, ayna konumuna döndürülerek yeniden yerleştirilir. Simetrik parçalar için doğrudur: cıvata, rulman, simetrik bir lama.</li>
  <li><strong>Karşı el versiyonu (aynalanmış parça):</strong> Parçanın geometrisi aynalanarak yeni bir parça oluşturulur. Sağ ve sol versiyonu farklı olan parçalar için doğrudur: delikleri bir tarafa kaçık bir braket, sağ ve sol yan sac.</li>
</ul>
<figure data-fig="ayna-el" data-cap="Simetrik olmayan bir parçayı kopyalamak deliklerin yanlış tarafta kalmasına neden olur; karşı el versiyonu gerekir."></figure>
<p>Burada iki tür hata çıkar:</p>
<ul class="ornek">
  <li><b>Asimetrik parçayı kopyalamak:</b> Ekranda parça aynalanmış gibi görünür ama aslında aynı parçanın döndürülmüş halidir. Delikler, kanallar veya büküm yönü karşı tarafta yanlış kalır. Atölye resimdeki tek parçadan iki tane üretir ve biri montaja girmez.</li>
  <li><b>Standart parçaları aynalamak:</b> Cıvata, somun, rulman veya Toolbox parçaları "karşı el" olarak aynalanırsa ters dişli cıvatalar ve "Cıvata M8 (ayna)" gibi yeni dosyalar oluşur. BOM'da aynı cıvata iki farklı kalem olarak görünür. Standart parçalar her zaman <strong>kopyalanmalı</strong>, asla aynalanmamalıdır.</li>
</ul>

<h2 id="kaydet">2. Aynalanan parçayı ayrı kaydedip yeniden montaja eklemek</h2>
<p>Karşı el versiyonu oluşturulduğunda program genellikle orijinal parçaya <strong>dış referansla bağlı türetilmiş bir parça</strong> oluşturur ve adını kendisi verir (ör. "Braket-ayna"). Bu pratik görünür ama zamanla sorun çıkarır:</p>
<ul>
  <li>Parçanın kendi özellik ağacı yoktur; sadece "aynalanmış gövde" vardır. Karşı el parçada bağımsız bir değişiklik yapmak zordur.</li>
  <li>Orijinal parça taşınır, yeniden adlandırılır veya Pack and Go ile kopyalanırsa referans kopar.</li>
  <li>Dosya adı, parça numarası ve özel özellikler (malzeme, stok kodu, açıklama) çoğu zaman doğru aktarılmaz. BOM ve teknik resim anteti eksik veya yanlış gelir.</li>
  <li>Aynalanan bileşenler montajda ilişkilerle (mate) değil, aynalama özelliğiyle konumlanır. Aynalama özelliği hata verirse veya silinirse parçalar boşta kalır.</li>
</ul>
<p>Benim kullandığım yöntem:</p>
<ol class="mk-liste-n">
  <li>Karşı el parçayı oluştur (aynalama komutuyla ya da parça içinde gövde aynalayarak).</li>
  <li>Parçayı <strong>kendi adı ve parça numarasıyla ayrı bir dosya olarak kaydet</strong> (Farklı Kaydet), gerekiyorsa dış referansı kır.</li>
  <li>Malzeme, açıklama ve stok kodu gibi özel özellikleri kontrol et ve düzelt.</li>
  <li>Parçayı montaja <strong>yeniden ekle</strong> ve diğer parçalar gibi gerçek ilişkilerle (mate) konumlandır.</li>
  <li>Aynalama özelliğiyle oluşmuş geçici bileşenleri montajdan sil.</li>
</ol>
<p>Böylece her parçanın kendi dosyası, kendi resmi ve doğru bir BOM kalemi olur; montaj da bir özelliğe değil ilişkilere dayanır.</p>

<h2 id="duzlem">3. Orta düzlemle aynalama hataları</h2>
<p>Aynalama, seçilen düzleme göre yapılır. Çoğu zaman pratik olsun diye montajın sağ düzlemi veya ön düzlemi seçilir. Ama montaj bu düzleme göre simetrik kurulmamışsa, aynalanan parçalar yanlış yere gider.</p>
<figure data-fig="ayna-duzlem" data-cap="Montaj orijine göre simetrik değilse, orijin düzlemine göre aynalanan parça gerçek simetri ekseninin dışında kalır."></figure>
<ul class="ornek">
  <li><b>Orijine göre kurulmamış montaj:</b> İlk parça orijine değil rastgele bir noktaya yerleştirilmişse, montajın sağ düzlemi makinenin ortası değildir. Bu düzleme göre aynalanan sağ taraf, sol taraftan birkaç milimetre kayık çıkar.</li>
  <li><b>Yanlış parçanın orta düzlemi:</b> Bir parçanın orta düzlemi seçilir ama o parça montajın simetri ekseninde değildir. Aynalanan grup ekranda düzgün görünür ama ölçüldüğünde kaçıktır.</li>
  <li><b>Sonradan değişen simetri:</b> Makine genişliği değiştiğinde aynalama düzlemi bir yüzeye bağlıysa simetri bozulur, aynalanan taraf yerinde kalır.</li>
</ul>
<p>Çözüm basittir: <strong>montajı baştan orijine ve ana düzlemlere göre simetrik kur.</strong> Simetri düzlemi, makinenin gerçek orta düzlemi olmalı; gerekiyorsa iki karşı yüzeyin ortasından geçen bir referans düzlemi oluşturup aynalamayı ona göre yapın. Aynaladıktan sonra iki taraf arasında kontrol ölçüsü almak birkaç saniye sürer ve bu hatayı hemen yakalar.</p>

<h2 id="cogaltma">4. Doğrusal çoğaltma hataları</h2>
<p>Doğrusal bileşen çoğaltma (Linear Component Pattern), aynı parçayı belirli aralıkla tekrar etmek için hızlıdır. Ama çoğaltma aralığı elle yazılan bir sayıdır; montajdaki deliklerle, profillerle veya parçaların gerçek konumlarıyla bir bağı yoktur.</p>
<figure data-fig="cogaltma" data-cap="Elle girilen çoğaltma aralığı delik aralığıyla uyuşmazsa cıvatalar deliklerden kaçar. Desen yönlendirmeli çoğaltma deliklere bağlı kalır."></figure>
<ul class="ornek">
  <li><b>Aralık uyuşmazlığı:</b> Sacda 5 delik 95 mm aralıkla açılmış, çoğaltma 100 mm ile yapılmış. İlk cıvata doğru, sonuncusu 20 mm kaçık. Girişim algılama çalıştırılmazsa fark edilmez.</li>
  <li><b>Sabit adet:</b> Parçanın boyu uzadığında delik sayısı artar ama çoğaltma adedi aynı kalır. Eksik cıvata BOM'a eksik yansır.</li>
  <li><b>Yön referansı:</b> Çoğaltma yönü sonradan değişen bir kenara bağlıysa, parça değişince çoğaltma ters yöne veya yanlış eksene döner.</li>
  <li><b>İlişkisiz örnekler:</b> Çoğaltılan örnekler kaynak (seed) parçaya bağlıdır; kaynak parçanın ilişkisi bozulursa hepsi birden kayar.</li>
</ul>
<p>Doğrusu, bileşenleri mümkün olduğunca <strong>parçadaki özelliğe bağlı</strong> çoğaltmaktır: SolidWorks'te <em>Desen Yönlendirmeli Bileşen Çoğaltma (Pattern Driven Component Pattern)</em>, parçadaki delik çoğaltmasını kaynak alır. Delik sayısı ve aralığı değiştiğinde cıvatalar da otomatik güncellenir. Delikler için baştan Delik Sihirbazı (Hole Wizard) kullanmak, Akıllı Bağlantı Elemanları (Smart Fasteners) ile doğru boyda cıvatanın otomatik eklenmesini de sağlar.</p>

<h2 id="hareket">5. Hareketli parçalar ve esneklik</h2>
<p>Gerçek makineler hareket eder; montaj da bunu göstermelidir. Hareketli parçalarda en sık gördüğüm hata, mekanizmanın tek bir konuma "çivilenmesi" ya da tam tersine hiç sınırlandırılmadan boşta bırakılmasıdır.</p>
<figure data-fig="esnek-montaj" data-cap="Hareketli parçaya sabit mesafe yerine sınır ilişkisi verilirse strok boyunca hareket ettirilip çakışma kontrolü yapılabilir."></figure>
<ul>
  <li><strong>Sabit mesafe yerine sınır ilişkisi:</strong> Bir pnömatik silindirin piston kolu, lineer araba veya kapak menteşesi sabit bir mesafe ilişkisiyle kilitlenirse mekanizma tek konumda donar. Bunun yerine <em>sınır mesafe / sınır açı (Limit Mate)</em> ilişkisiyle strok veya açı aralığı tanımlanır. Böylece parça gerçek hareket aralığında sürüklenebilir.</li>
  <li><strong>Hareketli parça sabitlenmez:</strong> Hareket eden bir parçaya "sabit" demek ya da tüm serbestliklerini kapatmak, montajı doğru gösterir ama mekanizmanın çalışıp çalışmadığını gizler. Hareketli parçalar, sadece gerçekte kısıtlı oldukları yönlerde kısıtlanmalıdır.</li>
  <li><strong>Rijit ve esnek alt montaj:</strong> Alt montajlar ana montaja varsayılan olarak <strong>rijit</strong> girer; içlerindeki hareketli parçalar ana montajda hareket etmez. Mekanizma içeren alt montajları (silindirli itici, menteşeli kapak, lineer modül) ana montajda <strong>esnek</strong> yapın. Hareket gerektirmeyen alt montajları ise performans için rijit bırakın.</li>
  <li><strong>Hareket içinde çakışma kontrolü:</strong> Parçayı sürüklerken çakışma algılama (Collision Detection) açılarak, strok boyunca başka parçalara çarpıp çarpmadığı görülür. Statik girişim kontrolü bunu tek konumda yapar; hareket aralığının tamamını görmez.</li>
  <li><strong>Uç konumlar:</strong> Silindirin açık ve kapalı, kapağın açık ve kapalı konumları konfigürasyon veya kayıtlı konumlar olarak saklanır. Teknik resimde alternatif konum görünümü ile hareket alanı gösterilir; böylece montajcı ve müşteri hareket için gereken boşluğu görür.</li>
  <li><strong>Hortum ve kablo payı:</strong> Hareketli parçalara giden hortum ve kablolar için uç konumlarda yer olup olmadığı kontrol edilir. Kablo kanalı veya enerji zinciri sonradan sığdırılmaya çalışılan bir eleman olmamalıdır.</li>
</ul>

<h2 id="konfig">6. Konfigürasyonlar ve varyantlar</h2>
<ul>
  <li>Aynı parçanın farklı boylarını (ör. 500, 750, 1000 mm profil) ayrı ayrı dosya yerine <strong>tek parçanın konfigürasyonları</strong> olarak tutmak, değişikliği tek yerden yapmayı sağlar. Ama her konfigürasyonun parça numarası ve açıklaması ayrı tanımlanmalıdır; aksi halde BOM'da hepsi aynı kalem gibi görünür.</li>
  <li>Konfigürasyon sayısı çok artıyorsa tasarım tablosu (Excel) kullanılır. Kural tabanlı ve çok varyantlı ürünlerde ise DriveWorks gibi tasarım otomasyonu araçları; montajı, parçaları ve teknik resimleri girilen ölçülere göre otomatik üretir.</li>
  <li>Montaj konfigürasyonları; farklı makine seçeneklerini (opsiyonel modül, farklı motor) aynı montajda tutmak için kullanılabilir. Ancak her konfigürasyonda bastırılan (suppress) parçaların ilişkileri kontrol edilmelidir.</li>
</ul>

<h2 id="performans">7. Büyük montajlarda performans</h2>
<ul>
  <li>Satın alınan parçaların üretici modelleri çoğu zaman gereğinden detaylıdır. Bu modeller için basitleştirilmiş bir konfigürasyon veya tek gövdeli bir parça kullanın; iç detaylar ana montajı yavaşlatmasın.</li>
  <li>Cıvatalarda gerçek diş modeli yerine kozmetik diş kullanın. Yüzlerce gerçek dişli cıvata, montajı ciddi şekilde ağırlaştırır.</li>
  <li>Büyük montajlarda hafif (lightweight) açma ve büyük montaj modu kullanılabilir; çizim aşamasında SpeedPak gibi basitleştirilmiş alt montajlar işe yarar.</li>
  <li>İlişkileri mümkün olduğunca alt montajlar içinde çözün. Ana montajda binlerce ilişki, her değişiklikte yeniden hesaplanır.</li>
</ul>

<h2 id="girisim">8. Girişim algılama ve delik hizalama bir alışkanlık olmalı</h2>
<p class="vurgu">Montajda parçaların birbirine girip girmediğini gözle kontrol etmek mümkün değildir. Ekranda temiz görünen bir montajda bile birkaç milimetrelik çakışmalar olabilir. Aynı şekilde, birbirine cıvatalanacak parçalardaki delikler ekranda üst üste görünse de kaçık olabilir. Bu yüzden girişim algılama (SolidWorks'te <em>Girişim Algılama / Interference Detection</em>) ve delik hizalama (<em>Hole Alignment</em>) ara sıra yapılan kontroller değil, <strong>her önemli değişiklikten sonra ve her teknik resim yayınlanmadan önce</strong> çalıştırılan bir alışkanlık olmalıdır.</p>
<figure data-fig="girisim" data-cap="Girişim sonuçları tek tek yorumlanır: gerçek çakışmalar düzeltilir, bilinçli olanlar (diş, sıkı geçme) gerekçesiyle kabul edilir."></figure>
<h3>Ne zaman çalıştırılır?</h3>
<ul>
  <li>Bir alt montaj veya parça ölçüsü değiştiğinde (profil boyu, sac kalınlığı, motor modeli).</li>
  <li>Satın alınan bir parçanın modeli üreticiden gelen gerçek modelle değiştirildiğinde.</li>
  <li>Aynalama, çoğaltma veya konfigürasyon değişikliğinden sonra.</li>
  <li>Teknik resimler ve BOM yayınlanmadan, sipariş ve imalat başlamadan önce mutlaka.</li>
</ul>
<h3>Sonuçlar nasıl yorumlanır?</h3>
<p>Her girişim hata değildir; ama her girişim tek tek incelenmelidir:</p>
<ul>
  <li><strong>Gerçek çakışma:</strong> İki parça aynı hacmi kaplıyor. Düzeltilmeden montaj bitmiş sayılmaz.</li>
  <li><strong>Diş girişimleri:</strong> Kılavuz deliği matkap çapında, cıvata nominal çapta modellendiyse her cıvata girişim olarak görünür. Bu beklenen bir durumdur; bağlantı elemanlarını ayrı bir klasörde göstermek veya yok saymak sonuç listesini okunur hale getirir.</li>
  <li><strong>Sıkı geçmeler:</strong> Pres geçme burç, pim veya rulman bilezikleri bilinçli olarak küçük bir girişim verir. Girişim hacmi beklenen geçme değeriyle uyumlu olmalıdır.</li>
  <li><strong>Çakışan (temas eden) yüzeyler:</strong> Birbirine oturan yüzeyler girişim değildir; çakışmayı girişim olarak say seçeneği kapalı tutulur.</li>
</ul>
<p>Bilinçli girişimler <em>yok sayılanlar</em> listesine alınır, böylece bir sonraki kontrolde sadece yeni ve gerçek girişimler görünür. Listede onlarca "beklenen" girişim varken gerçek bir çakışmayı gözden kaçırmak çok kolaydır.</p>
<h3>Girişimin ötesinde: boşluk ve hareket</h3>
<ul>
  <li><strong>Boşluk doğrulama (Clearance Verification):</strong> İki parça birbirine girmese de aralarındaki mesafe yeterli olmayabilir. Hareketli parçalar, kablo ve hortum geçişleri veya montaj sırasında anahtar girecek yerler için minimum boşluk (ör. 2–5 mm) tanımlanıp kontrol edilir.</li>
  <li><strong>Hareket sırasında çakışma:</strong> Statik girişim kontrolü montajı tek bir konumda kontrol eder. Hareketli parçalar sürüklenirken çakışma algılama ve dinamik boşluk açılarak strokun tamamı kontrol edilir.</li>
</ul>
<h3>Delik hizalama kontrolü</h3>
<p>Girişim algılama, cıvatanın deliğe girip girmediğini her zaman yakalamaz: cıvata modellenmemişse veya delikler küçük bir miktar kaçıksa montaj temiz görünür. Atölyede ise cıvata girmez, delik matkapla büyütülür ya da parça yeniden işlenir. Delik hizalama kontrolü, birbirine bağlanacak parçalardaki karşılıklı deliklerin eksenleri arasındaki kaçıklığı tek tek listeler.</p>
<figure data-fig="delik-hizalama" data-cap="Karşılıklı deliklerin eksenleri arasındaki kaçıklık, girişim algılamada görünmeyebilir; delik hizalama kontrolü bunu doğrudan gösterir."></figure>
<ul>
  <li>Kontrol için bir hizalama sapma sınırı girilir (ör. 0,1 mm); bu değerin üzerinde kaçık olan delik çiftleri listelenir.</li>
  <li>Özellikle iki ayrı kişinin veya iki ayrı firmanın tasarladığı parçaların birleştiği yerlerde (satın alınan modül ile şase, sac muhafaza ile profil) mutlaka çalıştırılmalıdır.</li>
  <li>Çoğaltma, aynalama ve ölçü değişikliklerinden sonra kaçan deliklerin büyük kısmı bu kontrolle hemen yakalanır.</li>
  <li>Kaçıklık bilinçli ise (ör. boydan delik, ayar payı) bu durum resimde açıkça gösterilmelidir; değilse düzeltilmeden resim yayınlanmaz.</li>
</ul>

<h2 id="kurgu">9. Doğru montaj kurgusu nasıl olmalı?</h2>
<figure data-fig="montaj-agaci" data-cap="İmalat ve montaj sırasını yansıtan, alt montajlara ayrılmış örnek bir montaj ağacı."></figure>
<h3>İlk parça ve orijin</h3>
<ul>
  <li>Montaja ilk eklenen ana parça (genellikle şase) <strong>montajın orijinine ve ana düzlemlerine</strong> göre yerleştirilir ve sabitlenir. Makine simetrikse simetri düzlemi montajın ana düzlemiyle çakışmalıdır.</li>
  <li>Montajda birden fazla sabit (fixed) parça olmamalı. Diğer her şey ilişkilerle konumlanmalı.</li>
</ul>
<h3>Alt montajlar</h3>
<ul>
  <li>Montaj ağacı, <strong>atölyedeki montaj sırasını ve imalat gruplarını</strong> yansıtmalıdır: kaynaklı şase, tahrik modülü, konveyör grubu, pnömatik grup gibi. Kaynaklı bir grup tek bir alt montaj olarak resimlenir ve üretilir.</li>
  <li>Satın alınan hazır modüller (redüktörlü motor, lineer modül) tek bir parça veya alt montaj olarak eklenir; iç detayları ana montajı yavaşlatmamalıdır.</li>
  <li>Hareket eden alt montajlar (mekanizmalar) <strong>esnek</strong> yapılır ki ana montajda hareketi görülebilsin.</li>
</ul>
<h3>İlişkiler (mate)</h3>
<ul>
  <li>Mümkünse parçaların <strong>düzlemlerine, eksenlerine ve orijinlerine</strong> ilişki verilir. Yüzeylere ve kenarlara verilen ilişkiler, parça değiştiğinde (pah, radyus eklenince) kolayca kopar.</li>
  <li>Her parça tam tanımlı olmalı; ağaçta "(-)" ile görünen eksik tanımlı parçalar sadece gerçekten hareket edenler olmalıdır.</li>
  <li>Aşırı tanımlama ve çelişen ilişkiler bırakılmamalı. Ağaçta hata veya uyarı veren ilişki varken montaj "bitti" sayılmaz.</li>
  <li>Montaj içinde başka parçaya referansla çizilen (in-context) parçalar dikkatli kullanılmalı; döngüsel referanslar montajı yavaşlatır ve beklenmedik değişikliklere neden olur. Tasarım oturduğunda dış referanslar kilitlenmeli veya kırılmalıdır.</li>
</ul>
<h3>Dosya, isim ve BOM disiplini</h3>
<ul>
  <li>Her parça anlamlı bir isim ve parça numarasıyla kaydedilir; "Parça1", "Kopya - Braket" gibi isimler montajda bırakılmaz.</li>
  <li>Malzeme, açıklama, stok kodu ve imalat yöntemi gibi bilgiler parçanın özel özelliklerine yazılır. BOM ve teknik resim antetleri bu bilgilerden otomatik dolar.</li>
  <li>Standart parçalar (cıvata, somun, pul, rulman, segman) kütüphaneden eklenir; elle çizilen "benzer" cıvatalar BOM'u bozar.</li>
  <li>Dosyalar taşınırken veya kopyalanırken Windows Gezgini değil <strong>Pack and Go</strong> kullanılır; aksi halde montaj eski dosyalara bağlı kalır.</li>
</ul>

<h2 id="kontrol">10. Montajı teslim etmeden önce kontrol listesi</h2>
<ul class="kontrol">
  <li>Ana parça orijine ve ana düzlemlere göre yerleştirildi ve tek sabit parça o mu?</li>
  <li>Aynalanan her parça için doğru seçim yapıldı mı: simetrikse kopya, asimetrikse karşı el?</li>
  <li>Karşı el parçalar ayrı dosya, ayrı parça numarası ve doğru özelliklerle kaydedildi mi; montaja ilişkilerle yeniden eklendi mi?</li>
  <li>Standart parçalar arasında aynalanmış (ters dişli, "ayna" adlı) kopya var mı?</li>
  <li>Aynalama gerçek simetri düzlemine göre mi yapıldı? İki taraf arasında kontrol ölçüsü alındı mı?</li>
  <li>Çoğaltmalar parçadaki deliklere mi bağlı? Adet ve aralık güncel mi?</li>
  <li>Hareketli parçalar sınır ilişkileriyle tanımlı mı? Mekanizma alt montajları esnek mi? Strok boyunca çakışma kontrolü yapıldı mı?</li>
  <li>Ağaçta hata veren veya çelişen ilişki var mı? Montaj yeniden oluşturulduğunda (rebuild) uyarı veriyor mu?</li>
  <li>Girişim algılama çalıştırıldı mı? Her girişim incelendi mi; gerçek çakışmalar düzeltildi, bilinçli olanlar (diş, sıkı geçme) yok sayılanlara alındı mı?</li>
  <li>Delik hizalama kontrolü çalıştırıldı mı? Birbirine cıvatalanan tüm deliklerin eksenleri çakışıyor mu?</li>
  <li>Hareketli parçalar ve montaj erişimi için boşluk doğrulaması yapıldı mı?</li>
  <li>BOM'daki adetler ve kalemler gerçekte üretilecek ve satın alınacak parçalarla birebir aynı mı?</li>
</ul>

<h2 id="sonuc">Sonuç</h2>
<p>Aynalama ve çoğaltma, montajı dakikalar içinde büyüten güçlü komutlardır. Ama bu komutların ürettiği şey sadece ekrandaki görüntü değil; dosyalar, parça numaraları, ilişkiler ve sonunda atölyeye giden BOM'dur. Montajı orijine göre simetrik kurmak, karşı el parçaları ayrı ve düzgün kaydetmek, çoğaltmaları deliklere bağlamak ve montaj ağacını atölyenin montaj sırasına göre düzenlemek; bu hataların neredeyse tamamını daha çizim aşamasında önler. Konfigürasyon ve kural tabanlı modeller için <a href="makale.html?m=tasarim-otomasyonu">Tasarım Otomasyonu</a>, imalata uygun parça tasarımı için <a href="makale.html?m=dogru-tasarim">Doğru Tasarım</a> makalelerine de göz atabilirsiniz.</p>
`,
  },
  {
    slug: "gdt-giris",
    baslik: "GD&T'ye Giriş: Ölçü Toleransı Neden Yetmez?",
    kategori: "Tolerans ve GD&T",
    ozet: "Bir deliğin çapını ± ile sınırlamak kolaydır; ama deliğin nerede olduğunu, yüzeyin ne kadar düz olduğunu, iki yüzeyin birbirine dik olup olmadığını ölçü toleransı söylemez. Referans düzlemleri, konum toleransı ve maksimum malzeme şartıyla GD&T'nin pratik özeti.",
    tarih: "2026-12-19",
    okuma: 8,
    etiketler: ["GD&T", "ISO 1101", "Konum toleransı", "Referans", "Teknik resim"],
    icerik: `
<p class="giris">Atölyeden gelen en tanıdık cümlelerden biri şudur: "Resimdeki her ölçü tolerans içinde ama parça montaja girmiyor." Çoğu zaman sorun ölçülerde değil, ölçülerin tanımlamadığı şeylerdedir: deliklerin birbirine göre konumu, yüzeyin çarpıklığı, milin ekseninin yataklara göre kaçıklığı. GD&amp;T (Geometrik Boyutlandırma ve Toleranslandırma, ISO 1101 / ASME Y14.5) tam olarak bu boşluğu doldurur.</p>

<h2 id="neden">1. ± tolerans neyi kontrol etmez?</h2>
<p>İki delik arasındaki mesafeye 50 ± 0,1 yazdığımızda, delikler arasındaki <em>mesafeyi</em> sınırlarız. Ama ölçünün nereden alınacağı belli değildir: kenardan mı, diğer delikten mi, hangi yüzey sıfır kabul edilerek? Üstelik ± toleransın oluşturduğu tolerans bölgesi karedir; köşegen yönünde izin verilen kaçıklık, kenar yönündekinin yaklaşık 1,4 katıdır. Yani çizim, montajın gerçekten tolere edebileceğinden farklı bir şey söyler.</p>
<p>GD&amp;T ile aynı delik için "referans A, B ve C'ye göre Ø0,2 konum toleransı" yazarız. Bu ifade üç şeyi birden söyler: parça ölçülürken nasıl bağlanacak, ölçü nereden alınacak ve deliğin ekseni hangi silindirik bölgenin içinde kalmalı.</p>

<h2 id="cerceve">2. Tolerans çerçevesini okumak</h2>
<figure data-fig="gdt-cerceve" data-cap="Tolerans çerçevesi soldan sağa okunur: karakteristik, tolerans bölgesi ve değeri, malzeme şartı, referanslar."></figure>
<p>Bir tolerans çerçevesi her zaman aynı sırayla okunur: önce <strong>ne kontrol ediliyor</strong> (konum, diklik, düzlemsellik…), sonra <strong>bölgenin şekli ve büyüklüğü</strong> (Ø varsa silindirik bölge), varsa <strong>malzeme şartı</strong> (Ⓜ, Ⓛ) ve son olarak <strong>referanslar</strong>. Referansların sırası önemlidir: birinci referans parçayı en az üç noktadan, ikincisi iki noktadan, üçüncüsü bir noktadan sabitler (3-2-1 kuralı).</p>

<h2 id="semboller">3. En sık kullandığım semboller</h2>
<figure data-fig="gdt-semboller" data-cap="Makine tasarımında en çok kullanılan geometrik toleranslar ve tipik kullanım yerleri."></figure>
<p>On dört sembolün hepsini kullanmak gerekmez. Bir makine parçasının resminde gerçekten işe yarayanlar birkaç tanedir: montaj yüzeyi için <b>düzlemsellik</b>, delik grupları için <b>konum</b>, flanş ve braketler için <b>diklik</b> ve <b>paralellik</b>, dönen parçalar için <b>salgı</b> veya <b>eş eksenlilik</b>.</p>

<h2 id="referans">4. Referansları fonksiyona göre seçin</h2>
<p>Referans, ölçüm kolaylığına göre değil, <strong>parçanın montajda nasıl oturduğuna</strong> göre seçilmelidir. Bir yatak gövdesinde birinci referans gövdenin oturduğu taban yüzeyi, ikincisi konumlama pimleri, üçüncüsü dayama kenarıdır. Atölye parçayı da bu sırayla bağlarsa, ölçülen parça montajdaki parçayla aynı davranır.</p>
<ul class="ornek">
  <li><b>Yanlış:</b> Taşlanmış montaj yüzeyi varken, kaba kesilmiş bir kenarı birinci referans yapmak.</li>
  <li><b>Doğru:</b> Montajda temas eden en büyük ve en hassas yüzeyi A, konumu belirleyen pim deliklerini B ve C yapmak.</li>
</ul>

<h2 id="mmc">5. Maksimum malzeme şartı (Ⓜ): bedava tolerans</h2>
<p>Cıvata geçen deliklerde konum toleransının yanına Ⓜ eklemek, bence GD&amp;T'nin en pratik faydasıdır. Anlamı şudur: delik en küçük ölçüsündeyken (en çok malzeme) verilen konum toleransı geçerlidir; delik büyüdükçe, büyüdüğü kadar ek konum toleransı kazanılır. Çünkü büyük delikte cıvata yine geçer.</p>
<p>Örnek: Ø9 +0,2/0 delik, Ø0,2 Ⓜ konum toleranslı. Delik Ø9,0 çıkarsa konum toleransı 0,2; Ø9,2 çıkarsa 0,4 olur. Parça fonksiyonu bozulmadan, kabul edilen parça sayısı artar, hurda azalır.</p>
<p>Geçiş deliklerinin konum toleransını hesaplamanın kısa yolu da şudur (H: geçiş deliği çapı, F: cıvata çapı): parçalardan biri dişliyse (sabit bağlantı elemanı) her parça için <b>T = (H − F) / 2</b>; iki parça da geçiş delikli ve somunla bağlanıyorsa (yüzen bağlantı elemanı) her parça için <b>T = H − F</b>. Örnek: M8 cıvata, Ø9 geçiş deliği ve dişli karşı parça için her iki parçaya Ø0,5 konum toleransı verilir.</p>

<h2 id="hatalar">6. Sık yapılan hatalar</h2>
<ul class="ornek">
  <li><b>Her yere geometrik tolerans:</b> Fonksiyonu olmayan yüzeylere tolerans çerçevesi eklemek ölçüm süresini ve maliyeti artırır. Geri kalanı ISO 2768-mK ile genel toleransa bırakın.</li>
  <li><b>Referanssız konum toleransı:</b> Konum, paralellik ve diklik her zaman bir referansa göredir. Referans yoksa toleransın anlamı da yoktur.</li>
  <li><b>Hem ± hem konum:</b> Bir deliğin yerini hem ± toleranslı ölçüyle hem de konum toleransıyla vermek çelişki yaratır. Konum toleranslı deliğin yeri kutu içinde teorik tam ölçüyle (<span class="kod">[50]</span>) verilir.</li>
  <li><b>Ölçülemeyen tolerans:</b> Atölyede ve kalite kontrolde ölçülemeyecek bir tolerans, aslında kontrol edilmeyecek demektir.</li>
</ul>

<h2 id="kontrol">7. Resim yayınlamadan önce</h2>
<ul class="kontrol">
  <li>Referanslar montajdaki oturma yüzeylerine göre mi seçildi? Sıraları doğru mu?</li>
  <li>Cıvata ve pim delik grupları konum toleransıyla ve teorik tam ölçüyle mi verildi?</li>
  <li>Geçiş deliklerinde Ⓜ kullanıldı mı?</li>
  <li>Rulman yatağı, kızak ve montaj yüzeylerinin düzlemsellik, diklik ve salgı toleransları verildi mi?</li>
  <li>Genel tolerans antet bloğunda yazıyor mu (ör. ISO 2768-mK)?</li>
</ul>
<p>GD&amp;T ilk bakışta karmaşık görünür ama özünde basit bir soruya cevap verir: "Bu parça montajda neye dayanıyor ve neyin nerede olması gerçekten önemli?" Bu soruyu her parça için sormak, toleranslandırmanın yarısıdır. Ölçü toleransları ve geçmeler için <a href="makale.html?m=toleranslandirma">Toleranslandırma</a> makalesine ve <a href="tablolar.html#iso2768">ISO 2768 tablosuna</a> bakabilirsiniz.</p>
`,
  },
  {
    slug: "sac-metal-kurallari",
    baslik: "Sac Metal Tasarım Kuralları: Abkanttan Geçen Parça Çizmek",
    kategori: "Sac Metal",
    ozet: "Sac parça ekranda her şekle girer ama abkantta girmez. Minimum flanş, delik ile büküm arası mesafe, çentik açma (büküm rahatlatma ve köşe çentikleri), büküm sırası, açınımın doğruluğu ve kaynak yerine büküm kullanmak üzerine atölyeden öğrendiğim kurallar.",
    tarih: "2026-12-19",
    okuma: 11,
    etiketler: ["Sac metal", "Abkant", "Lazer kesim", "Açınım", "K faktörü", "Çentik", "DFM"],
    icerik: `
<p class="giris">Sac metal, makine tasarımında en ucuz ve en hızlı üretilen parça ailesidir: lazer kesim, abkant, gerekirse birkaç punta kaynak ve boya. Bu yüzden şaselerden muhafazalara, braketlerden elektrik panolarına kadar her yerdedir. Ama bu hız, ancak parça <em>abkantın diliyle</em> çizildiğinde gerçekleşir. Aksi halde lazerde kesilen her parça, bükümde ya ovalleşen delikle, ya çatlayan köşeyle ya da bükülemeyen flanşla geri döner.</p>

<h2 id="kalinlik">1. Önce kalınlığı ve malzemeyi standart seçin</h2>
<p>Sac kalınlığını hesaptan önce tedarikten düşünürüm: DKP ve galvaniz sac 0,8 / 1 / 1,2 / 1,5 / 2 / 2,5 / 3 mm; HRP 3 / 4 / 5 / 6 / 8 / 10 mm; paslanmaz ve alüminyumda da benzer standart kalınlıklar vardır. 1,75 mm gibi bir kalınlık ya bulunmaz ya pahalıdır. Aynı makinede kalınlık çeşidini azaltmak lazer programını ve stok yönetimini de kolaylaştırır.</p>

<h2 id="kurallar">2. Temel ölçü kuralları</h2>
<figure data-fig="sac-kurallar" data-cap="Sac parçada dikkat edilmesi gereken temel mesafeler (t: sac kalınlığı, r: iç büküm yarıçapı, V: kalıp ağzı)."></figure>
<ul class="ornek">
  <li><b>Minimum flanş boyu:</b> Flanş, V kalıbın üzerine oturabilecek kadar uzun olmalıdır: yaklaşık 0,7·V + t. 2 mm sac ve V16 kalıpta bu, dış ölçüyle ≈ 13 mm demektir. Daha kısa flanş kalıba düşer ve bükülemez.</li>
  <li><b>Delik – büküm mesafesi:</b> Deliğin kenarı büküm çizgisinden en az 2·t + r uzakta olmalıdır. Daha yakın delik bükümde ovalleşir. Mecbursanız deliği büküm sonrası delin ya da deliği büküm çizgisine kadar uzatıp kanal yapın.</li>
  <li><b>Delik – kenar mesafesi:</b> En az 1,5–2·t. Küçük delikler için delik çapı en az sac kalınlığı kadar olmalı (paslanmazda 1,5·t).</li>
  <li><b>İç büküm yarıçapı:</b> Kalıbın verdiği yarıçapı (≈ V/6) kullanın. Modelde 0 veya keyfi yarıçap kullanmak açınımı bozar.</li>
</ul>

<h2 id="rahatlatma">3. Çentik açma: büküm rahatlatma ve köşe çentikleri</h2>
<p>Bükümde malzeme dış yüzeyde uzar, iç yüzeyde sıkışır. Büküm çizgisi parçanın kenarına kadar uzanıyorsa sorun yoktur. Ama büküm parçanın ortasında bitiyorsa ya da iki flanş bir köşede buluşuyorsa, bükülen bölge ile bükülmeyen bölge birbirinden ayrılamaz. Malzeme o noktada zorla çekilir ve sonuç hep aynıdır: <b>yırtılma</b>. Sahada bunu büküm ucunda küçük bir çatlak, köşede şişip kabaran malzeme, flanşın tam açıya gelmemesi ya da boyadan sonra kendini gösteren bir çatlak olarak görürsünüz.</p>
<figure data-fig="sac-centik" data-cap="Çentiksiz büküm ucu yırtılır; doğru ölçülerde açılan rahatlatma ve köşe çentiği malzemenin serbestçe bükülmesini sağlar."></figure>
<h3>Büküm rahatlatma çentiği (bend relief)</h3>
<p>Büküm çizgisinin bittiği yere, bükülecek flanşı bükülmeyen kısımdan ayıran küçük bir kesik açılır. Ölçüleri için kullandığım kurallar şunlar:</p>
<ul class="ornek">
  <li><b>Genişlik:</b> En az sac kalınlığı (t). Pratikte t ile 1,5·t arası. Lazerin rahat kesebilmesi için 1 mm'nin altına inmeyin.</li>
  <li><b>Derinlik:</b> Büküm bölgesini tamamen geçmeli, yani en az r + t. Kısa kalan çentik yırtılmayı çentiğin dibine taşır, sorunu çözmez.</li>
  <li><b>Uç şekli:</b> Mümkünse yuvarlak uçlu (oblong) çentik kullanın. Keskin köşeli çentikte gerilme köşede toplanır ve çatlak oradan başlar.</li>
  <li><b>Malzeme:</b> Paslanmazda ve özellikle sert alüminyumda (6082-T6 gibi) çentik daha da önemlidir; bu malzemeler DKP kadar affetmez.</li>
</ul>
<h3>Köşe çentiği (corner relief)</h3>
<p>Kutu ya da tava formunda iki flanş aynı köşede bükülür. Köşede boşluk bırakılmazsa iki flanşın malzemesi aynı yere sığmaya çalışır: flanşlar birbirine çarpar, köşe şişer ve büküm açıları tutmaz. Bunu önlemek için açınımda köşeye çentik açılır. Yuvarlak köşe çentiğinde çapı en az 2·(r + t) alırım; kare çentikte ise kenar ölçüsünü büküm bölgesini geçecek şekilde veririm. Köşe sonradan kaynakla kapatılacaksa flanşlar arasında 0,5–1 mm kaynak boşluğu bırakmak kaynakçının işini çok kolaylaştırır.</p>
<p>SolidWorks rahatlatma ve köşe çentiklerini otomatik ekler, ama varsayılan değerleri kör kullanmayın. Atölyenin lazerine, abkantına ve malzemeye göre ayarlayıp sac metal şablonuna kaydedin; her parçada aynı doğru ölçü kendiliğinden gelsin.</p>

<h2 id="sira">4. Büküm sırasını tasarlarken düşünün</h2>
<p>Abkantta her büküm sonrasında parça yeniden çevrilir ve bir sonraki büküm için kalıba yerleştirilir. U profillerde iç genişlik flanş boyuna göre çok darsa, ikinci büküm sırasında birinci flanş üst bıçağa çarpar. Kural olarak U parçada <b>iç genişlik, flanş boyundan büyük olmalı</b>; değilse kaz boynu bıçak gerekir ya da parça iki parçaya bölünür. Kapalı kutu formlarında son bükümün yapılabilmesi için bir kenar açık bırakılır veya kaynakla kapatılır.</p>

<h2 id="acinim">5. Açınımın doğruluğu</h2>
<p>Lazer kesilen açınım yanlışsa bükülen parçanın ölçüsü de yanlış çıkar. Açınım K faktörüne bağlıdır ve K faktörü malzemeye, kalınlığa ve kalıba göre değişir. Benim yöntemim: her yeni malzeme–kalınlık–kalıp kombinasyonu için deneme bükümü yapıp K faktörünü ölçmek ve SolidWorks büküm tablosuna işlemek. Hızlı kontrol için sitedeki <a href="tablolar.html#sac">sac büküm tablosunu</a> kullanabilirsiniz.</p>

<h2 id="kaynak">6. Kaynak yerine büküm, cıvata yerine tırnak</h2>
<p>Sac tasarımda en büyük kazanç, parça sayısını azaltmaktır. İki parçayı kaynakla birleştirmek yerine tek parçadan bükerek yapmak hem kaynak işçiliğini hem de kaynak çarpılmasını ortadan kaldırır. Birleştirme gerekiyorsa:</p>
<ul class="ornek">
  <li><b>Tırnak – yuva (tab &amp; slot):</b> Parçalar birbirine geçerek kendini konumlar; kaynakçı fikstüre ihtiyaç duymaz.</li>
  <li><b>PEM somun / saplama ve perçin somun:</b> İnce saca dişli bağlantı için kılavuz çekmek yerine bunları kullanın.</li>
  <li><b>Ortak delikler:</b> Montajda üst üste gelen delikleri aynı lazer programından kesilen parçalarda tasarlayın; hizalama hatasını azaltır.</li>
</ul>

<h2 id="kontrol">7. Kontrol listesi</h2>
<ul class="kontrol">
  <li>Kalınlık ve malzeme standart mı? Büküm tablosu (K faktörü) doğru mu?</li>
  <li>Tüm flanşlar minimum flanş boyundan uzun mu?</li>
  <li>Delikler büküm çizgisinden en az 2·t + r uzakta mı?</li>
  <li>Bükümün bittiği her uçta rahatlatma çentiği, her bükümlü köşede köşe çentiği var mı? Ölçüleri (genişlik ≥ t, derinlik ≥ r + t) doğru mu?</li>
  <li>Büküm sırası mümkün mü? U parçada iç genişlik yeterli mi?</li>
  <li>Açınım resmine büküm yönü, açı ve büküm çizgileri işlendi mi?</li>
</ul>
<p>Sac metal tasarımında iyi olmanın yolu, abkantın başında birkaç saat geçirmektir. Operatörün hangi parçayı neden sevmediğini bir kez görmek, kitaplardaki kuralların hepsini kalıcı hale getirir.</p>
`,
  },
  {
    slug: "tasarim-otomasyonu",
    baslik: "Tasarım Otomasyonu: DriveWorks ve VBA ile Tekrarlayan İşi Makineye Bırakmak",
    kategori: "CAD ve Tasarım Otomasyonu",
    ozet: "Aynı makineyi farklı ölçülerde tekrar tekrar çiziyorsanız, zamanınızın çoğu mühendisliğe değil kopyala-düzelt işine gidiyordur. Konfigüre edilebilir ürünleri kurallara dökmek, SolidWorks'te tasarım tablosu, VBA makrosu ve DriveWorks ile otomasyon kurmanın pratik yolu.",
    tarih: "2026-12-19",
    okuma: 9,
    etiketler: ["DriveWorks", "VBA", "SolidWorks API", "Konfigürasyon", "Otomasyon", "BOM"],
    icerik: `
<p class="giris">Birçok makine firmasının ürünleri aslında birkaç ana tasarımın farklı ölçülerdeki versiyonlarıdır: farklı boylarda konveyörler, farklı genişlikte panolar, farklı kapasitede platformlar. Her sipariş geldiğinde mevcut modeli kopyalayıp ölçüleri tek tek değiştirmek hem saatler sürer hem de hataya açıktır. Tasarım otomasyonu, bu tekrarlayan işi kurallara dökerek bilgisayara yaptırmaktır.</p>

<h2 id="ne-zaman">1. Ne zaman otomasyon yapmalı?</h2>
<p>Her tasarımı otomatikleştirmek gerekmez. Otomasyon şu üç koşul bir aradaysa kendini hızla öder:</p>
<ul class="ornek">
  <li><b>Tekrar:</b> Aynı ürün ailesi yılda onlarca kez, farklı ölçülerle çiziliyor.</li>
  <li><b>Kurala dökülebilirlik:</b> Ölçüler arasındaki ilişkiler bilinen kurallarla tanımlanabiliyor (ör. "boy 2000 mm'yi geçerse ara ayak ekle").</li>
  <li><b>Çıktı yükü:</b> Her sipariş için model, teknik resim, açınım, BOM ve teklif üretmek gerekiyor.</li>
</ul>

<h2 id="adimlar">2. Otomasyonun adımları</h2>
<figure data-fig="otomasyon-akis" data-cap="Konfigüre edilebilir bir ürün için otomasyon akışı: girdiler kurallardan geçer, model ve tüm çıktılar otomatik üretilir."></figure>
<p>İşin en zor kısmı yazılım değil, <strong>kuralları netleştirmektir</strong>. Tecrübeli bir tasarımcının kafasındaki "bu boyda şu profili kullanırız" bilgisini yazıya dökmek, otomasyonun yarısıdır. Ben önce bir Excel tablosunda girdileri, türetilen ölçüleri ve seçim kurallarını listeler, ardından modeli bu tabloya göre kurarım.</p>

<h2 id="model">3. Modeli otomasyona hazır kurmak</h2>
<p>Otomasyonun başarısı, modelin nasıl kurulduğuna bağlıdır. Kötü kurulmuş bir model, en iyi kurallarla bile ölçü değiştirildiğinde bozulur.</p>
<ul class="ornek">
  <li><b>Ölçüleri isimlendirin:</b> D1@Sketch3 yerine <span class="kod">Boy@Ana_Taslak</span> gibi anlamlı isimler kullanın; kurallar okunabilir olur.</li>
  <li><b>İlişkileri düzlemlere bağlayın:</b> Montaj ilişkilerini kaybolabilecek kenar ve yüzeylere değil, referans düzlemlere ve eksenlere bağlayın. Bkz. <a href="makale.html?m=dogru-montaj">Doğru Montaj Yapımı</a>.</li>
  <li><b>Değişken adetleri çoğaltmayla yönetin:</b> Ayak, cıvata, rulo gibi adetleri değişen parçaları, sayısı bir ölçüye bağlı doğrusal çoğaltmalarla kurun.</li>
  <li><b>Bastırma (suppress) ile seçenekler:</b> Opsiyonel parçaları (kapak, korkuluk, sensör braketi) koşula göre bastırılan özelliklerle tanımlayın.</li>
</ul>

<h2 id="araclar">4. Araçlar: tasarım tablosu, VBA ve DriveWorks</h2>
<p><b>Tasarım tablosu (Design Table):</b> SolidWorks'ün içindeki Excel tablosudur. Sınırlı sayıda, önceden bilinen varyant için idealdir (ör. 5 standart boy). Kurulumu en kolay olandır ama kural ve çıktı otomasyonu yoktur.</p>
<p><b>VBA makroları ve SolidWorks API:</b> Tekrarlayan işlemleri (toplu dosya yeniden adlandırma, özel özellik doldurma, DXF/PDF çıktısı alma, BOM'u Excel'e aktarma) otomatikleştirmek için güçlüdür. Bir makro, günde yarım saat süren bir çıktı işini birkaç saniyeye indirebilir. Ölçü değiştirmek de mümkündür ama karmaşık kurallar için bakımı zorlaşır.</p>
<p><b>DriveWorks:</b> Kuralların formlar ve tablolarla yönetildiği, SolidWorks'e entegre bir konfigüratördür. Kullanıcı bir form doldurur; DriveWorks kurallara göre yeni parça ve montaj dosyalarını oluşturur, teknik resimleri, açınımları ve BOM'u üretir. DriveWorks Xpress SolidWorks ile ücretsiz gelir ve küçük bir ürün ailesi için başlamak için yeterlidir.</p>

<h2 id="kazanc">5. Kazanç ve dikkat edilmesi gerekenler</h2>
<p>Doğru kurulmuş bir otomasyonla bir siparişin tasarım süresi günlerden saatlere iner, resimlerdeki ölçü hataları ve eksik BOM satırları büyük ölçüde ortadan kalkar. Satış ekibi bile tasarımcıya sormadan teklif için ön model alabilir.</p>
<ul class="ornek">
  <li><b>Kural sahibi olsun:</b> Kurallar değiştiğinde (yeni profil, yeni tedarikçi) kimin güncelleyeceği belli olmalı.</li>
  <li><b>Sınırları tanımlayın:</b> Otomasyonun geçerli olduğu ölçü aralığını tanımlayın; aralık dışındaki talepler mühendise yönlensin.</li>
  <li><b>Test edin:</b> Uç değerleri (en kısa, en uzun, en ağır) mutlaka modelde deneyip girişim kontrolü yapın.</li>
</ul>

<h2 id="baslangic">6. Nereden başlamalı?</h2>
<p>Benim önerim küçük başlamaktır: önce bir VBA makrosuyla dosya özelliklerini ve çıktıları otomatikleştirin. Sonra en sık tekrarlanan tek bir ürünü tasarım tablosuyla parametrik hale getirin. Kurallar oturdukça DriveWorks'e geçin. Profil kesim listesi ve stok kullanımı gibi imalat tarafındaki optimizasyonlar da aynı mantığın devamıdır; bkz. <a href="hesaplar.html#kesim">profil kesim optimizasyonu</a>.</p>
`,
  },
  {
    slug: "teknik-resim-hatalari",
    baslik: "Teknik Resimde En Sık Yapılan Hatalar",
    kategori: "Teknik Resim",
    ozet: "Teknik resim, tasarımcının atölyeyle konuştuğu tek dildir. Eksik veya fazla ölçü, fonksiyona değil çizime göre ölçülendirme, eksik malzeme ve yüzey bilgisi, revizyon karmaşası gibi atölyede soru, hurda ve gecikmeye dönüşen hataların listesi.",
    tarih: "2026-12-19",
    okuma: 7,
    etiketler: ["Teknik resim", "Ölçülendirme", "Antet", "Revizyon", "ISO 129"],
    icerik: `
<p class="giris">Atölyedeki operatör modelinizi görmez; elinde sadece teknik resim vardır. Resimde eksik bir bilgi varsa operatör ya telefonla sorar, ya tahmin eder ya da parçayı bekletir. Üçü de zaman ve para demektir. Yıllar içinde, atölyeden en çok geri dönen hataları bir listede topladım.</p>

<h2 id="olcu">1. Eksik, fazla ve çelişen ölçüler</h2>
<figure data-fig="resim-olcu" data-cap="Fazla ölçülendirme: toplam ölçü ve tüm ara ölçüler birlikte verilirse ölçü zinciri kapanır ve toleranslar çelişir."></figure>
<ul class="ornek">
  <li><b>Kapalı ölçü zinciri:</b> Toplam boy ve tüm ara ölçüleri birlikte vermek. Toleranslar toplandığında çelişir; birini bırakın ya da referans ölçü olarak parantez içinde verin.</li>
  <li><b>Eksik ölçü:</b> Operatörün ölçüyü hesaplaması veya cetvelle resimden okuması gerekiyorsa resim eksiktir.</li>
  <li><b>Gizli kenara ölçü:</b> Ölçüler görünen kenarlara, mümkünse tek görünüşte toplu olarak verilmelidir.</li>
</ul>

<h2 id="fonksiyon">2. Çizime göre değil, fonksiyona göre ölçülendirme</h2>
<p>CAD programı ölçüleri modelin taslağından alır; ama taslağı çizdiğimiz sıra, parçanın işleneceği veya ölçüleceği sırayla aynı değildir. Ölçüler <strong>fonksiyonel referanstan</strong> verilmelidir: montajda dayanan yüzeyden, konumlama pimlerinden, rulman yatağının ekseninden. Delik grupları için de aynı referanstan koordinat ölçülendirme veya konum toleransı kullanmak gerekir (bkz. <a href="makale.html?m=gdt-giris">GD&amp;T'ye Giriş</a>).</p>

<h2 id="bilgi">3. Eksik imalat bilgisi</h2>
<ul class="ornek">
  <li><b>Malzeme ve durumu:</b> "Çelik" yetmez: S235JR, C45+N, 1.4301, Al 6082-T6 gibi tam malzeme adı gerekir.</li>
  <li><b>Genel tolerans:</b> Antette ISO 2768-mK gibi genel tolerans yazmıyorsa, toleranssız her ölçü tartışmaya açıktır.</li>
  <li><b>Yüzey pürüzlülüğü:</b> Genel yüzey için tek bir değer, fonksiyonel yüzeyler için ayrı değer (ör. rulman yatağı Ra 0,8).</li>
  <li><b>Isıl işlem, kaplama, boya:</b> Sertlik değeri (ör. 58±2 HRC), kaplama tipi ve kalınlığı, RAL kodu. Kaplamanın ölçüyü değiştirip değiştirmediği (kaplama öncesi mi sonrası mı) belirtilmelidir.</li>
  <li><b>Çapak ve keskin kenar:</b> "Tüm keskin kenarlar 0,5×45° pahlanacak" gibi bir genel not.</li>
</ul>
<p>Yüzey pürüzlülüğü için kullandığım özet tablo:</p>
<div class="scroll"><table class="mk-tablo">
  <thead><tr><th>N sınıfı</th><th>Ra [µm]</th><th>Tipik imalat</th><th>Tipik kullanım</th></tr></thead>
  <tbody>
    <tr><td>N5</td><td>0,4</td><td>Taşlama</td><td>Hassas mil, rulman yatağı</td></tr>
    <tr><td>N6</td><td>0,8</td><td>Taşlama, ince tornalama</td><td>Rulman oturma yüzeyi, kayar yüzey</td></tr>
    <tr><td>N7</td><td>1,6</td><td>Finiş tornalama / frezeleme</td><td>Geçme ve conta yüzeyleri</td></tr>
    <tr><td>N8</td><td>3,2</td><td>Tornalama, frezeleme</td><td>Genel işlenmiş yüzey</td></tr>
    <tr><td>N9</td><td>6,3</td><td>Kaba tornalama, frezeleme</td><td>Temas etmeyen işlenmiş yüzey</td></tr>
    <tr><td>N11</td><td>25</td><td>Lazer / oksijen kesim, döküm</td><td>İşlenmemiş yüzey</td></tr>
  </tbody>
</table></div>
<p>Aksi belirtilmedikçe genel yüzey için Ra 3,2 yeterlidir. Her alt sınıf maliyeti artırır; gereksiz düşük Ra istemeyin.</p>

<h2 id="dis">4. Diş, delik ve kaynak gösterimleri</h2>
<p>Dişli deliklerde diş derinliği ve matkap derinliği ayrı verilmeli (ör. M8 – 16 derinlik, matkap 20). Havşa ve havşa başlı cıvata yuvaları standart gösterimle (ör. Ø9 / Ø15 × 9 havşa) verilmeli. Kaynaklı parçalarda kaynak sembolü (ISO 2553) olmadan "kaynak yapılacak" yazmak, dikiş tipini ve kalınlığını kaynakçıya bırakmak demektir; bkz. <a href="makale.html?m=kaynakli-konstruksiyon">Kaynaklı Konstrüksiyon Tasarımı</a>.</p>

<h2 id="revizyon">5. Revizyon karmaşası</h2>
<p>Atölyede aynı parçanın iki farklı revizyonunun çıktısı dolaşıyorsa, yanlış parçanın üretilmesi an meselesidir. Her değişiklik revizyon tablosuna işlenmeli, değişen yer resimde işaretlenmeli ve eski çıktılar toplanmalıdır. Model ile resim arasındaki revizyon numarası da her zaman aynı olmalıdır.</p>

<h2 id="kontrol">6. Resmi yayınlamadan önce kontrol listesi</h2>
<ul class="kontrol">
  <li>Parça bu resimden, başka bir şey sormadan üretilebilir ve kontrol edilebilir mi?</li>
  <li>Ölçüler fonksiyonel referanslardan mı verildi? Kapalı ölçü zinciri var mı?</li>
  <li>Malzeme, genel tolerans, genel yüzey pürüzlülüğü ve kenar kırma notu antette mi?</li>
  <li>Isıl işlem, kaplama ve boya bilgisi eksiksiz mi?</li>
  <li>Dişli delik, havşa ve kaynak gösterimleri standart mı?</li>
  <li>Revizyon numarası ve tablosu güncel mi? Ölçek ve izdüşüm yöntemi (ISO E) belirtildi mi?</li>
</ul>
<p>İyi bir teknik resmin ölçüsü basittir: atölyeden hiç soru gelmemesi. Bunun için resmi yayınlamadan önce kendimi operatörün yerine koyup "bu parçayı sadece bu kâğıtla nasıl yapardım?" diye sorarım.</p>
`,
  },
  {
    slug: "kaynakli-konstruksiyon",
    baslik: "Kaynaklı Konstrüksiyon Tasarımı: Şaseyi Kaynakçıyla Birlikte Düşünmek",
    kategori: "İmalat",
    ozet: "Kaynaklı şaseler makinenin iskeletidir ama kaynak ısısı çarpılma, kalıntı gerilme ve ölçü kaybı demektir. Dikiş boyutlandırma, kaynak sembolü, çarpılmayı azaltma, işleme payı ve kaynak sonrası talaşlı imalatla ilgili tasarım kuralları.",
    tarih: "2026-12-19",
    okuma: 8,
    etiketler: ["Kaynak", "Şase", "Çarpılma", "ISO 2553", "Köşe kaynağı", "Gerilim giderme"],
    icerik: `
<p class="giris">Bir makinenin şasesi çoğunlukla kutu profil, NPU, lama ve sacdan oluşan kaynaklı bir konstrüksiyondur. Modelde parçalar birbirine kusursuzca oturur; gerçekte ise her kaynak dikişi parçayı ısıtır, soğurken çeker ve şaseyi çarpıtır. İyi bir kaynaklı konstrüksiyon tasarımı, kaynakçının yapacağı işi ve kaynağın parçaya yapacağı etkiyi en baştan hesaba katar.</p>

<h2 id="dikis">1. Dikişi hesapla, büyük çizme</h2>
<p>Köşe kaynağında dayanımı belirleyen <b>a</b> ölçüsüdür (dikiş kesitindeki üçgenin yüksekliği). Pratikte en sık yapılan hata dikişi gereğinden kalın istemektir: a ölçüsü iki katına çıktığında kaynak metali hacmi yaklaşık dört katına, ısı girdisi ve çarpılma da buna bağlı olarak artar. Kural olarak a ölçüsü birleşen en ince parçanın 0,7 katını geçmemeli, 3 mm'nin altına da inmemelidir.</p>

<h2 id="sembol">2. Kaynak sembolünü resme işleyin</h2>
<figure data-fig="kaynak-sembol" data-cap="ISO 2553 kaynak sembolü: ok çizgisi, referans çizgisi, dikiş tipi, a ölçüsü, dikiş boyu ve çevre kaynağı işareti."></figure>
<p>"Her yer kaynak yapılacak" notu, dikiş tipini, kalınlığını ve boyunu kaynakçıya bırakmak demektir. Sonuç ya gereğinden çok kaynak ve çarpılma, ya da yetersiz dikiştir. ISO 2553'e göre sembol, ok tarafı ve karşı taraf ayrımıyla birlikte, en azından fonksiyonel dikişlerde mutlaka verilmelidir.</p>

<h2 id="carpilma">3. Çarpılmayı tasarımla azaltmak</h2>
<ul class="ornek">
  <li><b>Simetrik kaynak:</b> Dikişleri tarafsız eksene göre simetrik yerleştirin; bir taraftaki çekme diğer tarafta dengelenir.</li>
  <li><b>Daha az ve daha kısa dikiş:</b> Dayanım için gerekmiyorsa sürekli dikiş yerine aralıklı (punta / zincir) dikiş kullanın.</li>
  <li><b>Kaynak yerine büküm:</b> Sacdan bükülerek yapılabilecek bir köşeyi kaynakla birleştirmeyin; bkz. <a href="makale.html?m=sac-metal-kurallari">Sac Metal Tasarım Kuralları</a>.</li>
  <li><b>Tırnak – yuva ve fikstür:</b> Parçaların birbirine geçerek konumlanması, kaynakçının parçaları puntalarken kaçırmasını önler.</li>
  <li><b>Kaynak sırası:</b> Kritik şaselerde kaynak sırası ve yönü resimde veya iş talimatında belirtilir; merkezden dışa doğru, karşılıklı kaynak çarpılmayı azaltır.</li>
</ul>

<h2 id="isleme">4. Hassas yüzeyler kaynaktan sonra işlenir</h2>
<p>Lineer ray, rulman yatağı veya redüktör bağlantı yüzeyi gibi hassas yüzeyler kaynaktan önce işlenirse, kaynak çarpılması bu hassasiyeti yok eder. Doğru sıra: <b>kaynak → (gerekirse) gerilim giderme tavı → talaşlı imalat</b>. Bunun için tasarımda:</p>
<ul class="ornek">
  <li>İşlenecek yüzeylere 2–5 mm işleme payı bırakın (lama veya plaka kalın seçilir).</li>
  <li>İşlenecek yüzeyleri, şasenin dışına doğru biraz çıkıntılı yapın; tezgâh sadece bu pedleri işler, tüm yüzeyi değil.</li>
  <li>Şasenin tezgâha bağlanabileceğini ve tüm işlenecek yüzeylere mümkünse tek bağlamada erişilebileceğini kontrol edin.</li>
  <li>Büyük ve hassas şaselerde gerilim giderme tavı (≈ 550–650 °C) işleme sonrası ölçü kararlılığını artırır.</li>
</ul>

<h2 id="erisim">5. Kaynakçının erişimi</h2>
<p>Torç, dikişe yaklaşık 45° açıyla ve belirli bir mesafeden ulaşabilmelidir. Dar köşelerde, kapalı kutuların içinde ve parçaların arasında kalan dikişler ya kötü yapılır ya da hiç yapılamaz. Modelde dikişin yerine bakıp "torç buraya nasıl girecek?" diye sormak yeterlidir. Kapalı kutu profillerde de galvaniz veya boya için havalandırma ve boşaltma delikleri unutulmamalıdır.</p>

<h2 id="kontrol">6. Kontrol listesi</h2>
<ul class="kontrol">
  <li>Dikiş ölçüleri hesapla mı belirlendi? a ≤ 0,7·t kuralı sağlanıyor mu?</li>
  <li>Fonksiyonel dikişler ISO 2553 sembolüyle resme işlendi mi?</li>
  <li>Dikişler simetrik mi? Gereksiz sürekli dikiş var mı?</li>
  <li>Hassas yüzeyler için işleme payı bırakıldı ve kaynak sonrası işleme notu yazıldı mı?</li>
  <li>Her dikişe torçla erişilebiliyor mu? Kutu profillerde boşaltma delikleri var mı?</li>
  <li>Genel tolerans kaynaklı konstrüksiyon için (ISO 13920) belirtildi mi?</li>
</ul>
`,
  },
  {
    slug: "motor-secimi",
    baslik: "Motor Seçimi: Step mi, Servo mu, Asenkron mu?",
    kategori: "Tahrik Sistemleri",
    ozet: "Bir eksenin motorunu seçmek, tork hesabıyla başlar ama orada bitmez. Hareket profili, atalet oranı, hassasiyet, maliyet ve kontrol ihtiyacına göre step motor, servo motor ve asenkron motor + sürücü arasında nasıl karar verdiğimin özeti.",
    tarih: "2026-12-19",
    okuma: 8,
    etiketler: ["Step motor", "Servo motor", "Asenkron motor", "Redüktör", "Atalet oranı", "Hareket profili"],
    icerik: `
<p class="giris">Makine tasarımında motor seçimi çoğu zaman "geçen projede ne kullandıysak" alışkanlığıyla yapılır. Oysa yanlış motor ya gereksiz pahalıdır (her eksene servo), ya da makineyi sınırlar (adım kaçıran step motor, yavaş konumlanan asenkron). Ben motor seçerken önce ihtiyacı tanımlarım, sonra teknolojiyi seçerim, en son boyutlandırırım.</p>

<h2 id="ihtiyac">1. Önce hareketi tanımlayın</h2>
<ul class="ornek">
  <li><b>Hareket tipi:</b> Sürekli dönme mi (konveyör, fan, pompa), yoksa noktadan noktaya konumlama mı (eksen, indeksleme)?</li>
  <li><b>Hareket profili:</b> Strok, maksimum hız, hızlanma süresi, çevrim süresi ve bekleme süreleri.</li>
  <li><b>Yük:</b> Taşınan kütle, sürtünme, dış kuvvetler, düşey eksende yerçekimi.</li>
  <li><b>Hassasiyet:</b> Konumlama tekrarlanabilirliği ve konumun geri bildirimle doğrulanması gerekip gerekmediği.</li>
</ul>

<h2 id="karsilastirma">2. Üç teknolojinin karşılaştırması</h2>
<figure data-fig="motor-karsilastirma" data-cap="Step, servo ve asenkron motor + frekans çevirici karşılaştırması (5 = en iyi). Genel eğilimdir, ürün ve uygulamaya göre değişir."></figure>
<p><b>Step motor</b> düşük devirde yüksek tork verir, açık çevrimde (enkodersiz) konumlama yapabilir ve ucuzdur. Zayıf yanı devir arttıkça torkun hızla düşmesi ve aşırı yükte adım kaçırmasıdır; adım kaçtığında sistem bunu bilmez. Kısa stroklu, düşük-orta hızlı, yükü iyi bilinen eksenler için idealdir.</p>
<p><b>Servo motor</b> kapalı çevrimdir: enkoder sayesinde konumu sürekli bilir, yüksek devirde torkunu korur, kısa sürede tepe tork (nominalin ~3 katı) verebilir. Yüksek dinamik, hassas ve senkron hareket gereken eksenlerin motorudur. Pahalıdır ve sürücü ayarı (tuning) gerektirir.</p>
<p><b>Asenkron motor + frekans çevirici</b> sürekli dönen yüklerde en ekonomik ve sağlam çözümdür. Konveyör, karıştırıcı, fan, pompa gibi uygulamalarda hız kontrolü için yeterlidir. Hassas konumlama için uygun değildir; ancak enkoder ve uygun sürücüyle basit konumlama yapılabilir.</p>

<h2 id="boyut">3. Boyutlandırma: tork, devir ve atalet</h2>
<p>Teknoloji seçildikten sonra üç değer kontrol edilir:</p>
<ul class="ornek">
  <li><b>Tepe tork:</b> Yük torku + hızlanma torku. Hızlanma torku çoğu zaman yük torkundan büyüktür ve en sık atlanan kısımdır.</li>
  <li><b>Etkin (RMS) tork:</b> Çevrim boyunca ortalama ısınmayı belirler; motorun nominal torkunun altında kalmalıdır.</li>
  <li><b>Atalet oranı:</b> Motora yansıyan yük ataletinin rotor ataletine oranı. Servolarda 10:1'in altı rahat ayarlanır; yüksek dinamikte 3–5:1 hedeflenir. Oranı düşürmenin en etkili yolu redüktördür, çünkü yansıyan atalet redüksiyon oranının karesiyle azalır.</li>
</ul>
<p>Bu hesaplar için <a href="hesaplar.html#mot">motor ve redüktör</a> ve <a href="hesaplar.html#vidali">vidalı mil motor torku</a> hesaplayıcılarını kullanabilirsiniz.</p>

<h2 id="tuzak">4. Sık yapılan hatalar</h2>
<ul class="ornek">
  <li><b>Sadece yük torkuna bakmak:</b> Hızlanma torkunu ihmal etmek, özellikle kısa çevrimli eksenlerde motoru küçük seçtirir.</li>
  <li><b>Step motorda devir-tork eğrisine bakmamak:</b> Katalogdaki tutma torku, çalışma devrindeki tork değildir. Eğri üzerinde, çalışma devrinde en az %30–50 pay bırakın.</li>
  <li><b>Düşey eksende fren unutmak:</b> Enerji kesildiğinde yükü tutacak frenli motor veya kendinden kilitli mekanizma şarttır.</li>
  <li><b>Gereğinden büyük motor:</b> Büyük motor daha fazla rotor ataleti, daha pahalı sürücü ve kablo demektir; her zaman daha iyi değildir.</li>
</ul>

<h2 id="ozet">5. Kısa karar rehberi</h2>
<ul class="kontrol">
  <li>Sürekli dönen, hassas konum gerektirmeyen yük → asenkron motor + frekans çevirici.</li>
  <li>Kısa strok, düşük-orta hız, bilinen yük, düşük bütçe → step motor (gerekirse kapalı çevrim step).</li>
  <li>Yüksek hız, yüksek dinamik, hassas konum, senkron eksenler → servo motor.</li>
  <li>Her durumda: tepe tork, RMS tork, devir ve atalet oranı hesapla kontrol edildi mi?</li>
</ul>
`,
  },
];
