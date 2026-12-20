// Makale görselleri (SVG ve HTML diyagramlar). Anahtar = <figure data-fig="..."> değeri.
// Her fonksiyon benzersiz id öneki alır, böylece aynı sayfadaki SVG'ler çakışmaz.
const MAKALE_GORSELLERI = (() => {
  const A = "#f5a524", MAVI = "#3ea6ff", KIR = "#ff6b6b", YES = "#4ade80", GRI = "#9aa7b4";
  const defs = (p) => `<defs>
    <marker id="${p}ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="${A}"/></marker>
    <pattern id="${p}tr" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#1d2735"/><line x1="0" y1="0" x2="0" y2="6" stroke="#5b6b7d" stroke-width="1.4"/></pattern>
  </defs>`;
  const svg = (p, vb, ic) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${defs(p)}${ic}</svg>`;
  const t = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" fill="${o.c || GRI}" font-size="${o.s || 12}" font-weight="${o.w || 400}" font-family="${o.m ? "JetBrains Mono, monospace" : "Inter, sans-serif"}" text-anchor="${o.a || "middle"}" dominant-baseline="middle">${s}</text>`;
  const rozet = (x, y, ok, s) => t(x, y, (ok ? "✓ " : "✗ ") + s, { c: ok ? YES : KIR, w: 700, s: 13 });
  const olcu = (p, x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${A}" stroke-width="1.2" marker-start="url(#${p}ok)" marker-end="url(#${p}ok)"/>`;
  const bar = (v, renk = A) => `<i class="mk-bar"><b style="width:${v * 20}%;background:${renk}"></b></i>`;

  return {
    // ---------- Doğru Tasarım ----------
    "bukum-delik": (p) =>
      svg(p, "0 0 560 230", `
      ${[0, 280]
        .map((dx, i) => {
          const ok = i === 1;
          const hx = ok ? 150 : 118;
          return `
          <rect x="${dx + 30}" y="40" width="220" height="140" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>
          <line x1="${dx + 100}" y1="30" x2="${dx + 100}" y2="190" stroke="${MAVI}" stroke-width="1.5" stroke-dasharray="8 4"/>
          ${t(dx + 100, 22, "büküm çizgisi", { c: MAVI, s: 11 })}
          ${ok
            ? `<circle cx="${dx + hx}" cy="110" r="14" fill="#0d1117" stroke="${GRI}" stroke-width="1.5"/>${olcu(p, dx + 100, 145, dx + hx - 14, 145)}${t(dx + 118, 160, "≥ 2t + r", { c: A, s: 11, m: 1 })}`
            : `<ellipse cx="${dx + hx}" cy="110" rx="17" ry="12" fill="#0d1117" stroke="${KIR}" stroke-width="2"/>${t(dx + 160, 110, "ovalleşir", { c: KIR, s: 11, a: "start" })}`}
          ${rozet(dx + 140, 210, ok, ok ? "Doğru: yeterli mesafe" : "Yanlış: büküme çok yakın")}`;
        })
        .join("")}`),

    "ic-kose": (p) =>
      svg(p, "0 0 560 230", `
      ${[0, 280]
        .map((dx, i) => {
          const ok = i === 1;
          const r = 22;
          const cep = ok
            ? `<rect x="${dx + 60}" y="50" width="160" height="110" rx="${r}" fill="#0d1117" stroke="${GRI}" stroke-width="1.5"/>`
            : `<rect x="${dx + 60}" y="50" width="160" height="110" fill="#0d1117" stroke="${GRI}" stroke-width="1.5"/>`;
          const kose = (x, y, sx, sy) => `<path d="M${x},${y} h${sx * r} a${r},${r} 0 0 ${sx * sy > 0 ? 0 : 1} ${-sx * r},${sy * r} z" fill="${KIR}" opacity=".85"/>`;
          const kalinti = ok ? "" : kose(dx + 60, 50, 1, 1) + kose(dx + 220, 50, -1, 1) + kose(dx + 60, 160, 1, -1) + kose(dx + 220, 160, -1, -1);
          return `
          <rect x="${dx + 30}" y="25" width="220" height="160" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>
          ${cep}${kalinti}
          <circle cx="${dx + 60 + r}" cy="${50 + r}" r="${r}" fill="none" stroke="${A}" stroke-width="2" stroke-dasharray="4 3"/>
          ${t(dx + 60 + r + 34, 50 + r + 28, "freze çakısı", { c: A, s: 11, a: "start" })}
          ${ok ? "" : t(dx + 140, 135, "çakı köşeye ulaşamaz", { c: KIR, s: 11 })}
          ${rozet(dx + 140, 210, ok, ok ? "Doğru: köşe = takım yarıçapı" : "Yanlış: keskin iç köşe")}`;
        })
        .join("")}`),

    "baglama": (p) =>
      svg(p, "0 0 560 200", `
      ${[0, 280]
        .map((dx, i) => {
          const ok = i === 1;
          const ok2 = (x, y, yon) => `<path d="M${x},${y} l0,${yon * 26}" stroke="${ok ? YES : KIR}" stroke-width="3" marker-end="url(#${p}ok)"/>`;
          return `
          <rect x="${dx + 60}" y="70" width="160" height="60" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
          ${ok
            ? `${ok2(dx + 100, 30, 1)}${ok2(dx + 140, 30, 1)}${ok2(dx + 180, 30, 1)}${t(dx + 140, 155, "tüm işlemler üst yüzeyde", { s: 11 })}`
            : `${ok2(dx + 100, 30, 1)}${ok2(dx + 180, 170, -1)}<path d="M${dx + 30},100 l26,0" stroke="${KIR}" stroke-width="3" marker-end="url(#${p}ok)"/>${t(dx + 140, 100, "3 farklı yön", { s: 11 })}`}
          ${rozet(dx + 140, 190, ok, ok ? "Tek bağlama" : "3 bağlama = 3 sıfırlama")}`;
        })
        .join("")}`),

    // ---------- Toleranslandırma ----------
    "gecme-turleri": (p) =>
      svg(p, "0 0 560 240", `
      <line x1="20" y1="120" x2="540" y2="120" stroke="#e6edf3" stroke-width="1.5"/>
      ${t(530, 134, "nominal ölçü", { a: "end", s: 11 })}
      ${[["Boşluklu geçme", 150, 136, 36, "H7/g6"], ["Geçişli geçme", 300, 96, 36, "H7/k6"], ["Sıkı geçme", 450, 60, 36, "H7/p6"]]
        .map(
          ([ad, x, my, mh, kod]) => `
        <rect x="${x - 60}" y="80" width="44" height="40" fill="${MAVI}" opacity=".75"/>
        <rect x="${x}" y="${my}" width="44" height="${mh}" fill="${A}" opacity=".9"/>
        ${t(x - 38, 70, "delik", { s: 10 })}${t(x + 22, my - 10, "mil", { s: 10 })}
        ${t(x - 8, 185, ad, { c: "#e6edf3", w: 700, s: 13 })}${t(x - 8, 205, kod, { c: A, m: 1, s: 12 })}`
        )
        .join("")}`),

    "tolerans-maliyet": (p) =>
      svg(p, "0 0 560 260", `
      <line x1="60" y1="220" x2="530" y2="220" stroke="${GRI}"/><line x1="60" y1="220" x2="60" y2="20" stroke="${GRI}"/>
      ${t(295, 248, "Tolerans aralığı  →  daha geniş", { s: 11 })}
      <text x="22" y="120" fill="${GRI}" font-size="11" font-family="Inter, sans-serif" text-anchor="middle" transform="rotate(-90 22 120)">Üretim maliyeti →</text>
      <path d="M75,30 C110,150 170,190 260,203 S440,212 520,214" fill="none" stroke="${A}" stroke-width="3"/>
      ${[["IT5", 90, 95], ["IT6", 130, 165], ["IT7", 185, 190], ["IT9", 300, 205], ["IT11", 430, 212]]
        .map(([k, x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${A}"/>${t(x + 6, y - 14, k, { a: "start", m: 1, s: 11, c: "#e6edf3" })}`)
        .join("")}
      ${t(150, 45, "taşlama, honlama", { a: "start", s: 11 })}${t(330, 180, "tornalama, frezeleme", { a: "start", s: 11 })}
      ${t(520, 30, "temsili eğri", { a: "end", s: 10 })}`),

    "zincir": (p) =>
      svg(p, "0 0 560 250", `
      ${[0, 1]
        .map((k) => {
          const y = k ? 160 : 40;
          const x = [60, 180, 300, 420];
          const parca = `<rect x="60" y="${y}" width="360" height="40" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>${x.slice(1, 3).map((xx) => `<circle cx="${xx}" cy="${y + 20}" r="8" fill="#0d1117" stroke="${GRI}"/>`).join("")}<circle cx="420" cy="${y + 20}" r="0"/>`;
          const olculer = k
            ? `${olcu(p, 60, y - 10, 180, y - 10)}${olcu(p, 60, y - 24, 300, y - 24)}${t(120, y - 10, "", {})}`
            : `${olcu(p, 60, y + 52, 180, y + 52)}${olcu(p, 180, y + 52, 300, y + 52)}${olcu(p, 300, y + 52, 420, y + 52)}`;
          return parca + olculer;
        })
        .join("")}
      ${t(480, 60, "Zincir ölçü", { a: "start", c: KIR, w: 700 })}${t(480, 78, "hatalar toplanır", { a: "start", s: 11 })}
      ${t(480, 180, "Referanstan", { a: "start", c: YES, w: 700 })}${t(480, 198, "ölçü: hata", { a: "start", s: 11 })}${t(480, 214, "birikmez", { a: "start", s: 11 })}
      <line x1="60" y1="118" x2="60" y2="210" stroke="${MAVI}" stroke-dasharray="6 3"/>${t(66, 228, "referans (datum)", { a: "start", c: MAVI, s: 11 })}`),

    // ---------- Malzeme Seçimi ----------
    "malzeme-harita": (p) => {
      const veri = [
        ["S235", 7.85, 235, A, -10, -6, "end"], ["S355", 7.85, 355, A, -10, -8, "end"], ["C45", 7.85, 340, A, 10, 6, "start"], ["42CrMo4", 7.85, 900, A, -10, 0, "end"],
        ["304", 7.9, 210, "#c084fc", -10, 12, "end"], ["6061", 2.7, 240, MAVI, -10, 0, "end"], ["5754", 2.67, 130, MAVI, 10, 0, "start"], ["7075", 2.81, 480, MAVI, -10, 0, "end"],
        ["Pirinç", 8.47, 250, "#f472b6", 10, -8, "start"], ["POM", 1.41, 65, YES, 10, -10, "start"], ["PA6", 1.14, 75, YES, -8, -12, "end"],
      ];
      const X = (d) => 60 + (d / 9) * 460, Y = (s) => 220 - (s / 1000) * 190;
      return svg(p, "0 0 560 260", `
        <line x1="60" y1="220" x2="530" y2="220" stroke="${GRI}"/><line x1="60" y1="220" x2="60" y2="20" stroke="${GRI}"/>
        ${[0, 3, 6, 9].map((d) => t(X(d), 234, d, { s: 10 })).join("")}${[0, 250, 500, 750, 1000].map((s) => t(48, Y(s), s, { a: "end", s: 10 })).join("")}
        ${t(295, 252, "Yoğunluk [g/cm³]", { s: 11 })}
        <text x="16" y="120" fill="${GRI}" font-size="11" font-family="Inter, sans-serif" text-anchor="middle" transform="rotate(-90 16 120)">Akma / çekme dayanımı [MPa]</text>
        ${veri.map(([ad, d, s, c, ox, oy, an]) => `<circle cx="${X(d)}" cy="${Y(s)}" r="6" fill="${c}"/>${t(X(d) + ox, Y(s) + oy, ad, { a: an, s: 11, c: "#e6edf3" })}`).join("")}
        ${t(520, 30, "plastiklerde çekme dayanımı", { a: "end", s: 10 })}`);
    },

    "malzeme-adim": () => `<div class="mk-adim">${[
      ["1", "Fonksiyon", "Parça ne iş yapıyor? Yük mü taşıyor, kayıyor mu, sızdırmazlık mı sağlıyor?"],
      ["2", "Yükler", "Dayanım mı, rijitlik mi kritik? Statik mi, yorulma mı, darbe mi?"],
      ["3", "Ortam", "Nem, kimyasal, sıcaklık, gıda teması, dış ortam."],
      ["4", "İmalat", "Lazer, büküm, kaynak, talaşlı imalat, ısıl işlem uygunluğu."],
      ["5", "Maliyet ve tedarik", "Standart ebat, stok durumu, kg fiyatı, işçilik."],
    ].map(([n, b, a]) => `<div><span>${n}</span><b>${b}</b><p>${a}</p></div>`).join("")}</div>`,

    // ---------- Rulman Seçimi ----------
    "rulman-tipleri": () => `<div class="mk-tip">
      <div class="mk-tip-bas"><span>Rulman tipi</span><span>Radyal yük</span><span>Eksenel yük</span><span>Hız</span><span>Açısal hata toleransı</span></div>
      ${[
        ["Sabit bilyalı", 2, 2, 5, 1],
        ["Eğik bilyalı", 2, 4, 4, 1],
        ["Silindirik makaralı", 4, 1, 4, 1],
        ["Konik makaralı", 4, 4, 3, 1],
        ["Oynak makaralı", 5, 3, 2, 4],
        ["Eksenel bilyalı", 0, 3, 2, 1],
      ].map(([ad, r, e, h, a]) => `<div class="mk-tip-sat"><b>${ad}</b>${bar(r)}${bar(e, MAVI)}${bar(h, YES)}${bar(a, "#c084fc")}</div>`).join("")}
      <p class="mk-fig-not">Görece karşılaştırma. Eğik bilyalı ve konik makaralı rulmanlar eksenel yükü tek yönde taşır; genellikle çift olarak kullanılır.</p>
    </div>`,

    "sabit-serbest": (p) =>
      svg(p, "0 0 560 240", `
      <line x1="30" y1="120" x2="530" y2="120" stroke="${MAVI}" stroke-dasharray="10 3 2 3"/>
      <rect x="20" y="30" width="520" height="22" fill="url(#${p}tr)" stroke="${GRI}"/>
      <rect x="20" y="188" width="520" height="22" fill="url(#${p}tr)" stroke="${GRI}"/>
      ${t(280, 41, "gövde", { s: 10, c: "#e6edf3" })}
      <rect x="50" y="100" width="460" height="40" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
      ${t(280, 120, "mil", { s: 11 })}
      ${[110, 420]
        .map(
          (x) => `
        <rect x="${x - 18}" y="52" width="36" height="48" fill="#1d2735" stroke="${GRI}" stroke-width="1.5"/>
        <rect x="${x - 18}" y="140" width="36" height="48" fill="#1d2735" stroke="${GRI}" stroke-width="1.5"/>
        <circle cx="${x}" cy="76" r="10" fill="#0d1117" stroke="${GRI}"/><circle cx="${x}" cy="164" r="10" fill="#0d1117" stroke="${GRI}"/>`
        )
        .join("")}
      <!-- sabit: dış bilezik iki yandan tutulu -->
      <rect x="86" y="52" width="6" height="30" fill="${YES}"/><rect x="128" y="52" width="6" height="30" fill="${YES}"/>
      <rect x="86" y="158" width="6" height="30" fill="${YES}"/><rect x="128" y="158" width="6" height="30" fill="${YES}"/>
      <!-- serbest: iki yanda boşluk -->
      <path d="M398,76 h-28" stroke="${A}" stroke-width="2.5" marker-end="url(#${p}ok)"/><path d="M442,76 h28" stroke="${A}" stroke-width="2.5" marker-end="url(#${p}ok)"/>
      ${t(110, 18, "Sabit yatak", { c: YES, w: 700 })}${t(420, 18, "Serbest yatak", { c: A, w: 700 })}
      ${t(110, 226, "dış bilezik iki yandan tutulu", { s: 11 })}${t(420, 226, "dış bilezik eksenel kayabilir", { s: 11 })}
      <path d="M220,86 h100" stroke="${A}" stroke-width="1.5" marker-end="url(#${p}ok)"/>${t(270, 74, "milin ısıl uzaması", { c: A, s: 11 })}`),

    "omur-hedef": () => `<div class="mk-tip">
      <div class="mk-tip-bas iki"><span>Makine / çalışma şekli</span><span>Önerilen L<sub>10h</sub> [saat]</span></div>
      ${[
        ["Ara sıra çalışan makineler, el aletleri", "500 – 4.000", 1],
        ["Kısa süreli ama güvenilirlik isteyen (vinç, montaj makinesi)", "4.000 – 8.000", 1.4],
        ["Günde 8 saat, tam yüklü olmayan", "10.000 – 25.000", 2.5],
        ["Günde 8 saat, tam yüklü (genel makine)", "20.000 – 30.000", 3.3],
        ["7/24 çalışan makineler (pompa, fan, konveyör)", "40.000 – 50.000", 4.3],
        ["7/24, yüksek güvenilirlik (enerji, proses hattı)", "60.000 – 100.000", 5],
      ].map(([a, v, w]) => `<div class="mk-tip-sat iki"><b>${a}</b><span class="mk-omur">${bar(w)}<em>${v}</em></span></div>`).join("")}
      <p class="mk-fig-not">Rulman üreticilerinin kataloglarında verilen yaklaşık kılavuz değerler.</p>
    </div>`,

    // ---------- Doğru Montaj ----------
    "ayna-el": (p) => {
      const parca = (x, y, mod, renk) => {
        const n = { orj: [x + 100, y], ayna: [x, y], don: [x, y + 60] }[mod];
        const hx = mod === "orj" ? x + 28 : x + 102;
        return `<rect x="${x}" y="${y}" width="130" height="80" fill="url(#${p}tr)" stroke="${renk}" stroke-width="2"/>
          <rect x="${n[0]}" y="${n[1]}" width="30" height="20" fill="#141a22" stroke="${renk}" stroke-width="2"/>
          <circle cx="${hx}" cy="${y + 22}" r="8" fill="#0d1117" stroke="${GRI}"/><circle cx="${hx}" cy="${y + 58}" r="8" fill="#0d1117" stroke="${GRI}"/>`;
      };
      return svg(p, "0 0 620 220", `
        ${parca(30, 50, "orj", GRI)}${t(95, 30, "Orijinal (sol)", { c: "#e6edf3", w: 700 })}
        <line x1="190" y1="20" x2="190" y2="170" stroke="${MAVI}" stroke-width="1.5" stroke-dasharray="8 4"/>${t(190, 186, "ayna düzlemi", { c: MAVI, s: 11 })}
        ${parca(230, 50, "ayna", YES)}${t(295, 30, "Karşı el (ayna)", { c: "#e6edf3", w: 700 })}${rozet(295, 205, true, "Doğru: çentik aynalanmış")}
        ${parca(450, 50, "don", KIR)}${t(515, 30, "Kopya (döndürülmüş)", { c: "#e6edf3", w: 700 })}${rozet(515, 205, false, "Yanlış: aynı parça döndü")}`);
    },

    "ayna-duzlem": (p) =>
      svg(p, "0 0 560 250", `
      <rect x="100" y="60" width="360" height="120" fill="#1d2735" stroke="${GRI}" stroke-width="1.5"/>
      ${t(200, 168, "şase", { s: 11 })}
      <rect x="120" y="80" width="40" height="60" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="2"/>${t(140, 72, "sol parça", { s: 10 })}
      <line x1="240" y1="20" x2="240" y2="215" stroke="${KIR}" stroke-width="1.5" stroke-dasharray="8 4"/>
      <line x1="280" y1="20" x2="280" y2="215" stroke="${YES}" stroke-width="1.5" stroke-dasharray="8 4"/>
      ${t(236, 30, "montajın sağ düzlemi", { a: "end", c: KIR, s: 11 })}${t(284, 30, "gerçek simetri düzlemi", { a: "start", c: YES, s: 11 })}
      <rect x="320" y="80" width="40" height="60" fill="${KIR}" opacity=".35" stroke="${KIR}" stroke-width="2" stroke-dasharray="5 3"/>
      <rect x="400" y="80" width="40" height="60" fill="url(#${p}tr)" stroke="${YES}" stroke-width="2"/>
      ${olcu(p, 360, 150, 400, 150)}${t(380, 162, "40 mm kayık", { c: A, s: 10 })}
      ${rozet(170, 235, false, "Orijin düzlemine göre")}${rozet(420, 235, true, "Simetri düzlemine göre")}`),

    "cogaltma": (p) =>
      svg(p, "0 0 560 230", `
      ${[0, 1]
        .map((k) => {
          const y = k ? 135 : 30;
          const ok = k === 1;
          const delik = (i) => 60 + i * 86;
          const civata = (i) => (ok ? delik(i) : 60 + i * 92);
          return `<rect x="30" y="${y}" width="480" height="50" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>
            ${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${delik(i)}" cy="${y + 25}" r="11" fill="#0d1117" stroke="${GRI}"/><circle cx="${civata(i)}" cy="${y + 25}" r="7" fill="${ok ? YES : KIR}" opacity=".9"/>`).join("")}
            ${rozet(270, y + 70, ok, ok ? "Desen yönlendirmeli: deliklere bağlı" : "Elle aralık: her cıvatada kayma büyür")}`;
        })
        .join("")}`),

    "esnek-montaj": (p) =>
      svg(p, "0 0 560 220", `
      <rect x="40" y="80" width="200" height="60" rx="6" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
      ${t(140, 110, "silindir gövdesi", { s: 11 })}
      <rect x="240" y="100" width="120" height="20" fill="#9aa7b4"/>
      <rect x="360" y="85" width="40" height="50" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>
      <rect x="240" y="100" width="240" height="20" fill="none" stroke="${A}" stroke-dasharray="5 3"/>
      <rect x="480" y="85" width="40" height="50" fill="none" stroke="${A}" stroke-dasharray="5 3"/>
      ${olcu(p, 400, 60, 520, 60)}${t(460, 46, "strok", { c: A, s: 11 })}
      ${t(380, 160, "kapalı", { s: 11 })}${t(500, 160, "açık", { s: 11, c: A })}
      ${t(280, 195, "Sınır ilişkisi: 0 – strok mm → parça bu aralıkta sürüklenebilir", { s: 12, c: "#e6edf3" })}`),

    "montaj-agaci": () => `<div class="mk-agac">${[
      [0, "Makine (ana montaj)", ""],
      [1, "Şase", "kaynaklı alt montaj · orijinde, tek sabit parça"],
      [1, "Tahrik modülü", "alt montaj · rijit"],
      [2, "Redüktörlü motor", "satın alınan · basitleştirilmiş model"],
      [2, "Kaplin, yatak blokları", "katalog parçaları"],
      [1, "İtici grubu", "alt montaj · esnek · sınır ilişkili silindir"],
      [1, "Yan sac sağ / sol", "karşı el · ayrı dosya ve parça numarası"],
      [1, "Bağlantı elemanları", "kütüphaneden · desen yönlendirmeli çoğaltma"],
    ].map(([d, ad, not]) => `<div style="padding-left:${d * 26}px"><b>${d ? "└ " : ""}${ad}</b>${not ? `<span>${not}</span>` : ""}</div>`).join("")}</div>`,

    "girisim": (p) =>
      svg(p, "0 0 600 250", `
      <rect x="30" y="60" width="200" height="70" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>${t(80, 48, "profil", { s: 11 })}
      <rect x="170" y="100" width="90" height="110" fill="#24303f" stroke="${GRI}" stroke-width="1.5" opacity=".9"/>${t(215, 222, "braket", { s: 11 })}
      <rect x="170" y="100" width="60" height="30" fill="${KIR}" opacity=".85"/>
      <path d="M200,115 L280,40" stroke="${KIR}" stroke-width="1.2"/>${t(284, 34, "girişim hacmi", { a: "start", c: KIR, s: 11, w: 700 })}
      <rect x="320" y="60" width="260" height="170" rx="8" fill="#0d1117" stroke="#2a3442"/>
      ${t(334, 80, "Girişim sonuçları", { a: "start", c: "#e6edf3", w: 700, s: 12 })}
      ${[
        ["Profil ↔ Braket", "1.800 mm³", "gerçek çakışma", KIR, "✗"],
        ["Cıvata M8 ↔ Dişli delik", "diş", "beklenen", YES, "✓"],
        ["Burç ↔ Gövde", "sıkı geçme", "beklenen", YES, "✓"],
        ["Silindir ↔ Kapak", "0,6 mm³", "gerçek çakışma", KIR, "✗"],
      ].map(([a, h, d, c, i], k) => `${t(334, 108 + k * 32, i + " " + a, { a: "start", c, s: 11, w: 600 })}${t(566, 108 + k * 32, h, { a: "end", s: 10, m: 1 })}${t(348, 122 + k * 32, d, { a: "start", s: 10 })}`).join("")}`),

    "delik-hizalama": (p) =>
      svg(p, "0 0 580 230", `
      ${[0, 300]
        .map((dx, i) => {
          const ok = i === 1;
          const kac = ok ? 0 : 9;
          return `
          <rect x="${dx + 30}" y="50" width="220" height="40" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>
          <rect x="${dx + 30}" y="90" width="220" height="40" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
          ${[90, 190].map((x) => `
            <rect x="${dx + x - 9}" y="50" width="18" height="40" fill="#0d1117"/>
            <rect x="${dx + x - 9 + kac}" y="90" width="18" height="40" fill="#0d1117"/>
            <line x1="${dx + x}" y1="35" x2="${dx + x}" y2="95" stroke="${MAVI}" stroke-dasharray="6 3"/>
            <line x1="${dx + x + kac}" y1="85" x2="${dx + x + kac}" y2="145" stroke="${ok ? MAVI : KIR}" stroke-dasharray="6 3"/>`).join("")}
          ${t(dx + 140, 26, "üst parça", { s: 10 })}${t(dx + 140, 158, "alt parça", { s: 10 })}
          ${ok ? "" : t(dx + 140, 178, "eksenler 0,8 mm kaçık: cıvata girmez", { c: KIR, s: 11 })}
          ${rozet(dx + 140, 205, ok, ok ? "Eksenler çakışık" : "Delikler hizasız")}`;
        })
        .join("")}`),

    // ---------- GD&T ----------
    "gdt-cerceve": (p) =>
      svg(p, "0 0 600 290", `
      <rect x="60" y="40" width="380" height="46" fill="#0d1117" stroke="#e6edf3" stroke-width="1.6"/>
      ${[[60, 120], [120, 230], [230, 290], [290, 340], [340, 390], [390, 440]].map(([a, b]) => `<line x1="${b}" y1="40" x2="${b}" y2="86" stroke="#e6edf3" stroke-width="1.6"/>`).join("")}
      <circle cx="90" cy="63" r="12" fill="none" stroke="#e6edf3" stroke-width="1.6"/><line x1="90" y1="45" x2="90" y2="81" stroke="#e6edf3" stroke-width="1.6"/><line x1="72" y1="63" x2="108" y2="63" stroke="#e6edf3" stroke-width="1.6"/>
      ${t(175, 64, "Ø0,2", { c: "#e6edf3", s: 20, w: 700, m: 1 })}
      <circle cx="260" cy="63" r="13" fill="none" stroke="#e6edf3" stroke-width="1.6"/>${t(260, 64, "M", { c: "#e6edf3", s: 15, w: 700 })}
      ${t(315, 64, "A", { c: "#e6edf3", s: 20, w: 700, m: 1 })}${t(365, 64, "B", { c: "#e6edf3", s: 20, w: 700, m: 1 })}${t(415, 64, "C", { c: "#e6edf3", s: 20, w: 700, m: 1 })}
      ${[[90, "1", "Karakteristik", "konum", 3], [175, "2", "Tolerans bölgesi", "Ø = silindirik", 2], [260, "3", "Malzeme şartı", "Ⓜ maks. malzeme", 1], [365, "4", "Referanslar", "1. A · 2. B · 3. C", 0]].map(([x, n, a, b, k]) => { const y = 125 + k * 35; return `<line x1="${x}" y1="90" x2="${x}" y2="${y - 12}" stroke="${A}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="11" fill="${A}"/>${t(x, y + 1, n, { c: "#111", w: 800, s: 12 })}${t(x + 16, y - 6, a, { a: "start", c: "#e6edf3", w: 600, s: 12 })}${t(x + 16, y + 10, b, { a: "start", s: 11 })}`; }).join("")}
      ${t(470, 58, "Deliğin ekseni,", { a: "start", s: 11 })}${t(470, 74, "A-B-C'ye göre", { a: "start", s: 11 })}${t(470, 90, "Ø0,2 silindir içinde", { a: "start", s: 11 })}
      ${t(300, 272, "Konum (⌖) toleransı her zaman teorik tam ölçüyle [50] birlikte verilir.", { s: 11, c: A })}`),

    "gdt-semboller": () => `<div class="mk-tip">
      <div class="mk-tip-bas iki"><span>Sembol · tolerans</span><span>Tipik kullanım</span></div>
      ${[
        ["⏥ Düzlemsellik", "Montaj yüzeyleri, ray ve kızak oturma yüzeyleri (referans gerekmez)"],
        ["⌖ Konum", "Cıvata ve pim delik grupları, konumlama delikleri"],
        ["⊥ Diklik", "Flanş yüzeyi ile delik ekseni, braket ayakları"],
        ["∥ Paralellik", "Karşılıklı yatak yüzeyleri, iki lineer ray yüzeyi"],
        ["↗ Salgı (radyal / eksenel)", "Dönen miller, kasnak ve dişli oturma yüzeyleri"],
        ["◎ Eş eksenlilik", "Rulman yatakları, kademe çapları"],
        ["⌒ Profil", "Serbest formlu yüzeyler, kam profilleri, lazer kesim konturları"],
      ].map(([a, b]) => `<div class="mk-tip-sat iki"><b>${a}</b><span>${b}</span></div>`).join("")}
    </div>`,

    // ---------- Sac Metal ----------
    "sac-kurallar": (p) =>
      svg(p, "0 0 600 270", `
      <path d="M40,60 h400 v150 h-400 z" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
      <line x1="40" y1="110" x2="440" y2="110" stroke="${MAVI}" stroke-width="1.2" stroke-dasharray="8 4"/>${t(434, 102, "büküm çizgisi", { a: "end", c: MAVI, s: 11 })}
      <rect x="300" y="60" width="8" height="38" fill="#0d1117" stroke="${GRI}"/>${t(304, 50, "rahatlatma", { s: 10 })}
      <circle cx="120" cy="150" r="10" fill="#0d1117" stroke="${YES}" stroke-width="1.5"/>
      ${olcu(p, 145, 110, 145, 140)}${t(152, 125, "≥ 2t + r", { a: "start", c: A, s: 12, w: 700, m: 1 })}
      <circle cx="230" cy="118" r="10" fill="#0d1117" stroke="${KIR}" stroke-width="1.5"/>${t(230, 92, "✗ ovalleşir", { c: KIR, s: 11, w: 700 })}
      <circle cx="390" cy="185" r="8" fill="#0d1117" stroke="${YES}" stroke-width="1.5"/>
      ${olcu(p, 405, 185, 440, 185)}${t(400, 236, "kenar ≥ 1,5–2t", { c: A, s: 12, w: 700, m: 1 })}
      ${olcu(p, 30, 60, 30, 110)}${t(48, 85, "flanş", { a: "start", c: A, s: 11, w: 700 })}
      ${t(120, 250, "flanş ≥ 0,7·V + t", { c: A, s: 12, w: 700, m: 1 })}
      <g transform="translate(475,40)"><path d="M0,90 h90 M0,90 v-70" stroke="${GRI}" stroke-width="6" fill="none" stroke-linejoin="round"/>${t(45, 108, "büküm sonrası", { s: 10 })}</g>`),

    "sac-centik": (p) =>
      svg(p, "0 0 600 250", `
      ${/* 1) çentiksiz */ ""}
      <g transform="translate(20,30)">
        <path d="M0,0 h160 v150 h-160 z" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
        <line x1="0" y1="50" x2="90" y2="50" stroke="${MAVI}" stroke-width="1.2" stroke-dasharray="7 4"/>
        <line x1="90" y1="0" x2="90" y2="50" stroke="${GRI}" stroke-width="1.5"/>
        <path d="M90,50 l6,6 l-5,4 l7,7 l-4,5" fill="none" stroke="${KIR}" stroke-width="2"/>
        ${t(80, 178, "Çentiksiz", { c: "#e6edf3", w: 600, s: 12.5 })}
        ${rozet(80, 200, false, "büküm ucu yırtılır")}
      </g>
      ${/* 2) rahatlatma çentiği */ ""}
      <g transform="translate(220,30)">
        <path d="M0,0 h80 v62 a5,5 0 0 0 10,0 v-62 h70 v150 h-160 z" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
        <line x1="0" y1="50" x2="80" y2="50" stroke="${MAVI}" stroke-width="1.2" stroke-dasharray="7 4"/>
        ${olcu(p, 80, -10, 90, -10)}${t(116, -12, "≥ t", { c: A, s: 11.5, w: 700, m: 1 })}
        ${olcu(p, 102, 0, 102, 67)}${t(108, 36, "≥ r + t", { a: "start", c: A, s: 11.5, w: 700, m: 1 })}
        ${t(80, 178, "Rahatlatma çentiği", { c: "#e6edf3", w: 600, s: 12.5 })}
        ${rozet(80, 200, true, "serbest bükülür")}
      </g>
      ${/* 3) köşe çentiği */ ""}
      <g transform="translate(420,30)">
        <path d="M40,0 H160 V150 H0 V40 H24 A16,16 0 1 0 40,24 Z" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
        <line x1="0" y1="40" x2="160" y2="40" stroke="${MAVI}" stroke-width="1.2" stroke-dasharray="7 4"/>
        <line x1="40" y1="0" x2="40" y2="150" stroke="${MAVI}" stroke-width="1.2" stroke-dasharray="7 4"/>
        ${t(100, 20, "üst flanş", { s: 10.5 })}${t(20, 100, "yan flanş", { s: 10.5 })}
        ${t(66, 64, "Ø ≥ 2(r + t)", { a: "start", c: A, s: 11, w: 700, m: 1 })}
        ${t(80, 178, "Köşe çentiği", { c: "#e6edf3", w: 600, s: 12.5 })}
        ${rozet(80, 200, true, "flanşlar çakışmaz")}
      </g>`),

    // ---------- Tasarım otomasyonu ----------
    "otomasyon-akis": () => `<div class="mk-adim">${[
      ["1", "Girdiler", "Boy, genişlik, kapasite, opsiyonlar: satış formu veya müşteri talebi."],
      ["2", "Kurallar", "Ölçü ilişkileri, profil ve motor seçimi, adet hesapları, geçerli aralıklar."],
      ["3", "Model", "Parça ve montajlar kurallara göre oluşturulur, opsiyonlar açılır/kapanır."],
      ["4", "Çıktılar", "Teknik resim, DXF açınım, BOM, kesim listesi otomatik üretilir."],
      ["5", "Teklif", "Ağırlık, malzeme ve işçilikten maliyet ve teklif belgesi."],
    ].map(([n, b, a]) => `<div><span>${n}</span><b>${b}</b><p>${a}</p></div>`).join("")}</div>`,

    // Kütüphane kartı için: tasarım otomasyonu akışı (SVG)
    "tasarim-otomasyonu-kapak": (p) =>
      svg(p, "0 0 600 220", `
      ${["Girdiler", "Kurallar", "Model", "Çıktılar"].map((ad, i) => {
        const x = 20 + i * 148;
        return `<rect x="${x}" y="80" width="116" height="60" rx="6" fill="#24303f" stroke="${i === 1 ? A : GRI}" stroke-width="1.5"/>
          ${t(x + 58, 104, ad, { c: "#e6edf3", w: 600, s: 14 })}
          ${t(x + 58, 124, ["boy · kapasite", "ilişkiler · seçim", "parça · montaj", "resim · DXF · BOM"][i], { s: 10.5 })}
          ${i < 3 ? `<line x1="${x + 118}" y1="110" x2="${x + 146}" y2="110" stroke="${A}" stroke-width="1.6" marker-end="url(#${p}ok)"/>` : ""}`;
      }).join("")}
      ${t(300, 40, "SolidWorks · VBA · DriveWorks", { c: A, w: 700, s: 13, m: true })}
      ${t(300, 180, "Kurallar bir kez yazılır, her yeni sipariş dakikalar içinde modellenir", { s: 11.5 })}`),

    // Kütüphane kartı için: step ve servo tork-hız eğrileri
    "motor-secimi-kapak": (p) =>
      svg(p, "0 0 600 220", `
      <line x1="70" y1="185" x2="560" y2="185" stroke="${GRI}" stroke-width="1.2"/>
      <line x1="70" y1="185" x2="70" y2="25" stroke="${GRI}" stroke-width="1.2"/>
      ${t(560, 202, "hız [d/d]", { a: "end", s: 11 })}
      ${t(78, 20, "tork", { a: "start", s: 11 })}
      <path d="M72,50 C170,52 220,90 300,135 S440,178 540,182" fill="none" stroke="${KIR}" stroke-width="2.4"/>
      <path d="M72,95 L400,95 C440,96 470,130 520,165" fill="none" stroke="${MAVI}" stroke-width="2.4"/>
      <path d="M72,60 L330,60 C360,62 380,80 400,95" fill="none" stroke="${MAVI}" stroke-width="1.4" stroke-dasharray="5 4"/>
      ${t(180, 40, "Step: düşük hızda yüksek tork, hız artınca hızla düşer", { c: KIR, a: "start", s: 11.5 })}
      ${t(420, 84, "Servo: geniş hız aralığında sabit tork", { c: MAVI, a: "end", s: 11.5 })}
      ${t(230, 72, "tepe tork", { c: MAVI, s: 10.5 })}`),

    // ---------- Teknik resim ----------
    "resim-olcu": (p) =>
      svg(p, "0 0 600 220", `
      ${[0, 300].map((ox, k) => `
        <rect x="${ox + 30}" y="70" width="240" height="60" fill="#24303f" stroke="${GRI}" stroke-width="1.5"/>
        <line x1="${ox + 110}" y1="70" x2="${ox + 110}" y2="130" stroke="${GRI}" stroke-dasharray="4 3"/><line x1="${ox + 190}" y1="70" x2="${ox + 190}" y2="130" stroke="${GRI}" stroke-dasharray="4 3"/>
        ${olcu(p, ox + 30, 52, ox + 110, 52)}${t(ox + 70, 42, "80", { c: A, m: 1, w: 700 })}
        ${k === 0 ? `${olcu(p, ox + 110, 52, ox + 190, 52)}${t(ox + 150, 42, "80", { c: KIR, m: 1, w: 700 })}` : `${t(ox + 150, 42, "(80)", { c: GRI, m: 1 })}`}
        ${olcu(p, ox + 190, 52, ox + 270, 52)}${t(ox + 230, 42, "80", { c: A, m: 1, w: 700 })}
        ${olcu(p, ox + 30, 152, ox + 270, 152)}${t(ox + 150, 166, "240 ±0,2", { c: A, m: 1, w: 700 })}
        ${rozet(ox + 150, 198, k === 1, k === 0 ? "kapalı zincir: toleranslar çelişir" : "bir ölçü referans (parantez)")}`).join("")}`),

    // ---------- Kaynak ----------
    "kaynak-sembol": (p) =>
      svg(p, "0 0 600 240", `
      <path d="M60,200 h160 v-120 h-20 v100 h-140 z" fill="url(#${p}tr)" stroke="${GRI}" stroke-width="1.5"/>
      <path d="M200,180 l-22,0 l22,-22 z" fill="${A}" opacity=".9"/>
      <line x1="290" y1="90" x2="206" y2="162" stroke="#e6edf3" stroke-width="1.6" marker-end="url(#${p}ok)"/>
      <line x1="290" y1="90" x2="500" y2="90" stroke="#e6edf3" stroke-width="1.6"/>
      <line x1="290" y1="98" x2="500" y2="98" stroke="#e6edf3" stroke-width="1" stroke-dasharray="6 4"/>
      <path d="M360,90 v-22 l22,22 z" fill="none" stroke="#e6edf3" stroke-width="1.6"/>
      ${t(350, 76, "a4", { a: "end", c: "#e6edf3", s: 15, w: 700, m: 1 })}${t(390, 76, "4 × 50 (100)", { a: "start", c: "#e6edf3", s: 13, m: 1 })}
      <circle cx="290" cy="90" r="7" fill="none" stroke="#e6edf3" stroke-width="1.4"/>
      ${t(372, 128, "köşe kaynağı (ok tarafı)", { s: 11, c: A })}
      ${t(312, 150, "a4: dikiş kalınlığı 4 mm", { a: "start", s: 11 })}${t(312, 168, "4 × 50 (100): 4 dikiş, 50 mm, 100 mm aralık", { a: "start", s: 11 })}${t(312, 186, "○: çevre kaynağı (her yer)", { a: "start", s: 11 })}
      ${t(140, 222, "parça kesiti ve dikiş", { s: 11 })}`),

    // ---------- Motor seçimi ----------
    "motor-karsilastirma": () => `<div class="mk-tip">
      <div class="mk-tip-bas uc"><span>Kriter</span><span>Step motor</span><span>Servo motor</span><span>Asenkron + sürücü</span></div>
      ${[
        ["Düşük devirde tork", 5, 4, 3],
        ["Yüksek devirde tork", 1, 5, 4],
        ["Konumlama hassasiyeti", 3, 5, 1],
        ["Dinamik (hızlanma)", 2, 5, 2],
        ["Konum geri bildirimi", 1, 5, 2],
        ["Maliyet avantajı", 5, 1, 4],
        ["Kurulum ve ayar kolaylığı", 4, 2, 5],
      ].map(([a, x, y, z]) => `<div class="mk-tip-sat uc"><b>${a}</b>${bar(x)}${bar(y, MAVI)}${bar(z, YES)}</div>`).join("")}
    </div>`,
  };
})();
