// =====================================================================
//  PROJE VERİLERİ
//  Sitedeki tüm proje içerikleri bu dosyadan gelir.
//  Yeni görsel/video eklediğinde sadece buradaki yolları güncellemen yeterli.
//  Görseller: assets/projeler/<slug>/ klasörüne koy (ör. render-1.jpg)
// =====================================================================

const PROJELER = [
  {
    slug: "robot-kol",
    baslik: "6 Eksenli Robot Kol",
    ozet: "Masaüstü ölçekte, 6 serbestlik dereceli, step motor ve redüktörlerle tahrik edilen endüstriyel tip robot kol.",
    etiketler: ["Kinematik", "Redüktör seçimi", "FEA", "SolidWorks"],
    durum: "Tasarım aşamasında",
    kapak: "", // ör. "assets/projeler/robot-kol/kapak.jpg"
    amac: "Endüstriyel robot kolların temel prensiplerini (ters kinematik, tork bütçesi, rijitlik) küçük ölçekte göstermek ve düşük maliyetli bir eğitim/deney platformu oluşturmak.",
    ozellikler: [
      ["Serbestlik derecesi", "6"],
      ["Erişim mesafesi", "— mm"],
      ["Taşıma kapasitesi", "— kg"],
      ["Tahrik", "Step motor + planet / cycloid redüktör"],
      ["Kontrol", "—"],
    ],
    muhendislik: [
      { baslik: "Motor ve redüktör seçimi", metin: "Her eksen için en kötü durum pozisyonunda gereken tork hesaplanıp güvenlik katsayısı ile motor + redüktör kombinasyonu seçildi. (Hesap tablosu eklenecek.)" },
      { baslik: "Rulman seçimi", metin: "Taban ekseninde eksenel ve radyal yükleri birlikte taşımak için çapraz makaralı / açısal temaslı rulman düzeni. (Detay eklenecek.)" },
      { baslik: "Kablo yönetimi", metin: "Kabloların eksenlerden geçişi ve dönme sınırları. (Detay eklenecek.)" },
    ],
    fea: "Kol tam uzatılmış konumdayken maksimum yük altında gerilme ve sehim analizi. (Rapor ve görseller eklenecek.)",
    galeri: [],   // ör. ["assets/projeler/robot-kol/render-1.jpg", ...]
    video: "",    // ör. "assets/projeler/robot-kol/animasyon.mp4" veya YouTube embed linki
    feaGorseller: [],
  },
  {
    slug: "konveyor-ayirma",
    baslik: "Konveyörlü Ayırma İstasyonu (PLC)",
    ozet: "Sensörlerle ürünleri renk/boyuta göre algılayıp pnömatik iticilerle ayıran, PLC kontrollü otomasyon istasyonu.",
    etiketler: ["PLC", "Pnömatik", "Sensörler", "Otomasyon"],
    durum: "Tasarım aşamasında",
    kapak: "",
    amac: "Gerçek bir üretim hattındaki ayırma işlemini; mekanik tasarım, sensör yerleşimi ve PLC programlamasını birlikte içeren tek bir istasyonda göstermek.",
    ozellikler: [
      ["Bant hızı", "— m/s"],
      ["Ayırma kategorisi", "— adet"],
      ["Kontrolcü", "PLC (model eklenecek)"],
      ["Aktüatörler", "Pnömatik silindirler"],
      ["Sensörler", "Endüktif / renk / optik"],
    ],
    muhendislik: [
      { baslik: "Bant tahriki", metin: "Bant gerginliği, tambur çapı ve motor gücü hesabı. (Eklenecek.)" },
      { baslik: "Sensör yerleşimi ve zamanlama", metin: "Algılama noktası ile itici arasındaki mesafe ve bant hızına göre gecikme hesabı. (Eklenecek.)" },
      { baslik: "PLC mantığı", metin: "Ladder diyagramı ve durum makinesi. (Eklenecek.)" },
    ],
    fea: "Şase profillerinin ve motor bağlantı plakasının yük altındaki analizi. (Eklenecek.)",
    galeri: [],
    video: "",
    feaGorseller: [],
  },
  {
    slug: "kartezyen-tezgah",
    yayinda: true, // görsel olmadan da sayfası açık; boş görsel bölümleri gizlenir
    baslik: "4 Servolu Kartezyen Tezgah",
    ozet: "Silikon uygulama, pantograf ve lazer gibi farklı işlere uyarlanabilen, 4 servo motorla çalışan 3 eksenli gantry (köprü) tipi kartezyen sistem.",
    etiketler: ["Kartezyen sistem", "Servo tahrik", "Lineer hareket", "SolidWorks"],
    durum: "Konsept tasarım",
    kapak: "assets/projeler/kartezyen-tezgah/kapak-genel-v2.jpg",
    amac: "Farklı işlerde kullanılabilecek ortak bir kartezyen altyapı oluşturmak. Temel yapı aynı kalır; Z eksenine bağlanan uç ekipman ve Y eksenindeki servo sayısı işe göre seçilir. Benzer kartezyen sistemleri geçmişte de çok sayıda yaptık; bu tasarım aynı alandaki yeni çalışmalarımdan biri.",
    ozellikler: [
      ["Yapı", "Hareketli köprü (gantry)"],
      ["Eksen", "3 (X, Y, Z)"],
      ["Tahrik", "4 servo motor, vidalı mil"],
      ["Kılavuz", "Lineer ray ve araba"],
      ["Tabla", "Delik ızgaralı bağlama tablası"],
      ["Uygulamalar", "Silikon uygulama, CNC işleme, pantograf, lazer"],
    ],
    muhendislik: [
      { baslik: "Sistem nasıl çalışır?", metin: "1) Y ekseni: Köprü, tablanın iki yanındaki lineer raylar üzerinde ileri geri hareket eder. 2) X ekseni: Kızak, köprü üzerindeki iki ray boyunca sağa sola gider. 3) Z ekseni: Kafa plakası, kızak üzerinde aşağı yukarı hareket eder. 4) Üç eksen birlikte çalıştığında kafa, çalışma alanı içindeki her noktaya programlanan yolu izleyerek ulaşır. Uç ekipman kafa plakasına bağlanır." },
      { baslik: "Vidalı mil ve lineer ray", metin: "Her eksende servo motor, kaplin üzerinden vidalı mili döndürür; mil üzerindeki somun bu dönüşü doğrusal harekete çevirir. Yükü ve momentleri vidalı mil değil, lineer raylar ve arabalar taşır. Böylece mil yalnızca eksenel itme kuvvetiyle çalışır." },
      { baslik: "3 eksende 4 servo", metin: "Lazer gibi uygulamalar Y ekseninde yüksek hassasiyet ister. Bu yüzden köprüyü taşıyan Y ekseninde, iki yanda birer tane olmak üzere 2 servo kullandım; X ve Z eksenlerinde birer servo var. Köprü iki taraftan senkron sürüldüğünde bir tarafın geride kalması ve köprünün çaprazlaması önlenir." },
      { baslik: "Tek servolu seçenek", metin: "Yüksek hassasiyet gerektirmeyen işlerde Y ekseni tek servoyla da tasarlanabilir. Böylece sistem 3 servoya iner; tahrik sayısı işin istediği hassasiyete göre belirlenir." },
      { baslik: "Uygulama alanları", metin: "Plastik parçalara silikon uygulama, CNC işleme, pantograf ve lazer. Hepsinde ihtiyaç aynıdır: ucun, programlanan yolu kontrollü hızla izlemesi. Bu yüzden aynı kartezyen yapı, uç ekipman ve işe uygun donanım değiştirilerek kullanılabilir." },
      { baslik: "Delik ızgaralı tabla", metin: "Tabladaki düzenli delikler, farklı fikstürlerin farklı konumlara bağlanmasına izin verir. Yeni bir parça için tezgahı değil, yalnızca fikstürü değiştirmek yeterlidir." },
    ],
    fea: false, // analiz yapılırsa metni buraya yaz
    galeri: [
      "assets/projeler/kartezyen-tezgah/genel-gorunum-v2.jpg",
      "assets/projeler/kartezyen-tezgah/ustten-capraz-v2.jpg",
      "assets/projeler/kartezyen-tezgah/on-cephe-v2.jpg",
      "assets/projeler/kartezyen-tezgah/kafa-yakin-v2.jpg",
      "assets/projeler/kartezyen-tezgah/ray-vida-detay-v2.jpg",
      "assets/projeler/kartezyen-tezgah/arkadan-v2.jpg",
      "assets/projeler/kartezyen-tezgah/cnc-kafa-v2.jpg",
      "assets/projeler/kartezyen-tezgah/lazer-kafa.jpg",
      "assets/projeler/kartezyen-tezgah/silikon-kafa.jpg",
      "assets/projeler/kartezyen-tezgah/cnc-parca.jpg",
      "assets/projeler/kartezyen-tezgah/lazer-parca.jpg",
      "assets/projeler/kartezyen-tezgah/silikon-parca.jpg",
    ],
    video: "",
    videolar: [
      { src: "assets/projeler/kartezyen-tezgah/animasyon.mp4", kapak: "assets/projeler/kartezyen-tezgah/animasyon-poster.jpg", baslik: "Ana sistem: X, Y ve Z eksenlerinin hareketi", genis: true },
    ],
    // Aynı tezgahın farklı uç ekipmanlarla kullanımı; yeni video geldikçe satır ekle
    uygulamalar: [
      { baslik: "CNC işleme", metin: "Z eksenine spindle ve kesici takım bağlanır. İki ucundan sabitlenen blokta önce ortadaki dairesel cep boşaltılır, ardından çevresine iç içe iki kanal işlenir. Kesme kuvvetleri kafayı yana ittiği için burada köprünün ve lineer rayların rijitliği öne çıkar.", src: "assets/projeler/kartezyen-tezgah/uygulama-cnc-v2.mp4", kapak: "assets/projeler/kartezyen-tezgah/cnc-parca.jpg" },
      { baslik: "Lazer kesim", metin: "Z eksenine lazer kafası bağlanır. Kafa önce iki dairesel deliği, ardından parçanın dış konturunu keser; kesilen parça sacdan ayrılır. Kesim çizgisinin kalitesi eksenlerin yolu ne kadar hassas izlediğine bağlıdır; Y eksenindeki iki servo bu tür işler içindir.", src: "assets/projeler/kartezyen-tezgah/uygulama-lazer-v2.mp4", kapak: "assets/projeler/kartezyen-tezgah/lazer-parca.jpg" },
      { baslik: "Silikon uygulama", metin: "Z eksenine silikon kartuşu ve dozaj ucu bağlanır. Uç, önce çerçevenin çevresine kesintisiz bir hat, ardından ortadaki göbeğe bir halka çeker. Silikon hattının her yerde aynı kalınlıkta olması için ucun hızı ve parçaya olan yüksekliği yol boyunca sabit tutulur.", src: "assets/projeler/kartezyen-tezgah/uygulama-silikon-v2.mp4", kapak: "assets/projeler/kartezyen-tezgah/silikon-parca.jpg" },
    ],
    feaGorseller: [],
  },
  {
    slug: "pick-place-tutucu",
    baslik: "180° Pick & Place Ünitesi",
    ozet: "Termoform separatörleri magazinden alıp 180° ters çevirerek konveyöre besleyen, tek lineer eksen ve kam kanalıyla çalışan pick & place ünitesi.",
    etiketler: ["Kam mekanizması", "Lineer ray", "Vakum tutucu", "Mekanizma tasarımı"],
    durum: "Tasarım tamamlandı",
    kapak: "assets/projeler/pick-place-tutucu/kapak.jpg",
    amac: "Termoform separatörleri magazinden tek tek alıp ters çevirerek (180°) konveyöre beslemek. Bu işi, ikinci bir motor veya döner silindir kullanmadan, tek doğrusal hareketle yapmak. Dönüşü taban plakasındaki kam kanalı mekanik olarak üretir; bu da tahrik sayısını, kablolamayı ve kontrol karmaşıklığını azaltır.",
    ozellikler: [
      ["Hareket", "Lineer eksen + kamla 180° dönüş"],
      ["Kılavuz", "Lineer ray ve araba"],
      ["Uygulama", "Termoform separatör besleme"],
      ["Tutucu", "2 adet vakum vantuz, yaylı tutucu"],
      ["Tahrik", "Step motor veya vidalı mil (uygulamaya göre)"],
    ],
    muhendislik: [
      { baslik: "Çalışma döngüsü", metin: "1) Araba magazinin önüne gelir, vantuzlar separatörü vakumla çeker. 2) Araba ilerlerken kam kanalı tutucuyu döndürür. 3) Dönüş tam 180° olunca hareket durur ve vakum kesilerek separatör ters çevrilmiş olarak konveyöre bırakılır. 4) Araba parçadan bir miktar uzaklaşır ve başlangıç konumuna geri döner; döngü tekrar başlar. Animasyonda magazin ve konveyör gösterilmeden yalnızca bu mekanizma ve hareket döngüsü gösteriliyor." },
      { baslik: "Kam kanalıyla dönüş", metin: "Araba ray üzerinde ilerlerken altındaki makara, taban plakasına açılmış S biçimli kam kanalını takip eder. Kanalın yanal sapması makarayı döner üniteye bağlı kol üzerinden çevirir ve tutucu strokun ortasında 180° döner. Dönüş tamamen konuma bağlı olduğu için ayrı bir sensör veya senkronizasyon gerekmez." },
      { baslik: "Kam profili", metin: "Kanal; düz giriş, yumuşak geçiş eğrisi ve düz çıkış bölümlerinden oluşur. Geçiş eğrisi, dönüşün ivmesini sınırlayacak ve makaranın kanalda sıkışmasını önleyecek şekilde basınç açısı gözetilerek çizildi." },
      { baslik: "Yaylı vantuz tutucular", metin: "Vantuzlar yaylı tutucularla bağlandı. Termoform separatörler ince ve esnek olduğu için yay, magazindeki yükseklik farklarını ve küçük konum hatalarını tolere eder; vantuz parçaya ezmeden ve düzgün oturur. İki vantuz, separatörün alma ve bırakma sırasında dönmesini önler." },
      { baslik: "Yapı", metin: "Taban plakası, uç stoperleri ve araba bağlantı plakası talaşlı imalata uygun, standart cıvatalarla montajlanan parçalardan oluşur. Ray ve araba hazır katalog ürünüdür." },
    ],
    fea: false, // hafif yüklü mekanizma: FEA bölümü gösterilmiyor
    galeri: ["assets/projeler/pick-place-tutucu/render-1.jpg"],
    video: "",
    videolar: [
      { src: "assets/projeler/pick-place-tutucu/uygulama-dikey-bant.mp4", kapak: "assets/projeler/pick-place-tutucu/uygulama-dikey-bant-poster.jpg", baslik: "Temsili uygulama: dikey montajda termoform kabı alıp ters çevirerek bantlı konveyöre besleme", genis: true },
      { src: "assets/projeler/pick-place-tutucu/animasyon.mp4", kapak: "assets/projeler/pick-place-tutucu/animasyon-poster.jpg", baslik: "Mekanizma: kam kanalıyla 180° dönüş" },
      { src: "assets/projeler/pick-place-tutucu/animasyon-parcali.mp4", kapak: "assets/projeler/pick-place-tutucu/animasyon-parcali-poster.jpg", baslik: "Parçayla: alma, ters çevirme ve bırakma" },
    ],
    feaGorseller: [],
  },
  {
    slug: "mobil-robot",
    baslik: "Mobil Robot Şasesi",
    ozet: "Diferansiyel sürüşlü, süspansiyonlu, sensör ve batarya yerleşimi düşünülmüş otonom mobil robot platformu.",
    etiketler: ["Diferansiyel sürüş", "Süspansiyon", "Motor seçimi", "FEA"],
    durum: "Tasarım aşamasında",
    kapak: "",
    amac: "Depo / iç mekan otonom robotları için yük taşıyabilen, bakımı kolay ve modüler bir şase platformu oluşturmak.",
    ozellikler: [
      ["Sürüş tipi", "Diferansiyel"],
      ["Taşıma kapasitesi", "— kg"],
      ["Maks. hız", "— m/s"],
      ["Batarya", "—"],
      ["Sensörler", "LiDAR / IMU / enkoder"],
    ],
    muhendislik: [
      { baslik: "Motor seçimi", metin: "Rampa çıkışı, ivmelenme ve yuvarlanma direncine göre tork-hız hesabı. (Eklenecek.)" },
      { baslik: "Ağırlık merkezi", metin: "Batarya ve yük yerleşiminin devrilme kararlılığına etkisi. (Eklenecek.)" },
      { baslik: "Süspansiyon", metin: "Zemin düzensizliklerinde tekerleklerin temasını koruma. (Eklenecek.)" },
    ],
    fea: "Şase plakasının yük ve darbe altındaki analizi. (Eklenecek.)",
    galeri: [],
    video: "",
    feaGorseller: [],
  },
];
