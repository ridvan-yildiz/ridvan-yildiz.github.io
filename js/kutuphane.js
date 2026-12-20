// Bilgi Kütüphanesi: liste sayfası ve makale sayfası
{
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tarihYaz = (t) => {
    const [y, a, g] = t.split("-").map(Number);
    return new Date(y, a - 1, g).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  };
  // Liste filtresi için kategoriler gruplanır (makale kendi kategorisini korur)
  const GRUP = {
    "Tasarım Yaklaşımı": "Tasarım", "Teknik Resim": "Tasarım", "CAD ve Tasarım Otomasyonu": "Tasarım",
    "Tolerans ve GD&T": "Tolerans ve GD&T",
    "Malzeme": "Malzeme ve İmalat", "Sac Metal": "Malzeme ve İmalat", "İmalat": "Malzeme ve İmalat",
    "Makine Elemanları": "Makine Elemanları", "Tahrik Sistemleri": "Makine Elemanları",
  };
  const grup = (m) => GRUP[m.kategori] || m.kategori;
  // Kartın üstündeki çizim: makalenin ilk SVG görseli
  const kapak = (m) => {
    if (typeof MAKALE_GORSELLERI === "undefined") return "";
    const ids = [m.slug + "-kapak", ...[...m.icerik.matchAll(/data-fig="([^"]+)"/g)].map((x) => x[1])];
    for (const id of ids) {
      const f = MAKALE_GORSELLERI[id];
      const h = f ? f("k-" + m.slug + "-") : "";
      if (h.trimStart().startsWith("<svg")) return h;
    }
    return "";
  };
  const kart = (m, one) => {
    const g = kapak(m);
    return `
    <a class="card mk-kart${one ? " one" : ""}" href="makale.html?m=${encodeURIComponent(m.slug)}">
      ${g ? `<div class="mk-kapak" aria-hidden="true">${g}</div>` : ""}
      <div class="card-body">
        <span class="mk-kat">${esc(m.kategori)}</span>
        <h3>${esc(m.baslik)}</h3>
        <p>${esc(m.ozet)}</p>
        <span class="mk-alt">${m.okuma} dk okuma</span>
      </div>
    </a>`;
  };

  // ---------- Liste ----------
  const liste = document.getElementById("mk-liste");
  if (liste) {
    const katlar = ["Tümü", ...new Set(MAKALELER.map(grup))];
    let secili = "Tümü";
    const katBar = document.getElementById("mk-kat");
    katBar.innerHTML = katlar.map((k, i) => `<button type="button" class="${i ? "" : "active"}" data-k="${esc(k)}">${esc(k)}</button>`).join("");
    const ciz = () => {
      const q = document.getElementById("mk-ara").value.trim().toLocaleLowerCase("tr");
      const sonuc = MAKALELER.filter(
        (m) =>
          (secili === "Tümü" || grup(m) === secili) &&
          (!q || [m.baslik, m.ozet, m.kategori, ...m.etiketler, m.icerik.replace(/<[^>]+>/g, " ")].join(" ").toLocaleLowerCase("tr").includes(q))
      );
      liste.innerHTML = sonuc.map((m, i) => kart(m, i === 0 && secili === "Tümü" && !q)).join("") || `<p class="calc-note">Aramanıza uygun makale bulunamadı.</p>`;
    };
    katBar.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      secili = b.dataset.k;
      katBar.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
      ciz();
    });
    document.getElementById("mk-ara").addEventListener("input", ciz);
    ciz();
  }

  // ---------- Makale ----------
  const kok = document.getElementById("makale");
  if (kok) {
    const slug = new URLSearchParams(location.search).get("m") || MAKALELER[0].slug;
    const m = MAKALELER.find((x) => x.slug === slug);
    if (!m) {
      kok.innerHTML = `<section class="p-hero"><div class="container"><a class="back" href="kutuphane.html">← Kütüphane</a><h1>Makale bulunamadı</h1></div></section>`;
    } else {
      document.title = `${m.baslik} | Rıdvan Yıldız`;
      const govde = document.createElement("div");
      govde.innerHTML = m.icerik;
      // Görselleri yerleştir
      govde.querySelectorAll("figure[data-fig]").forEach((f) => {
        const g = typeof MAKALE_GORSELLERI !== "undefined" && MAKALE_GORSELLERI[f.dataset.fig];
        if (g) f.innerHTML = g(f.dataset.fig) + (f.dataset.cap ? `<figcaption>${esc(f.dataset.cap)}</figcaption>` : "");
        f.classList.add("mk-fig");
      });
      const basliklar = [...govde.querySelectorAll("h2[id]")];
      const digerleri = MAKALELER.filter((x) => x.slug !== m.slug);
      kok.innerHTML = `
        <section class="p-hero">
          <div class="container mk-dar">
            <a class="back" href="kutuphane.html">← Bilgi Kütüphanesi</a>
            <span class="mk-kat">${esc(m.kategori)}</span>
            <h1>${esc(m.baslik)}</h1>
            <p class="lead">${esc(m.ozet)}</p>
            <p class="mk-meta">Rıdvan Yıldız · ${tarihYaz(m.tarih)} · ${m.okuma} dk okuma</p>
          </div>
        </section>
        ${basliklar.length ? `<nav class="mk-icindekiler"><div class="container mk-dar scroll">${basliklar.map((h) => `<a href="#${h.id}">${esc(h.textContent)}</a>`).join("")}</div></nav>` : ""}
        <article class="container mk-dar makale-govde">${govde.innerHTML}</article>
        ${digerleri.length ? `<section class="container mk-dar mk-diger"><h2>Diğer makaleler</h2><div class="grid mk-grid">${digerleri.slice(0, 3).map((x) => kart(x)).join("")}</div></section>` : ""}`;
    }
  }
}
