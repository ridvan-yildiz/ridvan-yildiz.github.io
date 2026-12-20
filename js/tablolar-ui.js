// Tablolar sayfası: sekmeler, ölçüye göre bulma ve metin arama
{
  const tabBar = document.getElementById("tablo-tabs");
  const alan = document.getElementById("tablo-alan");
  const sayi = (s) => parseFloat(String(s).replace(",", ".").replace("−", "-"));
  const fmt3 = (x) => x.toLocaleString("tr-TR", { minimumFractionDigits: 3, maximumFractionDigits: 3 });

  // Filtre eşleştirme
  function uyar(tip, hucre, x) {
    if (tip === "esit") return sayi(hucre) === x;
    if (tip === "metrik") return hucre.toUpperCase() === "M" + String(x).replace(".", ",");
    if (tip === "aralik") {
      const [a, b] = hucre.split("–").map(sayi);
      return x > a && x <= b;
    }
    return true;
  }

  // "+21 / 0" → gerçek sınırlar
  function limit(x, sapma) {
    const [ust, alt] = sapma.split("/").map((p) => sayi(p.trim()) / 1000);
    return `${fmt3(x + alt)} – ${fmt3(x + ust)}`;
  }

  const GRUPLAR = typeof TABLO_GRUPLARI !== "undefined" ? TABLO_GRUPLARI : [];
  const grubu = (id) => GRUPLAR.find((g) => g.alt.some(([a]) => a === id));
  const secili = {}; // grup id → gösterilen alt tablo

  TABLOLAR.forEach((t, i) => {
    const g = grubu(t.id);
    if (!g || !tabBar.querySelector(`[data-tab="${g.id}"]`)) {
      const btn = document.createElement("button");
      btn.className = "calc-tab" + (i === 0 ? " active" : "");
      btn.dataset.tab = g ? g.id : t.id;
      btn.textContent = g ? g.ad : t.ad;
      tabBar.appendChild(btn);
      if (g) secili[g.id] = g.alt[0][0];
    }
    const secici = g
      ? `<div class="alt-secici" role="tablist">${g.alt
          .map(([id, ad]) => `<button type="button" data-alt="${id}"${id === t.id ? ' class="active" aria-selected="true"' : ""}>${ad}</button>`)
          .join("")}</div>`
      : "";

    const ham = (typeof TABLO_GORSELLERI !== "undefined" && TABLO_GORSELLERI[t.id]) || "";
    // Her çizimin işaretçi kimlikleri benzersiz olmalı (gizli sekmelerde de doğru çizilsin)
    const gorsel = ham.replace(/id="(ok|tarama)"/g, `id="$1-${t.id}"`).replace(/url\(#(ok|tarama)\)/g, `url(#$1-${t.id})`);
    const sec = document.createElement("section");
    sec.className = "calc tablo";
    sec.id = "tab-" + t.id;
    sec.hidden = i !== 0;
    sec.innerHTML = `${secici}
      <div class="tablo-head${gorsel ? " has-gorsel" : ""}">
        <div>
          <h2>${t.ad}</h2>
          <p class="calc-note">${t.aciklama}</p>
          <div class="fields tablo-bul">
            ${(t.filtreler || [])
              .map((f, k) => `<label><span>${f[0]}</span><input id="${t.id}-f${k}" type="number" step="any" inputmode="decimal" placeholder="—" /></label>`)
              .join("")}
            <label><span>Tabloda ara</span><input id="${t.id}-ara" type="search" placeholder="ör. ${t.satirlar[0][0]}" /></label>
          </div>
        </div>
        ${gorsel ? `<figure class="tablo-gorsel">${gorsel}</figure>` : ""}
      </div>
      <div class="tablo-sonuc" id="${t.id}-sonuc"></div>
      <div class="scroll tablo-wrap">
        <table>
          <thead><tr>${t.kolonlar.map((k) => `<th>${k}</th>`).join("")}</tr></thead>
          <tbody id="${t.id}-govde"></tbody>
        </table>
      </div>
      <p class="calc-note">${t.not}</p>`;
    alan.appendChild(sec);

    const ciz = () => {
      const filtre = (t.filtreler || [])
        .map((f, k) => [f, parseFloat(document.getElementById(`${t.id}-f${k}`).value)])
        .filter(([, x]) => Number.isFinite(x));
      const ara = document.getElementById(`${t.id}-ara`).value.trim().toLocaleLowerCase("tr");
      const aktif = filtre.length || ara;
      const satirlar = t.satirlar.filter(
        (r) => filtre.every(([f, x]) => uyar(f[2], r[f[1]], x)) && (!ara || r.join(" ").toLocaleLowerCase("tr").includes(ara))
      );
      document.getElementById(`${t.id}-govde`).innerHTML = satirlar
        .map((r) => `<tr${aktif ? ' class="eslesme"' : ""}>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
        .join("") || `<tr><td colspan="${t.kolonlar.length}" class="bos">Eşleşen kayıt yok. Değerleri kontrol edin veya filtreyi temizleyin.</td></tr>`;

      let sonuc = "";
      if (aktif) sonuc = `<p class="calc-note"><b>${satirlar.length}</b> kayıt bulundu.</p>`;
      if (t.limitHesapla && filtre.length && satirlar.length === 1) {
        const x = filtre[0][1];
        sonuc += `<div class="limitler"><h3>Ø${String(x).replace(".", ",")} için gerçek sınır ölçüleri [mm]</h3><div class="limit-grid">${t.kolonlar
          .slice(1)
          .map((k, j) => `<div><span>Ø${String(x).replace(".", ",")} ${k.split(" ")[0]}</span><b>${limit(x, satirlar[0][j + 1])}</b></div>`)
          .join("")}</div></div>`;
      }
      document.getElementById(`${t.id}-sonuc`).innerHTML = sonuc;
    };
    sec.addEventListener("input", ciz);
    ciz();
  });

  // Sekmeler (gruplu tablolar tek sekmede, üstteki seçiciyle değişir)
  const tabs = tabBar.querySelectorAll(".calc-tab");
  const goster = (ad) => {
    const g = GRUPLAR.find((x) => x.id === ad) || grubu(ad);
    const tablo = g ? (g.id === ad ? secili[g.id] : ad) : ad;
    if (g) secili[g.id] = tablo;
    const sekme = g ? g.id : ad;
    tabs.forEach((b) => b.classList.toggle("active", b.dataset.tab === sekme));
    alan.querySelectorAll(".calc").forEach((s) => (s.hidden = s.id !== "tab-" + tablo));
  };
  tabs.forEach((b) =>
    b.addEventListener("click", () => {
      goster(b.dataset.tab);
      history.replaceState(null, "", "#" + b.dataset.tab);
    })
  );
  alan.addEventListener("click", (e) => {
    const b = e.target.closest("[data-alt]");
    if (!b) return;
    goster(b.dataset.alt);
    history.replaceState(null, "", "#" + b.dataset.alt);
  });
  const bas = location.hash.slice(1);
  if (TABLOLAR.some((t) => t.id === bas) || GRUPLAR.some((g) => g.id === bas)) goster(bas);
}
