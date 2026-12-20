// Tablolar için ölçülü teknik çizimler (SVG). Anahtar = tablo id.
const TABLO_GORSELLERI = (() => {
  const A = "#f5a524"; // ölçü rengi
  const okUc = `<defs>
    <marker id="ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L10,5 L0,9 z" fill="${A}"/></marker>
    <pattern id="tarama" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#1d2735"/><line x1="0" y1="0" x2="0" y2="6" stroke="#5b6b7d" stroke-width="1.4"/></pattern>
  </defs>`;
  const svg = (vb, ic) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${okUc}${ic}</svg>`;
  const parca = `fill="url(#tarama)" stroke="#9aa7b4" stroke-width="1.5"`;
  const dolu = `fill="#24303f" stroke="#9aa7b4" stroke-width="1.5"`;
  const eksen = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#3ea6ff" stroke-width="1" stroke-dasharray="10 3 2 3"/>`;
  const ince = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${A}" stroke-width=".8" opacity=".6"/>`;
  const yazi = (x, y, t, anchor = "middle") => `<text x="${x}" y="${y}" fill="${A}" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace" text-anchor="${anchor}" dominant-baseline="middle">${t}</text>`;
  const etiket = (x, y, t, anchor = "start") => `<text x="${x}" y="${y}" fill="#9aa7b4" font-size="10.5" font-family="Inter, sans-serif" text-anchor="${anchor}" dominant-baseline="middle">${t}</text>`;
  // Ölçü çizgileri
  const olcuY = (x1, x2, y, t) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${A}" stroke-width="1.2" marker-start="url(#ok)" marker-end="url(#ok)"/>` + `<rect x="${(x1 + x2) / 2 - 4 - t.length * 4}" y="${y - 9}" width="${8 + t.length * 8}" height="18" fill="#141a22"/>` + yazi((x1 + x2) / 2, y, t);
  const olcuD = (x, y1, y2, t) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${A}" stroke-width="1.2" marker-start="url(#ok)" marker-end="url(#ok)"/>` + (t ? `<rect x="${x - 4 - t.length * 4}" y="${(y1 + y2) / 2 - 9}" width="${8 + t.length * 8}" height="18" fill="#141a22"/>` + yazi(x, (y1 + y2) / 2, t) : "");
  const isaret = (x1, y1, x2, y2, t, anchor = "start") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${A}" stroke-width="1" marker-end="url(#ok)"/>` + yazi(x1 + (anchor === "start" ? 4 : -4), y1 - 8, t, anchor);

  const rulman = svg("0 0 320 220", `
    ${eksen(70, 110, 260, 110)}
    <!-- üst kesit -->
    <rect x="130" y="20" width="80" height="20" ${parca}/>
    <rect x="130" y="70" width="80" height="18" ${parca}/>
    <circle cx="170" cy="55" r="14" ${dolu}/>
    <!-- alt kesit -->
    <rect x="130" y="180" width="80" height="20" ${parca}/>
    <rect x="130" y="132" width="80" height="18" ${parca}/>
    <circle cx="170" cy="165" r="14" ${dolu}/>
    ${ince(210, 20, 262, 20)}${ince(210, 200, 262, 200)}
    ${olcuD(255, 20, 200, "D")}
    ${ince(90, 88, 130, 88)}${ince(90, 132, 130, 132)}
    ${olcuD(98, 88, 132, "d")}
    ${olcuY(130, 210, 10, "B")}
    ${etiket(20, 30, "dış bilezik")}<line x1="82" y1="30" x2="130" y2="30" stroke="#5b6b7d"/>
    ${etiket(20, 55, "bilye")}<line x1="50" y1="55" x2="156" y2="55" stroke="#5b6b7d"/>
    ${etiket(20, 79, "iç bilezik")}<line x1="76" y1="79" x2="130" y2="79" stroke="#5b6b7d"/>
    ${etiket(160, 214, "kesit görünüş", "middle")}`);

  const segmanDis = svg("0 0 320 220", `
    ${eksen(20, 110, 300, 110)}
    <path d="M40,60 H150 V70 H164 V60 H280 V160 H164 V150 H150 V160 H40 Z" ${parca}/>
    <rect x="151" y="44" width="12" height="26" fill="${A}" opacity=".85"/>
    <rect x="151" y="150" width="12" height="26" fill="${A}" opacity=".85"/>
    ${ince(20, 60, 40, 60)}${ince(20, 160, 40, 160)}
    ${olcuD(28, 60, 160, "d₁")}
    ${ince(164, 70, 296, 70)}${ince(164, 150, 296, 150)}
    ${olcuD(288, 70, 150, "d₂")}
    ${ince(150, 40, 150, 18)}${ince(164, 40, 164, 18)}
    <line x1="120" y1="24" x2="150" y2="24" stroke="${A}" stroke-width="1.2" marker-end="url(#ok)"/>
    <line x1="194" y1="24" x2="164" y2="24" stroke="${A}" stroke-width="1.2" marker-end="url(#ok)"/>
    ${yazi(110, 24, "m")}
    ${isaret(210, 200, 163, 170, "s (segman)")}
    ${etiket(60, 205, "mil")}`);

  const segmanIc = svg("0 0 320 220", `
    ${eksen(20, 110, 300, 110)}
    <path d="M40,20 H280 V70 H164 V60 H150 V70 H40 Z" ${parca}/>
    <path d="M40,200 H280 V150 H164 V160 H150 V150 H40 Z" ${parca}/>
    <rect x="151" y="60" width="12" height="26" fill="${A}" opacity=".85"/>
    <rect x="151" y="134" width="12" height="26" fill="${A}" opacity=".85"/>
    ${ince(20, 70, 40, 70)}${ince(20, 150, 40, 150)}
    ${olcuD(28, 70, 150, "d₁")}
    ${ince(164, 60, 296, 60)}${ince(164, 160, 296, 160)}
    ${olcuD(288, 60, 160, "d₂")}
    ${ince(150, 70, 150, 98)}${ince(164, 70, 164, 98)}
    <line x1="120" y1="94" x2="150" y2="94" stroke="${A}" stroke-width="1.2" marker-end="url(#ok)"/>
    <line x1="194" y1="94" x2="164" y2="94" stroke="${A}" stroke-width="1.2" marker-end="url(#ok)"/>
    ${yazi(110, 94, "m")}
    ${isaret(215, 132, 164, 146, "s")}
    ${etiket(60, 10, "gövde / yuva")}`);

  const civata = svg("0 0 320 220", `
    ${eksen(20, 110, 300, 110)}
    <path d="M40,55 H75 V165 H40 Z" ${dolu}/>
    <line x1="40" y1="85" x2="75" y2="85" stroke="#9aa7b4"/><line x1="40" y1="135" x2="75" y2="135" stroke="#9aa7b4"/>
    <rect x="75" y="88" width="205" height="44" ${dolu}/>
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${170 + i * 10}" y1="88" x2="${175 + i * 10}" y2="132" stroke="#9aa7b4" stroke-width="1"/>`).join("")}
    ${ince(40, 50, 40, 26)}${ince(75, 50, 75, 26)}
    ${olcuY(40, 75, 30, "k")}
    ${ince(36, 55, 14, 55)}${ince(36, 165, 14, 165)}
    ${olcuD(20, 55, 165, "s")}
    ${ince(280, 88, 304, 88)}${ince(280, 132, 304, 132)}
    ${olcuD(298, 88, 132, "d")}
    ${ince(220, 132, 220, 170)}${ince(230, 132, 230, 170)}
    <line x1="200" y1="165" x2="220" y2="165" stroke="${A}" stroke-width="1.2" marker-end="url(#ok)"/>
    <line x1="250" y1="165" x2="230" y2="165" stroke="${A}" stroke-width="1.2" marker-end="url(#ok)"/>
    ${yazi(262, 165, "P", "start")}
    ${etiket(90, 196, "s: anahtar ağzı · k: baş yüksekliği · P: hatve")}`);

  const kama = svg("0 0 320 240", `
    <circle cx="160" cy="135" r="98" ${parca}/>
    <circle cx="160" cy="135" r="62" fill="#24303f" stroke="#9aa7b4" stroke-width="1.5"/>
    <rect x="142" y="55" width="36" height="40" fill="#0d1117" stroke="#9aa7b4" stroke-width="1.2"/>
    <rect x="142" y="57" width="36" height="36" fill="${A}" opacity=".85"/>
    ${eksen(50, 135, 270, 135)}${eksen(160, 25, 160, 245)}
    ${ince(142, 53, 142, 16)}${ince(178, 53, 178, 16)}
    ${olcuY(142, 178, 22, "b")}
    ${ince(178, 57, 240, 57)}${ince(178, 93, 240, 93)}
    ${olcuD(232, 57, 93, "h")}
    ${ince(142, 55, 104, 55)}${ince(142, 73, 104, 73)}${ince(142, 95, 104, 95)}
    ${olcuD(112, 55, 73, "")}${yazi(100, 64, "t₂", "end")}
    ${olcuD(112, 73, 95, "")}${yazi(100, 84, "t₁", "end")}
    ${olcuY(98, 222, 185, "d")}
    ${etiket(262, 222, "göbek", "end")}${etiket(160, 160, "mil", "middle")}${etiket(186, 110, "kama", "start")}`);

  const sac = svg("0 0 320 220", `
    <polygon points="40,200 280,200 280,140 195,140 160,175 125,140 40,140" ${parca}/>
    <polygon points="145,20 175,20 175,95 160,128 145,95" ${dolu}/>
    <path d="M50,85 L146,133 Q160,142 174,133 L270,85" fill="none" stroke="#e6edf3" stroke-width="8" stroke-linejoin="round"/>
    ${olcuY(125, 195, 156, "V")}
    ${isaret(100, 60, 120, 113, "t")}
    ${isaret(205, 178, 163, 142, "r (iç)")}
    ${isaret(262, 55, 246, 96, "flanş")}
    ${etiket(182, 28, "üst bıçak", "start")}${etiket(50, 212, "V kalıp", "start")}`);

  const tolerans = svg("0 0 380 220", `
    <line x1="20" y1="110" x2="370" y2="110" stroke="#e6edf3" stroke-width="1.5"/>
    ${etiket(292, 124, "sıfır çizgisi")}${etiket(292, 138, "(nominal ölçü)")}
    <rect x="40" y="60" width="40" height="50" fill="#3ea6ff" opacity=".7"/>${etiket(60, 50, "H7", "middle")}
    <rect x="100" y="116" width="34" height="34" fill="${A}" opacity=".85"/>${etiket(117, 160, "g6", "middle")}
    <rect x="148" y="110" width="34" height="34" fill="${A}" opacity=".85"/>${etiket(165, 154, "h6", "middle")}
    <rect x="196" y="78" width="34" height="30" fill="${A}" opacity=".85"/>${etiket(213, 68, "k6", "middle")}
    <rect x="244" y="50" width="34" height="34" fill="${A}" opacity=".85"/>${etiket(261, 40, "p6", "middle")}
    ${etiket(40, 190, "mavi: delik · turuncu: mil")}
    ${etiket(40, 205, "g6 boşluklu · k6 geçiş · p6 sıkı geçme")}`);


  // Sigma profil kesiti (T kanallı, 40×80 dik)
  const kanal = (x, y, yon) => {
    // yon: "sol" | "sag" | "ust" | "alt" — kanal ağzı dışa bakar
    if (yon === "sol") return `<path d="M${x},${y - 7} h14 v-9 h10 v32 h-10 v-9 h-14 z" fill="#0d1117" stroke="#9aa7b4" stroke-width="1"/>`;
    if (yon === "sag") return `<path d="M${x},${y - 7} h-14 v-9 h-10 v32 h10 v-9 h14 z" fill="#0d1117" stroke="#9aa7b4" stroke-width="1"/>`;
    if (yon === "ust") return `<path d="M${x - 7},${y} v14 h-9 v10 h32 v-10 h-9 v-14 z" fill="#0d1117" stroke="#9aa7b4" stroke-width="1"/>`;
    return `<path d="M${x - 7},${y} v-14 h-9 v-10 h32 v10 h-9 v14 z" fill="#0d1117" stroke="#9aa7b4" stroke-width="1"/>`;
  };
  const sigma = svg("0 0 320 240", `
    <rect x="110" y="30" width="90" height="180" rx="4" fill="#3a4656" stroke="#9aa7b4" stroke-width="1.5"/>
    ${kanal(110, 75, "sol")}${kanal(110, 165, "sol")}${kanal(200, 75, "sag")}${kanal(200, 165, "sag")}${kanal(155, 30, "ust")}${kanal(155, 210, "alt")}
    <circle cx="155" cy="120" r="9" fill="#0d1117" stroke="#9aa7b4" stroke-width="1"/>
    ${eksen(80, 120, 230, 120)}${eksen(155, 15, 155, 225)}
    ${ince(110, 210, 110, 230)}${ince(200, 210, 200, 230)}${olcuY(110, 200, 226, "B")}
    ${ince(200, 30, 260, 30)}${ince(200, 210, 260, 210)}${olcuD(252, 30, 210, "H")}
    ${yazi(232, 112, "x", "middle")}${yazi(166, 12, "y", "start")}
    ${isaret(70, 60, 108, 73, "kanal", "end")}
    ${etiket(20, 200, "Iₓ: H yönünde eğilme", "start")}`);

  // Lineer ray + araba
  const ray = svg("0 0 320 230", `
    <rect x="40" y="200" width="240" height="14" fill="url(#tarama)" stroke="#9aa7b4" stroke-width="1.2"/>
    <path d="M128,200 v-44 h-4 v-10 h4 v-10 h64 v10 h4 v10 h-4 v44 z" ${dolu}/>
    <path d="M86,150 v-90 h148 v90 h-30 v-24 h-88 v24 z" fill="#3a4656" stroke="#9aa7b4" stroke-width="1.5"/>
    <circle cx="160" cy="176" r="6" fill="#0d1117" stroke="#9aa7b4"/>
    ${eksen(160, 40, 160, 222)}
    ${ince(128, 136, 128, 112)}${ince(192, 136, 192, 112)}${olcuY(128, 192, 118, "WR")}
    ${ince(192, 200, 262, 200)}${ince(196, 136, 262, 136)}${olcuD(256, 136, 200, "HR")}
    ${ince(86, 60, 30, 60)}${ince(40, 200, 30, 200)}${olcuD(36, 60, 200, "H")}
    ${ince(86, 56, 86, 30)}${ince(234, 56, 234, 30)}${olcuY(86, 234, 36, "W")}
    ${etiket(160, 92, "araba", "middle")}${etiket(160, 160, "ray", "middle")}${etiket(278, 222, "montaj yüzeyi", "end")}`);

  // O-ring radyal kanal
  const oring = svg("0 0 320 220", `
    <path d="M40,40 h240 v40 h-240 z" fill="url(#tarama)" stroke="#9aa7b4" stroke-width="1.2"/>
    <path d="M40,120 h85 v38 h70 v-38 h85 v70 h-240 z" fill="url(#tarama)" stroke="#9aa7b4" stroke-width="1.2"/>
    <ellipse cx="160" cy="125" rx="30" ry="34" fill="${A}" opacity=".85"/>
    <line x1="40" y1="100" x2="280" y2="100" stroke="#3ea6ff" stroke-width=".8" stroke-dasharray="4 3"/>
    ${ince(125, 160, 125, 200)}${ince(195, 160, 195, 200)}${olcuY(125, 195, 196, "b")}
    ${ince(195, 120, 262, 120)}${ince(195, 158, 262, 158)}${olcuD(254, 120, 158, "t")}
    ${isaret(70, 108, 132, 120, "d₂", "end")}
    ${etiket(280, 60, "gövde / delik", "end")}${etiket(50, 140, "mil / piston", "start")}${etiket(280, 108, "boşluk", "end")}`);

  return { sigma, ray, oring, rulman, "segman-dis": segmanDis, "segman-ic": segmanIc, civata, kama, sac, tolerans };
})();
