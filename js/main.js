// Ortak davranışlar + sayfa oluşturma

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (i) => String(i + 1).padStart(2, "0");

function placeholder(label, note) {
  return `<div class="ph"><span class="ph-num">${esc(label)}</span><span class="ph-note">${esc(note)}</span></div>`;
}


// Proje kartı çizimleri (gerçek görseller eklenene kadar)
const CIZIM = (() => {
  const L = 'stroke="#c9d0d6" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const F = 'fill="#2c3238"', K = 'fill="#ff4d40"', Y = 'fill="#3a4148"';
  const zemin = `<line x1="20" y1="178" x2="300" y2="178" stroke="#5b6670" stroke-width="2"/>`;
  const svg = (ic) => `<svg viewBox="0 0 320 200" aria-hidden="true">${ic}</svg>`;
  return {
    "robot-kol": svg(`${zemin}
      <path d="M110,178 h80 l-6,-16 h-68 z" ${F} ${L}/><path d="M124,162 v-30 c0,-14 52,-14 52,0 v30 z" ${Y} ${L}/>
      <path d="M140,128 L182,52 c4,-8 18,-6 18,4 L162,136 z" ${F} ${L}/><circle cx="150" cy="130" r="13" ${K} ${L}/>
      <path d="M186,44 L262,62 c8,2 8,16 -2,16 L186,66 z" ${F} ${L}/><circle cx="192" cy="54" r="11" ${K} ${L}/>
      <path d="M262,70 v22 M254,92 h16 M256,92 v16 M268,92 v16" ${L} fill="none"/><circle cx="262" cy="70" r="7" ${K} ${L}/>`),
    "konveyor-ayirma": svg(`${zemin}
      <rect x="30" y="112" width="250" height="20" rx="10" ${F} ${L}/><circle cx="40" cy="122" r="8" ${Y} ${L}/><circle cx="270" cy="122" r="8" ${Y} ${L}/>
      <path d="M60,132 v46 M250,132 v46" ${L}/>
      <rect x="70" y="88" width="26" height="24" ${Y} ${L}/><rect x="128" y="84" width="30" height="28" ${K} ${L}/><rect x="196" y="90" width="22" height="22" ${Y} ${L}/>
      <path d="M143,40 h0" ${L}/><rect x="122" y="30" width="42" height="18" rx="3" ${F} ${L}/><path d="M143,48 v20 M133,68 h20" ${L}/>
      <path d="M150,60 l0,0" ${L}/><circle cx="214" cy="60" r="6" fill="none" stroke="#86c1ea" stroke-width="2"/><path d="M214,66 l-6,22 M214,66 l6,22" stroke="#86c1ea" stroke-width="1.5" stroke-dasharray="3 3"/>`),
    "kartezyen-tezgah": svg(`${zemin}
      <path d="M40,170 h240 v8 h-240 z" ${F} ${L}/><path d="M60,170 v-110 M260,170 v-110" ${L}/>
      <rect x="52" y="46" width="216" height="18" rx="3" ${F} ${L}/>
      <rect x="146" y="64" width="30" height="40" rx="3" ${Y} ${L}/><path d="M161,104 v24" stroke="#ff4d40" stroke-width="4" stroke-linecap="round"/>
      <rect x="96" y="140" width="130" height="10" ${Y} ${L}/><path d="M70,150 h180" stroke="#86c1ea" stroke-width="1.5" stroke-dasharray="8 4 2 4"/>`),
    "pick-place-tutucu": svg(`${zemin}
      <rect x="120" y="24" width="80" height="36" rx="4" ${F} ${L}/><rect x="108" y="60" width="104" height="14" rx="3" ${Y} ${L}/>
      <path d="M118,74 h18 v66 h-10 l-8,-10 z" ${F} ${L}/><path d="M202,74 h-18 v66 h10 l8,-10 z" ${F} ${L}/>
      <rect x="138" y="114" width="44" height="40" ${K} ${L}/>
      <path d="M100,92 h12 M208,92 h12" ${L}/><path d="M96,88 l-8,4 l8,4 M224,88 l8,4 l-8,4" fill="none" stroke="#86c1ea" stroke-width="2"/>`),
    "mobil-robot": svg(`${zemin}
      <rect x="70" y="104" width="180" height="46" rx="8" ${F} ${L}/><rect x="88" y="86" width="120" height="18" rx="4" ${Y} ${L}/>
      <rect x="140" y="64" width="30" height="22" rx="4" ${F} ${L}/><circle cx="155" cy="64" r="8" ${K} ${L}/>
      <circle cx="104" cy="156" r="20" ${Y} ${L}/><circle cx="104" cy="156" r="6" fill="#c9d0d6"/><circle cx="216" cy="156" r="20" ${Y} ${L}/><circle cx="216" cy="156" r="6" fill="#c9d0d6"/>
      <path d="M155,56 m-40,-10 a50,50 0 0 1 80,0" fill="none" stroke="#86c1ea" stroke-width="1.5" stroke-dasharray="4 4"/>`),
  };
})();

