// Ek hesaplayıcılar: mil, kayış/dişli, pnömatik silindir, motor-redüktör, kiriş sehimi.
// Her hesap aşağıdaki listede tanımlanır; form ve sekme otomatik oluşturulur.
// Alan: [id, etiket, varsayılan değer] veya seçim kutusu için [id, etiket, [[değer, yazı], ...]]
{
  const fmt = (x, d = 1) =>
    Number.isFinite(x) ? x.toLocaleString("tr-TR", { maximumFractionDigits: d, minimumFractionDigits: 0 }) : "—";
  const row = (k, v, cls = "") => `<div class="out-row ${cls}"><span>${k}</span><b>${v}</b></div>`;
  const badge = (ok, okTxt, badTxt) => `<div class="verdict ${ok ? "ok" : "bad"}">${ok ? okTxt : badTxt}</div>`;
  const note = (t) => `<p class="calc-note">${t}</p>`;
  const PI = Math.PI;

  const HESAPLAR = [
    // ================= MİL =================
    {
      id: "mil",
      tab: "Mil hesabı",
      baslik: "Mil hesabı (statik + yorulma)",
      aciklama: "Eğilme ve burulma altındaki mil için statik dayanım (von Mises) ve yorulma (DE-Goodman) çapı, sehim ve burulma açısı.",
      alanlar: [
        ["tip", "Yükleme tipi", [["orta", "İki yatak, yük ortada"], ["ara", "İki yatak, yük a mesafesinde"], ["konsol", "Konsol (yük uçta)"]]],
        ["f", "Radyal yük F [N]", 3000],
        ["l", "Yataklar arası / konsol boyu L [mm]", 300],
        ["a", "Yükün sol yatağa mesafesi a [mm] (sadece 'a mesafesinde')", 100],
        ["t", "İletilen tork T [N·m]", 120],
        ["rm", "Çekme dayanımı R<sub>m</sub> [MPa]", 650],
        ["re", "Akma dayanımı R<sub>e</sub> [MPa]", 430],
        ["kf", "Çentik faktörü K<sub>f</sub> (düz 1 · kademe ≈1,7 · kama yuvası ≈2,2)", 2.2],
        ["yz", "Yüzey", [["isl", "Talaşlı işlenmiş"], ["tas", "Taşlanmış"], ["had", "Sıcak haddelenmiş"]]],
        ["sf", "Güvenlik katsayısı", 2],
        ["d", "Seçilen mil çapı d [mm]", 35],
        ["e", "Elastisite modülü E [GPa]", 210],
      ],
      formuller: [
        "Eğilme momenti: orta M = F·L/4 · a mesafesinde M = F·a·(L−a)/L · konsol M = F·L",
        "Statik (von Mises): d<sub>st</sub> = ∛(32·SF·√(M² + 0,75·T²) / (π·R<sub>e</sub>))",
        "Yorulma dayanımı: S<sub>e</sub> = k<sub>a</sub> · k<sub>b</sub> · 0,5 · R<sub>m</sub>; &nbsp; k<sub>a</sub> = a·R<sub>m</sub><sup>b</sup> (işlenmiş 4,51 / −0,265, taşlanmış 1,58 / −0,085, haddelenmiş 57,7 / −0,718); &nbsp; k<sub>b</sub> = 1,24·d<sup>−0,107</sup> (d ≤ 51) veya 1,51·d<sup>−0,157</sup>",
        "DE-Goodman (dönen eğilme + sabit tork): d<sub>yor</sub> = ∛( 16·SF/π · ( 2·K<sub>f</sub>·M / S<sub>e</sub> + √3·K<sub>f</sub>·T / R<sub>m</sub> ) )",
        "Sehim: orta F·L³/(48EI) · a mesafesinde F·a²·b²/(3EIL) · konsol F·L³/(3EI), &nbsp; I = π·d⁴/64",
        "Burulma açısı: θ = T·L / (G·J), &nbsp; J = π·d⁴/32, &nbsp; G = E/2,6",
      ],
      hesap(v) {
        const L = v.l, a = Math.min(Math.max(v.a, 0), L), b = L - a;
        const Mnmm = v.tip === "konsol" ? v.f * L : v.tip === "ara" ? (v.f * a * b) / L : (v.f * L) / 4;
        const M = Mnmm / 1000, T = v.t;
        const Tnmm = T * 1000;
        const Meq = Math.sqrt(M * M + 0.75 * T * T);
        const dst = Math.cbrt((32 * v.sf * Meq * 1000) / (PI * v.re));
        const ka = { isl: 4.51 * v.rm ** -0.265, tas: 1.58 * v.rm ** -0.085, had: 57.7 * v.rm ** -0.718 }[v.yz];
        const kb = (d) => (d <= 51 ? 1.24 * d ** -0.107 : 1.51 * d ** -0.157);
        const Se0 = 0.5 * Math.min(v.rm, 1400);
        const dyorHesap = (d) => Math.cbrt(((16 * v.sf) / PI) * ((2 * v.kf * Mnmm) / (ka * kb(d) * Se0) + (Math.sqrt(3) * v.kf * Tnmm) / v.rm));
        let dyor = 20;
        for (let i = 0; i < 30; i++) dyor = dyorHesap(Math.max(dyor, 3));
        const Se = ka * kb(v.d) * Se0;
        const nYor = 1 / ((16 / (PI * v.d ** 3)) * ((2 * v.kf * Mnmm) / Se + (Math.sqrt(3) * v.kf * Tnmm) / v.rm));
        const sig = (32 * Meq * 1000) / (PI * v.d ** 3);
        const nSt = v.re / sig;
        const dmin = Math.max(dst, dyor);
        const E = v.e * 1000, G = E / 2.6;
        const I = (PI * v.d ** 4) / 64, J = (PI * v.d ** 4) / 32;
        const sehim = v.tip === "konsol" ? (v.f * L ** 3) / (3 * E * I) : v.tip === "ara" ? (v.f * a * a * b * b) / (3 * E * I * L) : (v.f * L ** 3) / (48 * E * I);
        const teta = ((Tnmm * L) / (G * J)) * (180 / PI);
        const ok = v.d >= dmin;
        return `
          ${badge(ok, "Seçilen çap yeterli", "Seçilen çap yetersiz, en az " + fmt(dmin, 1) + " mm olmalı")}
          ${row("Gereken minimum çap", fmt(dmin, 1) + " mm (" + (dyor >= dst ? "yorulma" : "statik") + " belirleyici)", "hl big")}
          ${row("Statik dayanıma göre d<sub>st</sub>", fmt(dst, 1) + " mm")}
          ${row("Yorulmaya göre d<sub>yor</sub>", fmt(dyor, 1) + " mm")}
          ${row("Eğilme momenti M", fmt(M, 1) + " N·m")}
          ${row("Düzeltilmiş yorulma dayanımı S<sub>e</sub>", fmt(Se, 0) + " MPa (k<sub>a</sub> = " + fmt(ka, 2) + ", k<sub>b</sub> = " + fmt(kb(v.d), 2) + ")")}
          ${row("Seçilen çapta statik güvenlik", fmt(nSt, 2), nSt < v.sf ? "warn" : "")}
          ${row("Seçilen çapta yorulma güvenliği", fmt(nYor, 2), nYor < v.sf ? "warn" : "")}
          ${row("Yük noktasında sehim δ", fmt(sehim, 3) + " mm", sehim > 0.13 ? "warn" : "")}
          ${row("Burulma açısı θ", fmt(teta, 3) + "°")}
          ${note("Dönen milde eğilme gerilmesi her turda yön değiştirir; bu yüzden çoğu zaman yorulma belirleyicidir. K<sub>f</sub> değerini en kritik kesite (kama yuvası, kademe, segman kanalı) göre girin ve hesabı o kesitteki moment için tekrarlayın. Dişli taşıyan millerde tipik sehim sınırı 0,01–0,13 mm'dir.")}`;
      },
    },

    // ================= KAYIŞ / DİŞLİ =================
    {
      id: "kay",
      tab: "Kayış ve dişli",
      baslik: "Kayış-kasnak ve dişli çevrimi",
      aciklama: "Kayış boyu, sarım açısı, kayış hızı ve kuvveti ile düz dişli çifti için çevrim oranı ve eksen mesafesi.",
      alanlar: [
        ["d1", "Küçük kasnak çapı d<sub>1</sub> [mm]", 80],
        ["d2", "Büyük kasnak çapı d<sub>2</sub> [mm]", 200],
        ["c", "Eksen mesafesi C [mm]", 450],
        ["n1", "Giriş devri n<sub>1</sub> [d/dk]", 1450],
        ["p", "İletilen güç P [kW]", 3],
        ["z1", "Pinyon diş sayısı z<sub>1</sub>", 20],
        ["z2", "Çark diş sayısı z<sub>2</sub>", 60],
        ["m", "Modül m [mm]", 2],
      ],
      formuller: [
        "Çevrim oranı: i = d<sub>2</sub> / d<sub>1</sub>, &nbsp; n<sub>2</sub> = n<sub>1</sub> / i",
        "Kayış boyu: L = 2C + π(d<sub>1</sub> + d<sub>2</sub>)/2 + (d<sub>2</sub> − d<sub>1</sub>)² / (4C)",
        "Küçük kasnak sarım açısı: β = 180° − 2 · asin((d<sub>2</sub> − d<sub>1</sub>) / (2C))",
        "Kayış hızı: v = π · d<sub>1</sub> · n<sub>1</sub> / 60000, &nbsp; Çevre kuvveti: F<sub>e</sub> = P / v",
        "Dişli: i = z<sub>2</sub> / z<sub>1</sub>, &nbsp; d = m · z, &nbsp; a = m · (z<sub>1</sub> + z<sub>2</sub>) / 2",
      ],
      hesap(v) {
        const i = v.d2 / v.d1;
        const n2 = v.n1 / i;
        const L = 2 * v.c + (PI * (v.d1 + v.d2)) / 2 + (v.d2 - v.d1) ** 2 / (4 * v.c);
        const beta = 180 - 2 * Math.asin((v.d2 - v.d1) / (2 * v.c)) * (180 / PI);
        const hiz = (PI * v.d1 * v.n1) / 60000;
        const Fe = (v.p * 1000) / hiz;
        const T1 = (v.p * 1000) / ((2 * PI * v.n1) / 60);
        const T2 = T1 * i;
        const ig = v.z2 / v.z1;
        const a = (v.m * (v.z1 + v.z2)) / 2;
        return `
          <h4 class="out-sub">Kayış-kasnak</h4>
          ${row("Çevrim oranı i", fmt(i, 2) + " : 1", "hl")}
          ${row("Çıkış devri n<sub>2</sub>", fmt(n2, 0) + " d/dk")}
          ${row("Gerekli kayış boyu L", fmt(L, 0) + " mm", "hl")}
          ${row("Küçük kasnak sarım açısı", fmt(beta, 1) + "°", beta < 120 ? "warn" : "")}
          ${row("Kayış hızı v", fmt(hiz, 2) + " m/s", hiz > 30 ? "warn" : "")}
          ${row("Çevre kuvveti F<sub>e</sub>", fmt(Fe, 0) + " N")}
          ${row("Giriş / çıkış torku", fmt(T1, 1) + " / " + fmt(T2, 1) + " N·m")}
          ${note("Kayış boyunu katalogdaki en yakın standart boya yuvarlayıp eksen mesafesini yeniden ayarlayın. Sarım açısı 120°'nin altındaysa kayış kayabilir.")}
          <h4 class="out-sub">Düz dişli çifti</h4>
          ${row("Çevrim oranı i", fmt(ig, 2) + " : 1", "hl")}
          ${row("Bölüm dairesi çapları", fmt(v.m * v.z1, 1) + " / " + fmt(v.m * v.z2, 1) + " mm")}
          ${row("Eksen mesafesi a", fmt(a, 1) + " mm")}
          ${row("Dış çaplar", fmt(v.m * (v.z1 + 2), 1) + " / " + fmt(v.m * (v.z2 + 2), 1) + " mm")}
          ${v.z1 < 17 ? note("Pinyon diş sayısı 17'nin altında: profil kaydırma yapılmazsa alttan kesilme (undercut) olur.") : ""}`;
      },
    },

    // ================= PNÖMATİK =================
    {
      id: "pn",
      tab: "Pnömatik silindir",
      baslik: "Pnömatik silindir",
      aciklama: "Çift etkili silindirde itme/çekme kuvveti, gereken piston çapı ve hava tüketimi.",
      alanlar: [
        ["dp", "Piston çapı D [mm]", 50],
        ["dr", "Mil çapı d [mm]", 20],
        ["p", "Çalışma basıncı p [bar]", 6],
        ["s", "Strok s [mm]", 200],
        ["n", "Çevrim sayısı [çevrim/dk]", 20],
        ["eta", "Yük oranı η (sürtünme payı)", 0.7],
        ["f", "Gerekli kuvvet F [N]", 800],
      ],
      formuller: [
        "İtme kuvveti: F<sub>itme</sub> = p · π · D² / 4 · η",
        "Çekme kuvveti: F<sub>çekme</sub> = p · π · (D² − d²) / 4 · η",
        "Gereken piston çapı: D<sub>min</sub> = √(4 · F / (π · p · η))",
        "Serbest hava tüketimi: Q = (A<sub>itme</sub> + A<sub>çekme</sub>) · s · n · (p + 1,013) / 1,013",
        "(p bar → N/mm² için × 0,1)",
      ],
      hesap(v) {
        const pm = v.p * 0.1; // N/mm²
        const A1 = (PI * v.dp ** 2) / 4, A2 = (PI * (v.dp ** 2 - v.dr ** 2)) / 4;
        const Fi = pm * A1 * v.eta, Fc = pm * A2 * v.eta;
        const Dmin = Math.sqrt((4 * v.f) / (PI * pm * v.eta));
        const Q = ((A1 + A2) * v.s * v.n * ((v.p + 1.013) / 1.013)) / 1e6; // L/dk
        const std = [12, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320];
        const oneri = std.find((x) => x >= Dmin);
        const ok = Fi >= v.f;
        return `
          ${badge(ok, "Silindir gerekli kuvveti sağlıyor", "Silindir yetersiz, en az Ø" + (oneri || "—") + " seçin")}
          ${row("İtme kuvveti", fmt(Fi, 0) + " N", "hl big")}
          ${row("Çekme kuvveti", fmt(Fc, 0) + " N")}
          ${row("Gereken min. piston çapı", fmt(Dmin, 1) + " mm")}
          ${row("Önerilen standart çap (ISO)", oneri ? "Ø" + oneri + " mm" : "—", "hl")}
          ${row("Hava tüketimi", fmt(Q, 1) + " NL/dk")}
          ${row("Hava tüketimi (saatlik)", fmt((Q * 60) / 1000, 2) + " Nm³/saat")}
          ${note("Yatay hareketlerde η ≈ 0,7, dikey kaldırmada ve hızlı hareketlerde η ≈ 0,5 alın. Kompresör seçerken hortum ve valf hacimleri için %20–30 pay ekleyin.")}`;
      },
    },

    // ================= MOTOR + REDÜKTÖR =================
    {
      id: "mot",
      tab: "Motor ve redüktör",
      baslik: "Motor ve redüktör seçimi",
      aciklama: "Döner bir yük için motor tarafına indirgenmiş tork, atalet oranı, gereken güç ve optimum redüksiyon oranı.",
      alanlar: [
        ["jl", "Yük ataleti J<sub>yük</sub> [kg·cm²]", 2500],
        ["tl", "Yük torku T<sub>yük</sub> [N·m]", 15],
        ["nl", "Yük devri n<sub>yük</sub> [d/dk]", 60],
        ["ta", "Hızlanma süresi t<sub>a</sub> [s]", 0.2],
        ["i", "Redüksiyon oranı i", 30],
        ["eta", "Redüktör verimi η", 0.9],
        ["jm", "Motor rotor ataleti J<sub>m</sub> [kg·cm²]", 1.2],
        ["jg", "Redüktör ataleti J<sub>red</sub> [kg·cm²]", 0.3],
        ["sf", "Güvenlik katsayısı", 1.5],
      ],
      formuller: [
        "Motor devri: n<sub>m</sub> = n<sub>yük</sub> · i",
        "Motora indirgenmiş yük torku: T<sub>ind</sub> = T<sub>yük</sub> / (i · η)",
        "Motora indirgenmiş atalet: J<sub>ind</sub> = J<sub>yük</sub> / i²",
        "Hızlanma torku: T<sub>ivme</sub> = (J<sub>m</sub> + J<sub>red</sub> + J<sub>ind</sub> / η) · 2π · n<sub>m</sub> / (60 · t<sub>a</sub>)",
        "Tepe tork: T<sub>tepe</sub> = (T<sub>ind</sub> + T<sub>ivme</sub>) · SF, &nbsp; Atalet oranı: J<sub>ind</sub> / J<sub>m</sub>",
        "Optimum oran (min. hızlanma torku): i<sub>opt</sub> = √(J<sub>yük</sub> / J<sub>m</sub>)",
      ],
      hesap(v) {
        const k = 1e-4; // kg·cm² → kg·m²
        const nm = v.nl * v.i;
        const Tind = v.tl / (v.i * v.eta);
        const Jind = (v.jl * k) / v.i ** 2;
        const alfa = (2 * PI * nm) / (60 * v.ta);
        const Tivme = (v.jm * k + v.jg * k + Jind / v.eta) * alfa;
        const Ttepe = (Tind + Tivme) * v.sf;
        const oran = Jind / (v.jm * k);
        const P = (v.tl * ((2 * PI * v.nl) / 60)) / v.eta / 1000;
        const iopt = Math.sqrt(v.jl / v.jm);
        const Tcikis = v.tl * v.sf;
        return `
          ${row("Gereken motor tepe torku", fmt(Ttepe, 2) + " N·m", "hl big")}
          ${row("Sürekli tork (motor tarafı)", fmt(Tind * v.sf, 2) + " N·m")}
          ${row("Motor devri", fmt(nm, 0) + " d/dk", nm > 3000 ? "warn" : "")}
          ${row("Gereken mil gücü", fmt(P, 2) + " kW")}
          ${row("Hızlanma torku", fmt(Tivme, 2) + " N·m")}
          ${row("Atalet oranı (yük / rotor)", fmt(oran, 1) + " : 1", oran > 10 ? "warn" : "")}
          ${row("Optimum redüksiyon oranı", fmt(iopt, 1))}
          ${row("Redüktör çıkış torku (× SF)", fmt(Tcikis, 1) + " N·m")}
          ${note("Servo sistemlerde atalet oranı 10:1'in altında tutulursa ayar kolaylaşır. Motor devri 3000 d/dk üstündeyse redüksiyonu düşürün; redüktörün nominal çıkış torkunun hesaplanan değerden büyük olduğunu kontrol edin.")}`;
      },
    },

    // ================= PRES GEÇME =================
    {
      id: "pres",
      tab: "Pres geçme",
      baslik: "Pres (sıkı) geçme",
      aciklama: "Mil-göbek pres geçmesinde yüzey basıncı, aktarılabilen tork ve eksenel kuvvet, göbek gerilmesi ve sıcak geçme sıcaklığı.",
      alanlar: [
        ["dg", "Geçme çapı D [mm]", 30],
        ["da", "Göbek dış çapı D<sub>A</sub> [mm]", 60],
        ["di", "Mil iç çapı D<sub>I</sub> [mm] (dolu mil 0)", 0],
        ["l", "Geçme boyu L [mm]", 40],
        ["umin", "En küçük sıkılık U<sub>min</sub> [µm]", 14],
        ["umax", "En büyük sıkılık U<sub>max</sub> [µm]", 48],
        ["rz", "Yüzey pürüzlülüğü R<sub>z</sub> (mil = göbek) [µm]", 4],
        ["mal", "Göbek malzemesi", [["0", "Çelik (E 210 GPa)"], ["1", "Alüminyum (E 70 GPa)"], ["2", "Dökme demir (E 110 GPa)"]]],
        ["re", "Göbek akma dayanımı R<sub>e</sub> [MPa]", 355],
        ["mu", "Sürtünme katsayısı μ (kuru çelik ≈ 0,12–0,15)", 0.12],
      ],
      formuller: [
        "Etkin sıkılık: U<sub>e</sub> = U − 0,8·(R<sub>zi</sub> + R<sub>za</sub>) &nbsp; (DIN 7190, yüzey düzleşmesi)",
        "Yüzey basıncı: p = U<sub>e</sub> / ( D · [ (1/E<sub>A</sub>)·((1 + Q<sub>A</sub>²)/(1 − Q<sub>A</sub>²) + ν<sub>A</sub>) + (1/E<sub>I</sub>)·((1 + Q<sub>I</sub>²)/(1 − Q<sub>I</sub>²) − ν<sub>I</sub>) ] ), &nbsp; Q<sub>A</sub> = D/D<sub>A</sub>, Q<sub>I</sub> = D<sub>I</sub>/D",
        "Eksenel kuvvet: F = p · π · D · L · μ, &nbsp; Tork: T = F · D / 2",
        "Göbek iç yüzey gerilmesi (von Mises): σ<sub>t</sub> = p·(1 + Q<sub>A</sub>²)/(1 − Q<sub>A</sub>²), σ<sub>r</sub> = −p",
        "Sıcak geçme: ΔT = (U<sub>max</sub> + 0,001·D) / (α · D)",
      ],
      hesap(v) {
        const EA = [210000, 70000, 110000][v.mal], nuA = [0.3, 0.33, 0.26][v.mal], alfa = [11.5e-6, 23e-6, 10.5e-6][v.mal];
        const EI = 210000, nuI = 0.3;
        const QA = v.dg / v.da, QI = v.di / v.dg;
        const k = v.dg * ((1 / EA) * ((1 + QA * QA) / (1 - QA * QA) + nuA) + (1 / EI) * ((1 + QI * QI) / (1 - QI * QI) - nuI));
        const kayip = 0.8 * 2 * v.rz;
        const p = (u) => Math.max(u - kayip, 0) / 1000 / k;
        const pmin = p(v.umin), pmax = p(v.umax);
        const F = (pp) => pp * PI * v.dg * v.l * v.mu;
        const T = (pp) => (F(pp) * v.dg) / 2 / 1000;
        const st = pmax * (1 + QA * QA) / (1 - QA * QA), sr = -pmax;
        const svm = Math.sqrt(st * st + sr * sr - st * sr);
        const dT = (v.umax / 1000 + 0.001 * v.dg) / (alfa * v.dg);
        const ok = svm <= v.re && pmin > 0;
        return `
          ${badge(ok, "Geçme uygun", pmin <= 0 ? "En küçük sıkılık yüzey düzleşmesiyle kayboluyor" : "Göbek en büyük sıkılıkta akmaya giriyor: göbeği kalınlaştırın veya sıkılığı azaltın")}
          ${row("Aktarılabilen tork (en küçük sıkılıkta)", fmt(T(pmin), 0) + " N·m", "hl big")}
          ${row("Eksenel tutma / presleme kuvveti", fmt(F(pmin) / 1000, 1) + " – " + fmt(F(pmax) / 1000, 1) + " kN")}
          ${row("Yüzey basıncı p", fmt(pmin, 1) + " – " + fmt(pmax, 1) + " MPa")}
          ${row("Yüzey düzleşme kaybı", fmt(kayip, 1) + " µm")}
          ${row("Göbek gerilmesi (en büyük sıkılık)", fmt(svm, 0) + " MPa / R<sub>e</sub> " + fmt(v.re, 0), svm > v.re ? "warn" : "")}
          ${row("Sıcak geçme için göbek ısıtma ΔT", fmt(dT, 0) + " °C")}
          ${note("Sıkılığı <a href=\"tablolar.html#tolerans\">tolerans tablosundan</a> hesaplayın: U<sub>min</sub> = mil alt sapması − delik üst sapması, U<sub>max</sub> = mil üst sapması − delik alt sapması. Örnek Ø30 H7/s6: H7 +21/0, s6 +48/+35 → U<sub>min</sub> = 14 µm, U<sub>max</sub> = 48 µm. Mil malzemesi çelik kabul edilmiştir. Presle takmada tutma kuvveti sıcak geçmeye göre %20–30 düşük çıkabilir.")}`;
      },
    },

    // ================= YAY =================
    {
      id: "yay",
      tab: "Basma yayı",
      baslik: "Helisel basma yayı",
      aciklama: "Yay sabiti, çökme, kayma gerilmesi (Wahl düzeltmeli) ve blok boyu kontrolü.",
      alanlar: [
        ["d", "Tel çapı d [mm]", 2],
        ["dm", "Ortalama sarım çapı D [mm]", 16],
        ["n", "Aktif sarım sayısı n", 8],
        ["l0", "Serbest boy L<sub>0</sub> [mm]", 50],
        ["f", "Çalışma yükü F [N]", 80],
        ["g", "Malzeme", [["81500", "Yay çeliği EN 10270-1 (G 81,5 GPa)"], ["70000", "Paslanmaz EN 10270-3 (G 70 GPa)"]]],
      ],
      formuller: [
        "Yay sabiti: k = G · d⁴ / (8 · D³ · n), &nbsp; Çökme: s = F / k",
        "Yay indeksi: C = D / d (tercihen 4–12), &nbsp; Wahl faktörü: K<sub>W</sub> = (4C − 1)/(4C − 4) + 0,615/C",
        "Kayma gerilmesi: τ = K<sub>W</sub> · 8 · F · D / (π · d³)",
        "Tel çekme dayanımı (yaklaşık): R<sub>m</sub> ≈ 2100 · d<sup>−0,19</sup> MPa (paslanmazda × 0,85), &nbsp; izin verilen τ ≈ 0,45 · R<sub>m</sub>",
        "Blok boyu (uçlar kapalı-taşlanmış): L<sub>c</sub> = (n + 2) · d",
      ],
      hesap(v) {
        const k = (v.g * v.d ** 4) / (8 * v.dm ** 3 * v.n);
        const s = v.f / k;
        const C = v.dm / v.d;
        const KW = (4 * C - 1) / (4 * C - 4) + 0.615 / C;
        const tau = (KW * 8 * v.f * v.dm) / (PI * v.d ** 3);
        const Rm = 2100 * v.d ** -0.19 * (v.g === 70000 ? 0.85 : 1);
        const tIzin = 0.45 * Rm;
        const Lc = (v.n + 2) * v.d;
        const Lw = v.l0 - s;
        const sMax = v.l0 - Lc;
        const Fblok = k * sMax;
        const tauBlok = (KW * 8 * Fblok * v.dm) / (PI * v.d ** 3);
        const ok = tau <= tIzin && Lw > Lc * 1.1;
        return `
          ${badge(ok, "Yay uygun", Lw <= Lc * 1.1 ? "Yay bloğa çok yaklaşıyor: serbest boyu veya sarım sayısını artırın" : "Kayma gerilmesi izin verilen değeri aşıyor: tel çapını büyütün")}
          ${row("Yay sabiti k", fmt(k, 2) + " N/mm", "hl big")}
          ${row("Yük altında çökme s", fmt(s, 2) + " mm")}
          ${row("Çalışma boyu L<sub>0</sub> − s", fmt(Lw, 1) + " mm")}
          ${row("Blok boyu L<sub>c</sub>", fmt(Lc, 1) + " mm")}
          ${row("Kayma gerilmesi τ / izin", fmt(tau, 0) + " / " + fmt(tIzin, 0) + " MPa", tau > tIzin ? "warn" : "")}
          ${row("Blokta kayma gerilmesi", fmt(tauBlok, 0) + " MPa", tauBlok > 0.56 * Rm ? "warn" : "")}
          ${row("Yay indeksi C", fmt(C, 1), C < 4 || C > 12 ? "warn" : "")}
          ${row("Burkulma oranı L<sub>0</sub>/D", fmt(v.l0 / v.dm, 1), v.l0 / v.dm > 4 ? "warn" : "")}
          ${note("L<sub>0</sub>/D oranı 4'ü geçerse yay burkulabilir; kılavuz mil veya burç kullanın. Blokta gerilme 0,56·R<sub>m</sub>'yi aşmazsa yay bloğa basılsa da kalıcı çökme yapmaz. Değişken yüklü yaylarda yorulma ayrıca kontrol edilmelidir.")}`;
      },
    },

    // ================= HİDROLİK SİLİNDİR =================
    {
      id: "hid",
      tab: "Hidrolik silindir",
      baslik: "Hidrolik silindir",
      aciklama: "Basınç ve debiye göre kuvvet, hız ve strok süresi ile pistonun burkulma kontrolü.",
      alanlar: [
        ["d", "Piston çapı D [mm]", 63],
        ["dr", "Kol (rod) çapı d [mm]", 36],
        ["p", "Çalışma basıncı p [bar]", 160],
        ["q", "Pompa debisi Q [L/dk]", 20],
        ["s", "Strok [mm]", 500],
        ["bag", "Bağlantı tipi (burkulma)", [["2", "Bir ucu ankastre, diğeri serbest (K = 2)"], ["1", "İki ucu mafsallı (K = 1)", 1], ["0.7", "Ankastre – mafsallı (K = 0,7)"], ["0.5", "İki ucu ankastre (K = 0,5)"]]],
        ["lb", "Burkulma boyu (kapalı boy + strok) L [mm]", 900],
        ["eta", "Mekanik verim", 0.95],
      ],
      formuller: [
        "Alanlar: A<sub>1</sub> = π·D²/4, &nbsp; A<sub>2</sub> = π·(D² − d²)/4",
        "Kuvvet: F = p · A · η &nbsp; (p [bar] × 0,1 = N/mm²)",
        "Hız: v = Q / A, &nbsp; Strok süresi: t = s / v",
        "Burkulma (Euler): F<sub>kr</sub> = π² · E · I / (K · L)², &nbsp; I = π·d⁴/64, izin verilen F<sub>kr</sub> / 3,5",
      ],
      hesap(v) {
        const A1 = (PI * v.d ** 2) / 4, A2 = (PI * (v.d ** 2 - v.dr ** 2)) / 4;
        const pm = v.p * 0.1;
        const Fi = pm * A1 * v.eta, Fc = pm * A2 * v.eta;
        const Qmm = (v.q * 1e6) / 60; // mm³/s
        const vi = Qmm / A1, vc = Qmm / A2;
        const I = (PI * v.dr ** 4) / 64;
        const Fkr = (PI ** 2 * 210000 * I) / (v.bag * v.lb) ** 2;
        const S = Fkr / Fi;
        const ok = S >= 3.5;
        return `
          ${badge(ok, "Kol burkulmaya karşı güvenli", "Kol tam basınçta burkulabilir: kol çapını büyütün veya bağlantıyı değiştirin")}
          ${row("İtme kuvveti", fmt(Fi / 1000, 1) + " kN", "hl big")}
          ${row("Çekme kuvveti", fmt(Fc / 1000, 1) + " kN")}
          ${row("Çıkış hızı / dönüş hızı", fmt(vi, 0) + " / " + fmt(vc, 0) + " mm/s")}
          ${row("Strok süresi çıkış / dönüş", fmt(v.s / vi, 2) + " / " + fmt(v.s / vc, 2) + " s")}
          ${row("Alan oranı φ = A<sub>1</sub>/A<sub>2</sub>", fmt(A1 / A2, 2))}
          ${row("Burkulma güvenliği", fmt(S, 1), S < 3.5 ? "warn" : "")}
          ${note("Dönüşte pistonun arkasından çıkan debi φ kat fazladır; dönüş hattı ve valf boyutlarını buna göre seçin. Silindir hızları genellikle 0,5 m/s altında tutulur; daha yüksek hızlarda yastıklama gerekir.")}`;
      },
    },
  ];

  // ---------- DOM oluşturma ----------
  const tabBar = document.querySelector(".calc-tabs");
  const kesimTab = tabBar.querySelector('[data-tab="kesim"]');
  const main = document.querySelector(".calc-wrap");

  const alanHtml = (h, [id, etiket, deger]) => {
    const fid = `${h.id}-${id}`;
    if (Array.isArray(deger))
      return `<label><span>${etiket}</span><select id="${fid}">${deger.map(([v, t, sec]) => `<option value="${v}"${sec ? " selected" : ""}>${t}</option>`).join("")}</select></label>`;
    return `<label><span>${etiket}</span><input id="${fid}" type="number" value="${deger}" step="any" /></label>`;
  };

  HESAPLAR.forEach((h) => {
    const btn = document.createElement("button");
    btn.className = "calc-tab";
    btn.dataset.tab = h.id;
    btn.textContent = h.tab;
    tabBar.insertBefore(btn, kesimTab);

    const sec = document.createElement("section");
    sec.className = "calc";
    sec.id = "tab-" + h.id;
    sec.hidden = true;
    sec.innerHTML = `
      <div class="calc-grid">
        <form class="calc-form" onsubmit="return false">
          <h2>${h.baslik}</h2>
          <p class="calc-note">${h.aciklama}</p>
          <div class="fields">${h.alanlar.map((a) => alanHtml(h, a)).join("")}</div>
        </form>
        <div class="calc-out"><h3>Sonuç</h3><div id="${h.id}-out"></div></div>
      </div>
      <details class="formula">
        <summary>Kullanılan formüller</summary>
        ${h.formuller.map((f) => `<p>${f}</p>`).join("")}
      </details>`;
    main.appendChild(sec);
  });

  const calistir = (h) => () => {
    const v = {};
    h.alanlar.forEach(([id, , deger]) => {
      const el = document.getElementById(`${h.id}-${id}`);
      v[id] = Array.isArray(deger) && isNaN(parseFloat(el.value)) ? el.value : parseFloat(el.value) || 0;
    });
    document.getElementById(`${h.id}-out`).innerHTML = h.hesap(v);
  };

  window.EK_HESAPLAR = HESAPLAR.map((h) => [h.id + "-", calistir(h)]);
}
