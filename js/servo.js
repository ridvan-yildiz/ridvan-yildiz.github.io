// HCFA servo motor seçimi: mekanizmaya göre hesap + başka markadan muadil bulma. Veriler js/servo-veri.js içinde.
{
  const $ = (id) => document.getElementById(id);
  const g = 9.81, PI = Math.PI, K = 1e-4; // kg·cm² → kg·m²
  const fmt = (x, d = 1) => (Number.isFinite(x) ? x.toLocaleString("tr-TR", { maximumFractionDigits: d }) : "—");
  const guc = (w) => (w >= 1000 ? fmt(w / 1000, 2) + " kW" : fmt(w, 0) + " W");
  const row = (k, v, cls = "") => `<div class="out-row ${cls}"><span>${k}</span><b>${v}</b></div>`;
  const kacis = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Sipariş kodu ve sürücü ----------
  const kod = (m, fren) => {
    const ad = `SV-${m.s}${m.k}`;
    return m.o.length ? `${ad}-${fren ? "B" + m.o[0].slice(1) : m.o[0]}` : ad;
  };
  const suruculer = (m) =>
    [m.y7 && `Y7: HN-Y7□□${m.y7}-S`, m.x5 && `X5: SV-X5□□${m.x5}-A`, m.x2 && `X2E: SV-X2E□${m.x2}-A`,
     m.x3 && `X3E: SV-X3E□${m.x3}-A2`, m.x4 && `X4E: SV-X4E□${m.x4}-AE-00`].filter(Boolean);
  const kunye = (m, fren) => `
    ${row("Nominal / tepe tork", `${fmt(m.Tn, 3)} / ${m.Tp ? fmt(m.Tp, 2) : "—"} N·m`)}
    ${row("Nominal / maks. devir", `${fmt(m.n, 0)} / ${fmt(m.nm, 0)} d/dk`)}
    ${row("Rotor ataleti" + (fren ? " (frenli)" : ""), m.J ? fmt(fren ? m.Jb : m.J, 3) + " kg·cm²" : "—")}
    ${row("Flanş / mil", `□${m.f}${m.m ? " / Ø" + m.m : ""} mm`)}
    ${row("Uyumlu sürücü", suruculer(m).join("<br>"))}
    ${m.x6 ? row("Aynı değerde 23-bit model", `SV-X6${m.k}-${fren ? "B" + m.x6.slice(1) : m.x6}`) : ""}`;

  // ================= 1) MEKANİZMAYA GÖRE SEÇİM =================
  const val = (id) => parseFloat(String($(id).value).replace(",", "."));

  function hareket(v) {
    const ta = v.t * v.ivme, tc = v.t - 2 * ta;
    const hiz = v.s / (v.t - ta), a = hiz / ta;
    const r = v.mek === "vida" ? v.ph / (2 * PI) : v.d / 2; // 1 rad çıkış dönüşü başına ilerleme [m]
    const n = ((hiz / r) * v.i * 60) / (2 * PI);
    const Jmil = v.mek === "vida" ? (PI * 7850 * v.lm * v.dm ** 4) / 32 : v.jk * K;
    const Jy = (v.m * r * r + Jmil) / v.i ** 2 + v.jr * K; // motora yansıyan toplam atalet
    const Jdon = Jmil / v.i ** 2 + v.jr * K;               // yalnız dönen kısım (kütle, kuvvette hesaplanıyor)
    const Fg = v.dikey ? v.m * g : 0, Fs = (v.dikey ? 0 : v.mu * v.m * g) + v.fd;
    // Kuvveti motor torkuna çevir: motor işi yaparken verim böler, yük motoru sürerken çarpar
    const T = (F) => ((F * r) / v.i) * (F > 0 ? 1 / v.eta : v.eta);
    const alfa = (a / r) * v.i;
    return { ta, tc, hiz, a, n, Jy, Jdon, Fg, Fs, T, alfa, r };
  }

  // Gidiş + bekleme + dönüş + bekleme çevrimi (dikeyde bir yön yukarı, diğeri aşağı)
  function yukle(v, h, Jm) {
    const f = [];
    for (const yon of [1, -1]) {
      const Fs = h.Fs + yon * h.Fg, ma = v.m * h.a, Td = (Jm * K + h.Jdon) * h.alfa;
      f.push([h.T(Fs + ma) + Td, h.ta, "ivme"], [h.T(Fs), h.tc, "sabit"], [h.T(Fs - ma) - Td, h.ta, "fren"], [h.Fg ? (h.Fg * h.r) / v.i : 0, v.bek, "bekle"]);
    }
    const top = 2 * (v.t + v.bek);
    const rms = Math.sqrt(f.reduce((s, [T, t]) => s + T * T * t, 0) / top);
    const tepeT = Math.max(...f.filter((x) => x[2] !== "bekle").map((x) => Math.abs(x[0])));
    const sabit = Math.max(...f.filter((x) => x[2] === "sabit").map((x) => Math.abs(x[0])));
    const nrms = h.n * Math.sqrt((2 * ((2 * h.ta) / 3 + h.tc)) / top); // yalnız grafikte
    return { rms, tepeT, sabit, nrms };
  }

  function incele(m, v, h) {
    const Jm = v.fren ? m.Jb : m.J, y = yukle(v, h, Jm);
    // Seçim nominal devre göre: çalışma devri nominal devri aşamaz, tork da bu bölgedeki sabit değerdir
    const o = {
      devir: h.n / m.n,
      tepe: (y.tepeT * v.sf) / m.Tp,
      sure: Math.max((y.rms * v.sf) / m.Tn, h.tc > 0 ? y.sabit / m.Tn : 0),
      atalet: h.Jy / (Jm * K) / v.oran,
    };
    const enk = Math.max(o.devir, o.tepe, o.sure, o.atalet);
    return { m, y, o, Jm, jo: h.Jy / (Jm * K), enk, ok: enk <= 1 };
  }

  const SERI = { X2: 0, X6: 0, X3: 1 };
  // Yeterli olanların en küçük güçlüsü; eşitlikte standart gövde, yeni seri, Türkiye listesi, düşük atalet oranı
  const sirala = (a, b) => a.m.W - b.m.W || (a.m.oz || 0) - (b.m.oz || 0) || SERI[a.m.s] - SERI[b.m.s] || (b.m.tr || 0) - (a.m.tr || 0) || a.jo - b.jo;

  function oku() {
    const mm = 1e-3, vida = document.querySelector('[name="s-mek"]:checked').value === "vida";
    const v = {
      mek: vida ? "vida" : "kayis", dikey: $("s-yon").value === "1", m: val("s-m"), s: val("s-s") * mm, t: val("s-t"), bek: val("s-bek") || 0,
      ph: val("s-ph") * mm, dm: val("s-dm") * mm, lm: val("s-lm") * mm, d: val("s-d") * mm, i: val("s-i"),
      mu: val("s-mu") || 0, fd: val("s-fd") || 0, eta: val("s-eta"), ivme: val("s-ivme") / 100, sf: val("s-sf"), oran: val("s-oran"),
      jk: val("s-jk") || 0, jr: val("s-jr") || 0, volt: $("s-volt").value, seri: $("s-seri").value, fren: $("s-fren").checked,
    };
    const gerek = [["m", "Taşınan kütle"], ["s", "Strok"], ["t", "Hareket süresi"], ["i", "Redüksiyon oranı"], ["eta", "Verim"], ["sf", "Güvenlik katsayısı"], ["oran", "Atalet oranı sınırı"], ...(vida ? [["ph", "Hatve"], ["dm", "Mil çapı"], ["lm", "Mil boyu"]] : [["d", "Kasnak çapı"]])];
    const eksik = gerek.filter(([k]) => !(v[k] > 0)).map((x) => x[1]);
    if (v.eta > 1) eksik.push("Verim (en çok 1)");
    if (!(v.ivme > 0 && v.ivme <= 0.5)) eksik.push("Hızlanma payı (%1–50)");
    if (v.bek < 0 || v.mu < 0 || v.fd < 0 || v.jk < 0 || v.jr < 0) eksik.push("Eksi olmayan değerler");
    return { v, eksik };
  }

  const cubuk = (ad, x, metin) => `<div class="sv-cubuk"><span>${ad}</span><b>${metin}</b><div class="bar"><div class="${x <= 1 ? "ok" : "bad"}" style="width:${Math.min(x, 1) * 100}%"></div></div></div>`;
  const cubuklar = (r, v, h) => {
    const y = (x) => "%" + fmt(x * 100, 0);
    return cubuk("Sürekli tork", r.o.sure, y(r.o.sure)) + cubuk("Tepe tork", r.o.tepe, y(r.o.tepe)) +
      cubuk("Devir (nominale göre)", r.o.devir, `${fmt(h.n, 0)} / ${fmt(r.m.n, 0)} d/dk`) + cubuk("Atalet oranı", r.o.atalet, `${fmt(r.jo, 1)} : 1`);
  };

  // Tork-devir grafiği: katalog eğrisi + bu işin çalışma noktaları
  function grafik(r, h) {
    const m = r.m, W = 520, H = 250, L = 52, R = 12, T = 14, B = 34;
    const ymax = m.Tp * 1.12, X = (n) => L + (n / m.nm) * (W - L - R), Y = (t) => H - B - (t / ymax) * (H - T - B);
    const cizgi = (T0, uc) => `M${X(0)},${Y(T0)} L${X(m.n)},${Y(T0)} ` + uc.map(([n, k]) => `L${X(n)},${Y(T0 * k)}`).join(" ");
    const adim = m.nm > 3500 ? 2000 : 1000, tikler = [];
    for (let n = 0; n <= m.nm; n += adim) tikler.push(n);
    const yt = [0, m.Tn, m.Tp];
    const nokta = (n, t, cls, ad) => `<circle cx="${X(n)}" cy="${Y(t)}" r="6" class="${cls}"><title>${ad}: ${fmt(t, 2)} N·m, ${fmt(n, 0)} d/dk</title></circle>`;
    return `<figure class="sv-grafik"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${m.s}${m.k} tork-devir eğrisi ve çalışma noktaları">
      ${yt.map((t) => `<line x1="${L}" x2="${W - R}" y1="${Y(t)}" y2="${Y(t)}" class="iz"/><text x="${L - 6}" y="${Y(t) + 4}" text-anchor="end">${fmt(t, 2)}</text>`).join("")}
      ${tikler.map((n) => `<text x="${X(n)}" y="${H - 14}" text-anchor="middle">${fmt(n, 0)}</text>`).join("")}
      <text x="${W - R}" y="${H - 1}" text-anchor="end">d/dk</text><text x="4" y="11">N·m</text>
      <line x1="${X(m.n)}" x2="${X(m.n)}" y1="${Y(m.Tp)}" y2="${Y(0)}" class="iz nom"/><text x="${X(m.n) + 6}" y="${Y(0) - 6}">nominal devir</text>
      <path d="${cizgi(m.Tp, m.p)}" class="tepe"/><path d="${cizgi(m.Tn, m.c)}" class="sur"/>
      <text x="${X(m.n * 0.04)}" y="${Y(m.Tp) + 16}">Tepe tork sınırı</text><text x="${X(m.n * 0.04)}" y="${Y(m.Tn) - 7}">Sürekli tork sınırı</text>
      ${nokta(h.n, r.y.tepeT, "ntepe", "Gereken tepe tork")}${nokta(r.y.nrms, r.y.rms, "nsur", "Gereken sürekli (RMS) tork")}
    </svg><figcaption><span class="ntepe">Bu işin tepe torku: ${fmt(r.y.tepeT, 2)} N·m</span><span class="nsur">Sürekli (RMS) tork: ${fmt(r.y.rms, 2)} N·m</span></figcaption>
    ${m.ce ? `<p class="calc-note">Bu motorun ${m.s === "X3" ? "tork-devir eğrisi" : "sürekli tork eğrisi"} kaynakta yok; nominal devrin üstü temkinli yaklaşımla çizildi, seçimde kullanılmıyor.</p>` : ""}</figure>`;
  }

  function neden(r, v, h) {
    const p = [];
    const ad = { sure: "sürekli tork", tepe: "tepe tork", devir: "nominal devir", atalet: "atalet oranı" };
    const en = Object.entries(r.o).sort((a, b) => b[1] - a[1])[0];
    p.push(`Dört şartı da sağlayan en küçük güçteki motor. Belirleyici olan ${ad[en[0]]}: sınıra göre doluluk %${fmt(en[1] * 100, 0)}.`);
    if (v.dikey) p.push(v.fren ? "Dikey eksen olduğu için frenli model seçildi; enerji kesilince yük düşmez." : "<b>Dikey eksende fren kapalı.</b> Enerji kesilince yük düşer, ayrı bir emniyet gerekir.");
    return p.map((x) => `<p>${x}</p>`).join("");
  }

  function oneriler(liste, v, h) {
    const t = [];
    const enK = liste.reduce((s, r) => ((s[Object.entries(r.o).sort((a, b) => b[1] - a[1])[0][0]] = (s[Object.entries(r.o).sort((a, b) => b[1] - a[1])[0][0]] || 0) + 1), s), {});
    const yer = v.mek === "vida" ? "hatveyi büyütün" : "kasnağı büyütün";
    const nmax = Math.max(...liste.map((r) => r.m.n), 0);
    if (h.n > nmax || (enK.devir || 0) >= liste.length / 4) t.push(`Gereken devir (${fmt(h.n, 0)} d/dk) ${h.n > nmax ? "listedeki bütün motorların" : "birçok motorun"} nominal devrini aşıyor: ${yer} veya redüksiyonu azaltın.`);
    if ((enK.atalet || 0) >= liste.length / 4) t.push(`Yük ataleti motorlara göre büyük: redüksiyon ekleyin${v.mek === "vida" ? "" : " veya kasnağı küçültün"}.`);
    if ((enK.sure || 0) + (enK.tepe || 0) >= liste.length / 4) t.push("Tork yetmiyor: hareket süresini uzatın, kütleyi azaltın veya redüksiyon ekleyin.");
    return t;
  }

  function hesapla() {
    const { v, eksik } = oku(), out = $("s-out");
    document.querySelectorAll("[data-mek]").forEach((e) => (e.hidden = e.dataset.mek !== v.mek));
    if (eksik.length) return void (out.innerHTML = `<h3>Sonuç</h3><div class="verdict bad">Şu alanları kontrol edin: ${eksik.join(", ")}</div>`);
    const h = hareket(v);
    const liste = HCFA.filter((m) => m.Tp && (v.volt === "0" || m.V === +v.volt) && (v.seri === "0" || (v.seri === "X3" ? m.s === "X3" : m.s !== "X3"))).map((m) => incele(m, v, h));
    const uygun = liste.filter((r) => r.ok).sort(sirala);
    const ozet = `
      <h4 class="out-sub">Hareketin gerektirdikleri</h4>
      ${row("En yüksek hız", fmt(h.hiz * 1000, 0) + " mm/s")}${row("İvme", fmt(h.a, 2) + " m/s²")}
      ${row("Motor devri", fmt(h.n, 0) + " d/dk")}${row("Motora yansıyan yük ataleti", fmt(h.Jy / K, 3) + " kg·cm²")}`;
    if (!liste.length) return void (out.innerHTML = `<h3>Sonuç</h3><div class="verdict bad">Bu seri ve voltajda motor yok.</div>`);
    if (!uygun.length) {
      const y = liste.sort((a, b) => a.enk - b.enk)[0], t = oneriler(liste, v, h);
      out.innerHTML = `<h3>Sonuç</h3><div class="verdict bad">Bu değerlerle listede uygun motor yok</div>
        ${t.length ? `<ul class="sv-liste">${t.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
        ${`<h4 class="out-sub">En yakın motor: SV-${y.m.s}${y.m.k} (${guc(y.m.W)}, ${y.m.V} V)</h4>${cubuklar(y, v, h)}`}${ozet}`;
      return;
    }
    // Üç öneri: en küçük yeterli · aynı güçte başka tip · bir üst güç
    const ilk = uygun[0], sec = [[ilk, "Öneri"]];
    const esit = uygun.find((r) => r.m.W === ilk.m.W && r.m.V === ilk.m.V && r.m.t !== ilk.m.t && !r.m.oz && SERI[r.m.s] === SERI[ilk.m.s]);
    if (esit) sec.push([esit, "Aynı güçte diğer tip"]);
    const ust = uygun.filter((r) => r.m.W > ilk.m.W && r.m.V === ilk.m.V && !r.m.oz && SERI[r.m.s] === SERI[ilk.m.s]);
    for (const r of ust) if (sec.length < 3 && !sec.some(([x]) => x.m.W === r.m.W && x !== ilk && x !== esit)) sec.push([r, "Daha çok pay isterseniz"]);
    out.innerHTML = `
      <h3>Sonuç</h3>
      <div class="sv-ana"><span class="sv-etiket">Önerilen HCFA servo</span>
        <b class="sv-kod">${kod(ilk.m, v.fren)}</b>
        <span>${guc(ilk.m.W)} · ${ilk.m.V} V · ${ilk.m.t}${v.fren ? " · frenli" : ""}</span></div>
      ${cubuklar(ilk, v, h)}
      <div class="sv-neden">${neden(ilk, v, h)}</div>
      ${grafik(ilk, h)}
      <h4 class="out-sub">Motor bilgileri</h4>${kunye(ilk.m, v.fren)}
      ${sec.length > 1 ? `<h4 class="out-sub">Diğer seçenekler</h4>${sec.slice(1).map(([r, ad]) => `<details class="sv-diger"><summary><b>${kod(r.m, v.fren)}</b><span>${ad} · ${guc(r.m.W)} · ${r.m.t}</span></summary>${cubuklar(r, v, h)}${kunye(r.m, v.fren)}</details>`).join("")}` : ""}
      ${ozet}
      <p class="calc-note">Yüzdeler güvenlik katsayısı (${fmt(v.sf, 2)}) dahil, sınırın ne kadarının kullanıldığını gösterir.${v.mek === "vida" ? ' Vidalı milin kritik devrini ve burkulmasını <a href="hesaplar.html#vidali">vidalı mil hesabında</a> ayrıca kontrol edin.' : ""}</p>`;
  }

  // ================= 2) MUADİL =================
  const sade = (s) => s.toUpperCase().replace(/İ/g, "I").replace(/[^A-Z0-9?]/g, "");
  // "K40030H/T" gibi kodlar iki ayrı koda açılır
  const RK = RAKIP.flatMap((r) => { const [k, ...ek] = r[2].split("/"); return [k, ...ek.map((e) => k.slice(0, -1) + e)].map((kod) => ({ marka: r[0], V: r[1], kod, W: r[3], f: r[4], m: r[5], Tn: r[6], Tp: r[7], n: r[8], nm: r[9], J: r[10], a: sade(kod) })); });
  const uyar = (r, s, bas) => [...s].every((ch, i) => { const c = r.a[bas + i]; return c === "?" || c === ch; });

  // Yazılanı ayır: marka adı, güç (400W, 0,75 kW) ve kalan kod
  const MARKA = ["SCHNEIDER", "DELTA", "MITSUBISHI", "SIEMENS", "YASKAWA", "OMRON", "PANASONIC", "BECKHOFF", "INOVANCE", "LEADSHINE", "LS"];
  const DOLGU = /^(ELECTRIC|LEXIUM|LXM\d\d|MELSERVO|MINAS|A6|SINAMICS|SIMOTICS|V90|S120|S210|EASY|MECAPION|SIGMA|SERVO|MOTORU?|AC|MARKA|MODEL)$/;
  // Marka adındaki yazım hataları (Scheinder, Schenider…) için harf farkı
  const farkli = (a, b) => {
    let d = [...b, 0].map((_, i) => i);
    for (let i = 1; i <= a.length; i++) { const y = [i]; for (let j = 1; j <= b.length; j++) y[j] = Math.min(y[j - 1] + 1, d[j] + 1, d[j - 1] + (a[i - 1] !== b[j - 1])); d = y; }
    return d[b.length];
  };
  function ayir(q) {
    let guc = null, marka = null;
    const t = q.replace(/(\d+(?:[.,]\d+)?)\s*(kw|w)(?![a-z0-9])/i, (_, n, b) => { guc = parseFloat(n.replace(",", ".")) * (b.toLowerCase() === "kw" ? 1000 : 1); return " "; });
    const kalan = t.split(/\s+/).filter((x) => {
      const s = sade(x), m = MARKA.find((y) => s === y || (s.length >= 4 && y.startsWith(s)) || (/^[A-Z]{5,}$/.test(s) && farkli(s, y) <= 2));
      if (m) marka = m;
      return s && !m && !DOLGU.test(s);
    });
    return { s: sade(kalan.join("")), guc, marka };
  }
  const suz = ({ guc, marka }) => RK.filter((r) => (!marka || sade(r.marka).startsWith(marka)) && (!guc || Math.abs(r.W / guc - 1) < 0.08));

  // Kod tam yazılmışsa (ek harflerle) ya da tek bir modele uyuyorsa kaydı döndürür
  function kodBul(q) {
    const y = ayir(q), s = y.s;
    if (s.length < 4) return null;
    const c = RK.filter((r) => s.length >= r.a.length && uyar(r, s.slice(0, r.a.length), 0)).sort((a, b) => b.a.length - a.a.length)[0];
    // HG-SR…4 son eki 400 V motordur; değerleri listede yok
    if (c && c.a.startsWith("HGSR") && s[c.a.length] === "4") return null;
    if (c) return c;
    const tek = suz(y).filter((r) => s.length < r.a.length && uyar(r, s, 0));
    return tek.length && s.length >= 5 && tek.every((r) => r.kod === tek[0].kod) ? tek[0] : null;
  }
  // Baştan uyanlar önce, sonra kodun ortasında geçenler; hiçbiri yoksa başı benzeyenler
  function adaylar(q) {
    const y = ayir(q), s = y.s, L = suz(y);
    if (!s) return { liste: y.marka || y.guc ? [...L].sort((a, b) => a.W - b.W) : [] };
    if (s.length < 2) return { liste: [] };
    const bas = L.filter((r) => uyar(r, s, 0));
    const orta = L.filter((r) => !bas.includes(r) && [...r.a].some((_, i) => i && i + s.length <= r.a.length && uyar(r, s, i)));
    if (bas.length || orta.length) return { liste: [...bas, ...orta] };
    for (let n = s.length - 1; n >= 5; n--) { const b = L.filter((r) => uyar(r, s.slice(0, n), 0)); if (b.length) return { liste: b, benzer: true }; }
    return { liste: [] };
  }

  const M_ALAN = { "m-w": "W", "m-tn": "Tn", "m-tp": "Tp", "m-n": "n", "m-nm": "nm", "m-f": "f", "m-m": "m", "m-j": "J" };
  let secili = null;
  function doldur(r) {
    secili = r;
    Object.entries(M_ALAN).forEach(([id, k]) => ($(id).value = r[k] ?? ""));
    $("m-v").value = r.V;
  }

  function muadilPuan(m, x) {
    let p = 0; const fark = [];
    // Tork ve devirde %3'e kadar fark katalog yuvarlaması sayılır
    const alt = (ad, hedef, bizde, agir, birim, d) => {
      if (!hedef) return;
      if (!bizde) { p += 0.3; fark.push([ad, hedef, null, "?", birim, d]); return; }
      const o = bizde / hedef, iyi = o >= 0.97;
      p += iyi ? Math.max(0, o - 1.03) * agir * 0.6 : (1 - o) * agir * 3 + 0.15;
      fark.push([ad, hedef, bizde, iyi ? "ok" : "az", birim, d]);
    };
    alt("Nominal tork", x.Tn, m.Tn, 2, "N·m", 3);
    alt("Tepe tork", x.Tp, m.Tp, 0.8, "N·m", 2);
    alt("Güç", x.W, m.W, 0.6, "W", 0);
    alt("Nominal devir", x.n, m.n, 2, "d/dk", 0);
    alt("Maks. devir", x.nm, m.nm, 0.4, "d/dk", 0);
    const ayni = (ad, hedef, bizde, ceza, birim) => {
      if (!hedef) return;
      const s = !bizde ? "?" : bizde === hedef ? "ok" : "az";
      if (s !== "ok") p += ceza;
      fark.push([ad, hedef, bizde, s, birim, 0]);
    };
    ayni("Flanş", x.f, m.f, 0.5, "mm");
    ayni("Mil çapı", x.m, m.m, 0.15, "mm");
    if (x.J && m.J) {
      const o = m.J / x.J; p += Math.abs(Math.log(o)) * 0.08;
      fark.push(["Rotor ataleti", x.J, m.J, o > 0.5 && o < 2 ? "ok" : "az", "kg·cm²", 3]);
    }
    p += (m.oz || 0) * 0.12 + (m.s === "X3" ? 0.1 : 0) - (m.tr ? 0.02 : 0);
    // Nominal devri veya torku yetmeyen motor, ikisini de sağlayanların arkasına düşer
    if ((x.n && m.n < x.n * 0.97) || m.Tn < x.Tn * 0.97) p += 100;
    return { m, p, fark, eksik: fark.filter((f) => f[3] === "az").length };
  }

  const muadilTablo = (r, ad) => `<div class="scroll"><table class="sv-fark"><thead><tr><th></th><th>${kacis(ad)}</th><th>HCFA</th><th>Fark</th></tr></thead><tbody>${r.fark
    .map(([k, a, b, s, birim, d]) => {
      const y = b ? (b / a - 1) * 100 : 0;
      const t = s === "?" ? "yayınlanmamış" : Math.abs(y) < 0.5 ? "aynı" : (y > 0 ? "+" : "−") + "%" + fmt(Math.abs(y), 0);
      return `<tr class="${s === "az" ? "uyari" : ""}"><td>${k} <small>${birim}</small></td><td>${fmt(a, d)}</td><td>${b ? fmt(b, d) : "—"}</td><td>${s === "az" ? "! " : ""}${t}</td></tr>`;
    }).join("")}</tbody></table></div>`;

  function muadil() {
    const q = $("m-kod").value.trim(), out = $("m-out"), kutu = $("m-aday");
    const bul = secili || !q ? { liste: [] } : adaylar(q), oneri = bul.liste.filter((r, i, l) => l.findIndex((o) => o.kod === r.kod) === i);
    kutu.innerHTML = (bul.benzer ? '<p class="calc-note">Bu kod listede yok; başı benzeyen modeller:</p>' : "") + oneri.slice(0, 200).map((r) => `<button type="button" data-kod="${kacis(r.kod)}"><b>${kacis(r.kod.replace("?", "□"))}</b> ${kacis(r.marka)} · ${guc(r.W)}</button>`).join("");
    const x = {};
    Object.entries(M_ALAN).forEach(([id, k]) => { const s = val(id); x[k] = s > 0 ? s : null; });
    x.V = +$("m-v").value; const fren = $("m-fren").checked;
    const duz = sade(q);
    const ipucu = /^NEMA/.test(duz) ? "NEMA bir marka değil, flanş ölçüsüdür; tek başına motoru belirlemez."
      : /^(MRJ|LXM|SGD|M[A-F]D[A-Z]|R88D|6SL3|ASD)/.test(duz) ? `“${kacis(q)}” motor değil, sürücü kodu. Motorun kendi etiketindeki kodu yazın.` : `“${kacis(q)}” kayıtlı listede yok.`;
    const bilinmeyen = q && !secili && (!oneri.length || bul.benzer)
      ? `<div class="sv-bilgi">${ipucu} Motorun etiketindeki değerleri (en az nominal tork ve devir) alanlara yazarsanız karşılığını onlarla bulurum. <a href="https://www.google.com/search?q=${encodeURIComponent(q + " servo motor datasheet rated torque")}" target="_blank" rel="noopener">Bu modelin kataloğunu web'de ara</a></div>` : "";
    const esler = secili ? RK.filter((r) => r.kod === secili.kod) : [];
    const nokta = (secili && (esler.length > 1 || secili.n > 3000))
      ? `<div class="sv-bilgi">${esler.length > 1 ? `Bu motorun nominal devri beslemeye göre değişir: ${esler.map((r) => `${r.V === 220 ? "230" : "400"} V'ta ${fmt(r.n, 0)} d/dk`).join(", ")}. Besleme alanından seçin. ` : ""}${secili.n > 3000 ? "HCFA motorların nominal devri en çok 3.000 d/dk. Makineniz daha yavaş çalışıyorsa nominal devir alanına gerçek çalışma devrini yazın." : ""}</div>` : "";
    // Tork yoksa güç ve devirden hesapla
    let not = "";
    if (!x.Tn && x.W && x.n) { x.Tn = (x.W * 9.55) / x.n; not = `Nominal tork güç ve devirden hesaplandı: ${fmt(x.Tn, 2)} N·m.`; }
    else if (!x.W && x.Tn && x.n) not = "";
    if (!x.Tn) return void (out.innerHTML = `<h3>HCFA karşılığı</h3>${bilinmeyen}${oneri.length && !bul.benzer ? `<div class="sv-bilgi"><b>${oneri.length} model bulundu.</b> Kod kutusunun altındaki listeden sizinkini seçin.</div>` : `<p class="calc-note">Marka modelini yazın ya da en az <b>nominal torku</b> (veya güç ile nominal deviri) girin.</p>`}`);
    const s = HCFA.filter((m) => m.V === x.V && !(fren && m.Tp && !m.Jb)).map((m) => muadilPuan(m, x)).sort((a, b) => a.p - b.p);
    const ilk = s[0];
    // Nominal torku belirgin düşük kalan motor muadil sayılmaz
    if (!ilk || ilk.m.Tn < x.Tn * 0.9) return void (out.innerHTML = `<h3>HCFA karşılığı</h3>${bilinmeyen}<div class="verdict bad">Bu torkta ${x.V} V HCFA motor listede yok${x.V === 220 ? ", 380 V sınıfını deneyin" : ""}.</div>${nokta}`);
    const ad = secili ? secili.kod.replace("?", "□") : "Girilen motor";
    const kotu = ilk.fark.filter((f) => f[3] === "az").map((f) => f[0].toLocaleLowerCase("tr-TR"));
    const iri = ilk.m.Tn > x.Tn * 1.5;
    out.innerHTML = `<h3>HCFA karşılığı</h3>${bilinmeyen}
      <div class="sv-ana"><span class="sv-etiket">${secili ? kacis(secili.marka) + " " + kacis(ad) + " yerine" : "Girilen değerlere göre"}</span>
        <b class="sv-kod">${kod(ilk.m, fren)}</b><span>${guc(ilk.m.W)} · ${ilk.m.V} V · ${ilk.m.t}${fren ? " · frenli" : ""}</span></div>
      <div class="verdict ${kotu.length || iri ? "bad" : "ok"}">${iri ? `Tam karşılığı yok. ${x.V} V HCFA serisinde bu tork ve devirdeki en yakın motor belirgin büyük${kotu.length ? "; farklar: " + kotu.join(", ") : ""}` : kotu.length ? "En yakın motor, ama farkı var: " + kotu.join(", ") : "Girilen değerlerin hepsini karşılıyor"}</div>
      ${nokta}
      ${muadilTablo(ilk, ad)}
      ${not ? `<p class="calc-note">${not}</p>` : ""}
      <h4 class="out-sub">Motor bilgileri</h4>${kunye(ilk.m, fren)}
      <h4 class="out-sub">Diğer yakın modeller</h4>${s.slice(1, 4).filter((r) => r.m.Tn >= x.Tn * 0.9).map((r) => `<details class="sv-diger"><summary><b>${kod(r.m, fren)}</b><span>${guc(r.m.W)} · ${r.m.t} · □${r.m.f}</span></summary>${muadilTablo(r, ad)}${kunye(r.m, fren)}</details>`).join("")}
      <p class="calc-note"><b>Değiştirmeden önce:</b> sürücü, güç ve enkoder kabloları da HCFA olmalı. Merkezleme çapı, cıvata ekseni, mil boyu ve kamayı ölçü resminden karşılaştırın; bunlar burada kontrol edilmiyor.</p>`;
  }

  // ================= 3) BÜTÜN MOTORLAR =================
  const enYakin = (x) => { const s = HCFA.filter((m) => m.V === x.V).map((m) => muadilPuan(m, x)).sort((a, b) => a.p - b.p)[0]; return s && s.m.Tn >= x.Tn * 0.9 && s.m.Tn <= x.Tn * 1.5 ? s : null; };
  const seriler = [...new Set(RK.map((r) => r.marka))].sort((a, b) => a.localeCompare(b, "tr"));
  const markaAdi = (x) => x.split(" ")[0];
  const HCFA_SERI = [["0", "Hepsi"], ["X2220", "X2, 220 V"], ["X6380", "X6, 380 V"], ["X3220", "X3, 220 V"], ["X0220", "X0, 220 V"]];
  const sec = (l) => l.map(([v, t]) => `<option value="${kacis(v)}">${kacis(t)}</option>`).join("");
  $("l-marka").innerHTML = sec([["HCFA", "HCFA"], ...[...new Set(seriler.map(markaAdi))].map((m) => [m, `${m === "LS" ? "LS Electric" : m} (${new Set(RK.filter((r) => markaAdi(r.marka) === m).map((r) => r.kod)).size} model)`])]);
  function seriDoldur() {
    const b = $("l-marka").value;
    $("l-seri").innerHTML = sec(b === "HCFA" ? HCFA_SERI : [["0", "Hepsi"], ...seriler.filter((x) => markaAdi(x) === b).map((x) => [x, x])]);
    tablo();
  }
  const bas = (l) => `<tr>${l.map((x) => `<th>${x}</th>`).join("")}</tr>`;
  function tablo() {
    const b = $("l-marka").value, s = $("l-seri").value, y = (x, d) => (x ? fmt(x, d) : "—");
    $("l-not").hidden = b !== "HCFA"; $("l-ipucu").hidden = b === "HCFA";
    if (b === "HCFA") {
      $("l-bas").innerHTML = bas(["Model", "V", "Güç [W]", "Flanş", "Mil", "Nominal tork [N·m]", "Tepe tork [N·m]", "Nominal devir", "Maks. devir", "J [kg·cm²]", "J frenli", "Tip"]);
      $("l-govde").innerHTML = HCFA.filter((m) => s === "0" || m.s + m.V === s).map((m) => `<tr><td>${m.s}${m.k}</td><td>${m.V}</td><td>${fmt(m.W, 0)}</td><td>${m.f}</td><td>${m.m || "—"}</td><td>${fmt(m.Tn, 3)}</td><td>${y(m.Tp, 2)}</td><td>${fmt(m.n, 0)}</td><td>${fmt(m.nm, 0)}</td><td>${y(m.J, 3)}</td><td>${y(m.Jb, 3)}</td><td>${m.t}</td></tr>`).join("");
      return;
    }
    $("l-bas").innerHTML = bas(["Model", "HCFA karşılığı", "V", "Güç [W]", "Nominal tork [N·m]", "Nominal devir", "Tepe tork [N·m]", "Maks. devir", "Flanş", "Mil", "J [kg·cm²]"]);
    $("l-govde").innerHTML = RK.map((r, i) => [r, i]).filter(([r]) => markaAdi(r.marka) === b && (s === "0" || r.marka === s)).map(([r, i]) => {
      const e = enYakin(r), f = e && e.fark.some((z) => z[3] === "az" && /tork|devir/i.test(z[0]));
      return `<tr><td><button type="button" class="sv-satir" data-i="${i}">${kacis(r.kod.replace("?", "□"))}</button></td><td>${e ? `${f ? "≈ " : ""}${kod(e.m, false)}` : "tam karşılığı yok"}</td><td>${r.V === 220 ? "200–240" : "380–480"}</td><td>${fmt(r.W, 0)}</td><td>${fmt(r.Tn, 3)}</td><td>${fmt(r.n, 0)}</td><td>${y(r.Tp, 2)}</td><td>${y(r.nm, 0)}</td><td>${r.f || "—"}</td><td>${r.m || "—"}</td><td>${y(r.J, 3)}</td></tr>`;
    }).join("");
  }

  // ---------- Olaylar ----------
  const sekmeler = document.querySelectorAll(".calc-tab[data-tab]");
  const ac = (ad) => {
    sekmeler.forEach((t) => { const a = t.dataset.tab === ad; t.classList.toggle("active", a); t.setAttribute("aria-selected", a); });
    document.querySelectorAll(".calc").forEach((x) => (x.hidden = x.id !== "tab-" + ad));
  };
  sekmeler.forEach((t) => t.addEventListener("click", () => { ac(t.dataset.tab); history.replaceState(null, "", "#" + t.dataset.tab); }));
  if ([...sekmeler].some((t) => t.dataset.tab === location.hash.slice(1))) ac(location.hash.slice(1));

  $("s-yon").addEventListener("change", (e) => ($("s-fren").checked = e.target.value === "1"));
  // Mekanizma değişince o mekanizmanın alışılmış verim ve sürtünmesi gelir
  document.querySelectorAll('[name="s-mek"]').forEach((r) => r.addEventListener("change", () => { const k = r.value === "kayis"; $("s-i").value = k ? 5 : 1; $("s-eta").value = k ? 0.85 : 0.9; }));
  $("tab-secim").addEventListener("input", hesapla);
  $("tab-secim").addEventListener("change", hesapla); // yön ve mekanizma değişince gelen varsayılanlar da hesaba girsin
  $("m-kod").addEventListener("input", (e) => { const r = kodBul(e.target.value); if (r) doldur(r); else if (secili) { secili = null; Object.keys(M_ALAN).forEach((id) => ($(id).value = "")); } muadil(); });
  $("m-aday").addEventListener("click", (e) => { const b = e.target.closest("[data-kod]"); if (!b) return; const r = RK.find((x) => x.kod === b.dataset.kod); $("m-kod").value = r.kod.replace("?", "□"); doldur(r); muadil(); });
  $("tab-muadil").addEventListener("input", (e) => {
    if (e.target.id === "m-kod") return;
    // Listeden gelen değer elle değiştirilirse artık o model değildir
    if (secili && M_ALAN[e.target.id]) { secili = null; $("m-kod").value = ""; if (e.target.id === "m-n") $("m-w").value = $("m-nm").value = ""; } // gerçek çalışma devri yazıldı: eski güç ve maks. devir geçersiz
    muadil();
  });
  $("m-v").addEventListener("change", () => { const r = secili && RK.find((x) => x.kod === secili.kod && x.V === +$("m-v").value); if (r) { doldur(r); muadil(); } });
  $("l-seri").addEventListener("change", tablo);
  $("l-marka").addEventListener("change", seriDoldur);
  $("l-govde").addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]"); if (!b) return;
    const r = RK[+b.dataset.i];
    $("m-kod").value = r.kod.replace("?", "□"); doldur(r); muadil(); ac("muadil");
    history.replaceState(null, "", "#muadil");
    $("m-out").scrollIntoView({ block: "start" });
  });
  document.querySelectorAll("#tab-secim form, #tab-muadil form").forEach((f) => f.addEventListener("submit", (e) => e.preventDefault()));

  hesapla(); muadil(); seriDoldur();
  window.SERVO = { hareket, yukle, incele, kodBul, muadilPuan };
}