function tagsHtml(list) {
  return `<div class="tags">${list.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
}

// Görseli veya videosu olan (ya da yayinda: true) proje yayında; olmayan "Hazırlanıyor" olarak görünür
const hazir = (p) => !!(p.yayinda || p.kapak || p.galeri.length || p.video || (p.videolar && p.videolar.length));
const HAZIR = typeof PROJELER !== "undefined" ? PROJELER.filter(hazir) : [];

// ---------- Ana sayfa: proje kartları ----------
function renderGrid() {
  const grid = document.getElementById("proje-grid");
  if (!grid) return;
  const sirali = [...HAZIR, ...PROJELER.filter((p) => !hazir(p))];
  grid.innerHTML = sirali.map((p, i) => hazir(p) ? `
    <a class="card reveal" href="proje.html?p=${encodeURIComponent(p.slug)}">
      ${p.kapak ? `<img class="cover" src="${esc(p.kapak)}" alt="${esc(p.baslik)}" loading="lazy" />` : (CIZIM[p.slug] ? `<div class="ph">${CIZIM[p.slug]}</div>` : placeholder(num(i), ""))}
      <div class="card-body">
        <h3>${esc(p.baslik)}</h3>
        <p>${esc(p.ozet)}</p>
        ${tagsHtml(p.etiketler)}
        <span class="more">Projeyi incele →</span>
      </div>
    </a>` : `
    <div class="card hazirlaniyor reveal" aria-disabled="true">
      ${CIZIM[p.slug] ? `<div class="ph">${CIZIM[p.slug]}</div>` : placeholder(num(i), "")}
      <div class="card-body">
        <h3>${esc(p.baslik)}</h3>
        <p>${esc(p.ozet)}</p>
        <span class="rozet">Hazırlanıyor</span>
      </div>
    </div>`).join("");
}

// ---------- Proje detay sayfası ----------
function renderDetail() {
  const root = document.getElementById("proje-detay");
  if (!root) return;
  const slug = new URLSearchParams(location.search).get("p");
  const i = HAZIR.findIndex((p) => p.slug === slug);
  if (i < 0) {
    const bekleyen = PROJELER.find((p) => p.slug === slug);
    if (bekleyen) {
      root.innerHTML = `<section class="p-hero"><div class="container"><a class="back" href="index.html#projeler">← Tüm projeler</a><h1>${esc(bekleyen.baslik)}</h1><p class="lead">Bu proje hazırlanıyor. Tasarım, render ve animasyonları tamamlandığında burada yayınlanacak.</p></div></section>`;
      return;
    }
    root.innerHTML = `<div class="container p-hero"><a class="back" href="index.html#projeler">← Tüm projeler</a><h1>Proje bulunamadı</h1></div>`;
    return;
  }
  const p = HAZIR[i];
  const prev = HAZIR[(i - 1 + HAZIR.length) % HAZIR.length];
  const next = HAZIR[(i + 1) % HAZIR.length];
  document.title = `${p.baslik} | Rıdvan Yıldız`;

  const galeri = p.galeri.length
    ? p.galeri.map((src) => `<img src="${esc(src)}" alt="${esc(p.baslik)}" loading="lazy" />`).join("")
    : [1, 2, 3].map((k) => placeholder(`R${k}`, "render eklenecek")).join("");

  let video = `<div class="video-wrap">${placeholder("▶", "animasyon eklenecek")}</div>`;
  const tekVideo = (src, kapak) => /youtube|youtu\.be|vimeo/.test(src)
    ? `<div class="video-wrap"><iframe src="${esc(src)}" allowfullscreen loading="lazy"></iframe></div>`
    : `<div class="video-wrap"><video src="${esc(src)}"${kapak ? ` poster="${esc(kapak)}"` : ""} autoplay muted loop playsinline controls preload="metadata"></video></div>`;
  if (p.videolar && p.videolar.length) {
    video = `<div class="video-liste">${p.videolar
      .map((v) => `<figure${v.genis ? ' class="genis"' : ""}>${tekVideo(v.src, v.kapak)}${v.baslik ? `<figcaption>${esc(v.baslik)}</figcaption>` : ""}</figure>`)
      .join("")}</div>`;
  } else if (p.video) {
    video = tekVideo(p.video, p.videoKapak);
  }

  const feaImgs = p.feaGorseller.length
    ? p.feaGorseller.map((src) => `<img src="${esc(src)}" alt="FEA" loading="lazy" />`).join("")
    : [placeholder("σ", "gerilme haritası"), placeholder("δ", "sehim haritası")].join("");

  const galeriVar = p.galeri.length > 0 || !p.yayinda;
  const videoVar = !!(p.video || (p.videolar && p.videolar.length)) || !p.yayinda;
  let bolum = 0;
  const no = () => num(bolum++);

  root.innerHTML = `
    <section class="p-hero">
      <div class="container">
        <a class="back" href="index.html#projeler">← Tüm projeler</a>
        <h1>${esc(p.baslik)}</h1>
        <p class="lead">${esc(p.ozet)}</p>
        <span class="status">${esc(p.durum)}</span>
      </div>
    </section>

    <div class="container p-layout">
      <div>
        <div class="p-section reveal">
          <h2><span class="n">${no()}</span> Amaç</h2>
          <p>${esc(p.amac)}</p>
        </div>

        ${galeriVar ? `<div class="p-section reveal">
          <h2><span class="n">${no()}</span> Tasarım ve Render</h2>
          <div class="gallery">${galeri}</div>
        </div>` : ""}

        ${videoVar ? `<div class="p-section reveal">
          <h2><span class="n">${no()}</span> Animasyon</h2>
          ${video}
        </div>` : ""}

        ${p.uygulamalar && p.uygulamalar.length ? `<div class="p-section reveal">
          <h2><span class="n">${no()}</span> Uygulamalar</h2>
          <div class="video-liste">${p.uygulamalar
            .map((u, k) => `<figure${p.uygulamalar.length % 2 && k === 0 ? ' class="genis"' : ""}>${tekVideo(u.src, u.kapak)}<figcaption><strong>${esc(u.baslik)}</strong><br>${esc(u.metin)}</figcaption></figure>`)
            .join("")}</div>
        </div>` : ""}

        <div class="p-section reveal">
          <h2><span class="n">${no()}</span> Mühendislik Kararları</h2>
          <div class="decisions">
            ${p.muhendislik.map((m) => `<div class="decision"><h3>${esc(m.baslik)}</h3><p>${esc(m.metin)}</p></div>`).join("")}
          </div>
        </div>

        ${p.fea === false ? "" : `<div class="p-section reveal">
          <h2><span class="n">${no()}</span> Sonlu Elemanlar Analizi (FEA)</h2>
          <p style="margin-bottom:18px">${esc(p.fea)}</p>
          <div class="gallery">${feaImgs}</div>
        </div>`}
      </div>

      <aside>
        <div class="spec-card">
          <h3>Teknik Özellikler</h3>
          <dl>${p.ozellikler.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          ${tagsHtml(p.etiketler)}
        </div>
      </aside>
    </div>

    ${HAZIR.length > 1 ? `<div class="container p-nav">
      <a href="proje.html?p=${encodeURIComponent(prev.slug)}">← ${esc(prev.baslik)}</a>
      <a href="proje.html?p=${encodeURIComponent(next.slug)}">${esc(next.baslik)} →</a>
    </div>` : `<div class="container p-nav"><a href="index.html#projeler">← Tüm projeler</a></div>`}`;
}

// ---------- Ortak ----------
function initCommon() {
  const yil = document.getElementById("yil");
  if (yil) yil.textContent = new Date().getFullYear();

  const btn = document.querySelector(".menu-btn");
  const links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => links.classList.toggle("open"));
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  const lb = document.getElementById("lightbox");
  if (lb) {
    document.querySelectorAll(".gallery img").forEach((img) =>
      img.addEventListener("click", () => { lb.querySelector("img").src = img.src; lb.classList.add("open"); }));
    lb.addEventListener("click", () => lb.classList.remove("open"));
  }
}

renderGrid();
renderDetail();
initCommon();
