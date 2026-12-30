// Mühendislik hesaplayıcıları
{
  const $ = (id) => document.getElementById(id);
  const val = (id) => parseFloat($(id).value) || 0;
  const fmt = (x, d = 1) =>
    Number.isFinite(x) ? x.toLocaleString("tr-TR", { maximumFractionDigits: d, minimumFractionDigits: 0 }) : "—";
  const row = (k, v, cls = "") => `<div class="out-row ${cls}"><span>${k}</span><b>${v}</b></div>`;
  const badge = (ok, okTxt, badTxt) => `<div class="verdict ${ok ? "ok" : "bad"}">${ok ? okTxt : badTxt}</div>`;

  // ---------- Sekmeler ----------
  // Sekme sırası: en çok kullanılandan en aza
  const SIRA = ["rulman", "mot", "mil", "pn", "hid", "vidali", "kay", "kesim", "pres", "yay"];
  const bar = document.querySelector(".calc-tabs");
  SIRA.forEach((id) => { const b = bar.querySelector(`[data-tab="${id}"]`); if (b) bar.appendChild(b); });
  const servo = bar.querySelector("a.calc-tab"); if (servo) bar.appendChild(servo); // ayrı sayfa bağlantısı sonda kalır
  const tabs = document.querySelectorAll(".calc-tab[data-tab]");
  function showTab(name) {
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    document.querySelectorAll(".calc").forEach((s) => (s.hidden = s.id !== "tab-" + name));
  }
  tabs.forEach((t) =>
    t.addEventListener("click", () => {
      showTab(t.dataset.tab);
      history.replaceState(null, "", "#" + t.dataset.tab);
    })
  );
  const start = location.hash.slice(1);
  if ([...tabs].some((t) => t.dataset.tab === start)) showTab(start);

  // ---------- Rulman ----------
  function rulman() {
    const p = val("r-tip"), Fr = val("r-fr"), Fa = val("r-fa"), X = val("r-x"), Y = val("r-y");
    const n = val("r-n"), C = val("r-c"), C0 = val("r-c0"), a1 = val("r-a1"), hedef = val("r-hedef");
    const P = Math.max(X * Fr + Y * Fa, Fr);
    const L10 = Math.pow(C / P, p);
    const L10h = (L10 * 1e6) / (60 * n);
    const Lnm = a1 * L10h;
    const Creq = P * Math.pow((hedef * 60 * n) / (a1 * 1e6), 1 / p);
    const P0 = Math.max(Fr, 0.6 * Fr + 0.5 * Fa);
    const s0 = C0 / P0;
    const oran = Math.min(Lnm / hedef, 2);
    $("r-out").innerHTML = `
      <h3>Sonuç</h3>
      ${badge(Lnm >= hedef, "Rulman hedef ömrü karşılıyor", "Rulman hedef ömrü karşılamıyor")}
      <div class="bar"><div style="width:${(oran / 2) * 100}%" class="${Lnm >= hedef ? "ok" : "bad"}"></div><i style="left:50%"></i></div>
      <p class="bar-cap">Hesaplanan ömür / hedef ömür (orta çizgi = hedef)</p>
      ${row("Eşdeğer dinamik yük P", fmt(P, 0) + " N")}
      ${row("Temel ömür L<sub>10</sub>", fmt(L10, 1) + " milyon devir")}
      ${row("Ömür L<sub>10h</sub>", fmt(L10h, 0) + " saat")}
      ${row("Düzeltilmiş ömür L<sub>nm</sub>", fmt(Lnm, 0) + " saat", "hl")}
      ${row("≈ yıl (7/24 çalışma)", fmt(Lnm / 8760, 1) + " yıl")}
      ${row("Hedef için gereken C", fmt(Creq, 0) + " N", C >= Creq ? "" : "warn")}
      ${row("Statik güvenlik s₀", fmt(s0, 2), s0 >= 1 ? "" : "warn")}
      <p class="calc-note">s₀ için tipik alt sınır: sessiz çalışmada 1, darbeli yüklerde 1,5–2.</p>`;
  }

  // ---------- Vidalı mil ----------
  function vidali() {
    const m = val("v-m"), mu = val("v-mu"), Fd = val("v-fd"), Ph = val("v-ph") / 1000, d = val("v-d") / 1000;
    const L = val("v-l") / 1000, eta = val("v-eta"), v = val("v-v") / 1000, ta = val("v-ta");
    const Jm = val("v-jm") * 1e-4, SF = val("v-sf");
    const g = 9.81, rho = 7850;
    const dusey = val("v-yon") === 1, yat = val("v-yat");
    const F = (dusey ? m * g : mu * m * g) + Fd;
    const Tyuk = (F * Ph) / (2 * Math.PI * eta);
    const Jmil = (Math.PI * rho * L * Math.pow(d, 4)) / 32;
    const Jyuk = m * Math.pow(Ph / (2 * Math.PI), 2);
    const Jtop = Jm + Jmil + Jyuk;
    const w = (2 * Math.PI * v) / Ph;
    const Tivme = (Jtop * w) / ta;
    const Ttepe = (Tyuk + Tivme) * SF;
    const n = (v / Ph) * 60;
    const oranJ = (Jmil + Jyuk) / (Jm || 1e-12);
    const lam = [1.875, Math.PI, 3.927, 4.73][yat], Kb = [2, 1, 0.7, 0.5][yat];
    const dr = 0.85 * d, E = 2.1e11;
    const nkr = ((60 * lam * lam * dr) / (8 * Math.PI * L * L)) * Math.sqrt(E / rho);
    const Ir = (Math.PI * dr ** 4) / 64;
    const Fkr = (Math.PI ** 2 * E * Ir) / (Kb * L) ** 2;
    const parts = [
      ["Yük torku", Tyuk],
      ["Hızlanma torku", Tivme],
    ];
    const sum = Tyuk + Tivme || 1;
    $("v-out").innerHTML = `
      <h3>Sonuç</h3>
      ${row("Gereken tepe tork", fmt(Ttepe, 3) + " N·m", "hl big")}
      ${row("Sürekli (yük) torku × SF", fmt(Tyuk * SF, 3) + " N·m")}
      ${row("Gereken motor devri", fmt(n, 0) + " d/dk")}
      <div class="stack-bar">${parts
        .map(([k, t], i) => `<div class="s${i}" style="width:${(t / sum) * 100}%" title="${k}"></div>`)
        .join("")}</div>
      <div class="legend-row"><span class="s0">Yük torku ${fmt(Tyuk, 3)} N·m</span><span class="s1">Hızlanma torku ${fmt(Tivme, 3)} N·m</span></div>
      ${row("Eksenel kuvvet F", fmt(F, 1) + " N")}
      ${row("Mil ataleti", fmt(Jmil * 1e4, 3) + " kg·cm²")}
      ${row("Yansıyan yük ataleti", fmt(Jyuk * 1e4, 3) + " kg·cm²")}
      ${row("Atalet oranı (yük / rotor)", fmt(oranJ, 1) + " : 1", oranJ > 10 ? "warn" : "")}
      ${row("Mil kritik devri (izin 0,8·n<sub>kr</sub>)", fmt(0.8 * nkr, 0) + " d/dk", n > 0.8 * nkr ? "warn" : "")}
      ${row("Burkulma yükü (izin 0,5·F<sub>kr</sub>)", fmt(0.5 * Fkr, 0) + " N", F > 0.5 * Fkr ? "warn" : "")}
      ${n > 0.8 * nkr ? `<div class="verdict bad">Motor devri milin kritik devrini aşıyor: hatveyi büyütün, mili kalınlaştırın veya yataklamayı sıkılaştırın.</div>` : ""}
      ${dusey ? `<p class="calc-note">Düşey eksende motor dururken de yükü tutar: frenli motor kullanın, enerji kesilince yükün düşmemesi için fren şarttır.</p>` : ""}
      <p class="calc-note">Servo motorlarda atalet oranı genellikle 10:1'in altında tutulur. Step motorda, seçilen motorun tork-devir eğrisinde ${fmt(n, 0)} d/dk'daki torku kontrol edin.</p>`;
  }

  // ---------- Profil kesim (First Fit Decreasing) ----------
  function kesim() {
    const stok0 = val("k-stok"), kerf = val("k-kerf"), bas = val("k-bas");
    const stok = Math.max(stok0 - bas, 0);
    const parcalar = [];
    const hatalar = [];
    $("k-parca").value.split("\n").forEach((satir, i) => {
      const s = satir.trim();
      if (!s) return;
      const m = s.match(/^([\d.,]+)\s*(?:[x×*]\s*(\d+))?$/i);
      if (!m) return hatalar.push(`${i + 1}. satır okunamadı`);
      const boy = parseFloat(m[1].replace(",", "."));
      const adet = parseInt(m[2] || "1", 10);
      if (boy > stok) return hatalar.push(`${fmt(boy)} mm parça stok boyundan uzun`);
      for (let k = 0; k < adet; k++) parcalar.push(boy);
    });
    parcalar.sort((a, b) => b - a);
    const barlar = [];
    for (const p of parcalar) {
      let yer = barlar.find((b) => b.kalan >= p + (b.parca.length ? kerf : 0));
      if (!yer) barlar.push((yer = { parca: [], kalan: stok }));
      yer.kalan -= p + (yer.parca.length ? kerf : 0);
      yer.parca.push(p);
    }
    const toplamParca = parcalar.reduce((a, b) => a + b, 0);
    const toplamStok = barlar.length * stok0;
    const fire = toplamStok ? ((toplamStok - toplamParca) / toplamStok) * 100 : 0;
    const renk = new Map();
    let ri = 0;
    const cls = (b) => (renk.has(b) ? renk.get(b) : (renk.set(b, "c" + (ri++ % 6)), renk.get(b)));

    $("k-out").innerHTML = `
      <h3>Kesim planı</h3>
      ${hatalar.length ? `<div class="verdict bad">${hatalar.join("<br>")}</div>` : ""}
      <div class="kpi">
        <div><b>${barlar.length}</b><span>stok boy</span></div>
        <div><b>${parcalar.length}</b><span>parça</span></div>
        <div><b>%${fmt(fire, 1)}</b><span>fire</span></div>
      </div>
      <div class="cut-list">
        ${barlar
          .map(
            (b, i) => `<div class="cut">
              <span class="cut-no">${i + 1}</span>
              <div class="cut-bar">${b.parca
                .map((p) => `<div class="${cls(p)}" style="width:${(p / stok) * 100}%" title="${fmt(p)} mm">${p / stok > 0.08 ? fmt(p) : ""}</div>`)
                .join("")}<div class="waste" style="flex:1" title="Artan ${fmt(b.kalan)} mm"></div></div>
              <span class="cut-rest">${fmt(b.kalan, 0)}</span>
            </div>`
          )
          .join("")}
      </div>
      <p class="calc-note">Sağdaki sayı her boydan artan kullanılabilir malzeme (mm); baş ve son kesim payı (${fmt(bas, 0)} mm) bundan ayrıca düşülmüştür ve fireye dahildir. Testere payı her kesim için düşülür.</p>`;
  }

  const calcs = [["r-", rulman], ["v-", vidali], ["k-", kesim], ...(window.EK_HESAPLAR || [])];
  document.addEventListener("input", (e) => {
    const c = calcs.find(([pre]) => e.target.id && e.target.id.startsWith(pre));
    if (c) c[1]();
  });
  calcs.forEach(([, f]) => f());
}
