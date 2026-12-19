// Detailed hero illustrations (original vector art, 460x340 viewBox)
const defs = (p) => `<defs>
<linearGradient id="${p}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e6eaf0"/><stop offset="1" stop-color="#b9c1cd"/></linearGradient>
<linearGradient id="${p}wh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3cad5"/><stop offset=".35" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd5de"/></linearGradient>
<linearGradient id="${p}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4252"/><stop offset="1" stop-color="#11151d"/></linearGradient>
<linearGradient id="${p}dh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1f29"/><stop offset=".4" stop-color="#454e60"/><stop offset="1" stop-color="#151a22"/></linearGradient>
<radialGradient id="${p}l" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#6f8dff"/><stop offset=".3" stop-color="#2b3fa8"/><stop offset=".65" stop-color="#0c1240"/><stop offset="1" stop-color="#020308"/></radialGradient>
<radialGradient id="${p}lr" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#0b0e14"/><stop offset=".86" stop-color="#2c3340"/><stop offset="1" stop-color="#0b0e14"/></radialGradient>
<radialGradient id="${p}sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}ir" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a8a"/><stop offset=".5" stop-color="#7a1c1c"/><stop offset="1" stop-color="#2a0a0a"/></radialGradient>
<radialGradient id="${p}led" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".6" stop-color="#ffe08a"/><stop offset="1" stop-color="#b08a2a"/></radialGradient>
<linearGradient id="${p}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="${p}bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="${p}ds" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity=".45"/></filter>
</defs>`;

// lens helper
const lens = (p, cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${p}lr)"/><circle cx="${cx}" cy="${cy}" r="${r * .74}" fill="url(#${p}l)"/><circle cx="${cx}" cy="${cy}" r="${r * .34}" fill="#05070d"/><circle cx="${cx}" cy="${cy}" r="${r * .2}" fill="#1b2a6b" opacity=".8"/><ellipse cx="${cx - r * .28}" cy="${cy - r * .3}" rx="${r * .26}" ry="${r * .16}" fill="url(#${p}gl)" transform="rotate(-30 ${cx - r * .28} ${cy - r * .3})"/><circle cx="${cx + r * .3}" cy="${cy + r * .28}" r="${r * .07}" fill="#fff" opacity=".55"/>`;

// Slide 1: wall bullet camera + dome camera + NVR monitor
export const heroCam = (() => {
  const p = "h1";
  return `${defs(p)}
<ellipse cx="300" cy="318" rx="150" ry="12" fill="url(#${p}sh)"/>
<g filter="url(#${p}ds)" transform="translate(178 34)">
 <rect width="268" height="172" rx="12" fill="#0a0f1a" stroke="#2b3954" stroke-width="2"/>
 <rect x="8" y="8" width="252" height="156" rx="6" fill="#0d1524"/>
 <g>
  <rect x="12" y="12" width="122" height="72" rx="3" fill="#18263f"/><path d="M12 84V56l26-12 22 8 28-18 46 16v34z" fill="#22385c"/><rect x="58" y="44" width="22" height="34" fill="none" stroke="#22c55e" stroke-width="1.5" class="det"/>
  <rect x="138" y="12" width="118" height="72" rx="3" fill="#152238"/><path d="M138 84V50h38v34zM182 84V36h34v48zM222 84V56h34v28z" fill="#21324f"/><rect x="186" y="44" width="26" height="18" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="12" y="88" width="122" height="72" rx="3" fill="#142036"/><path d="M12 160l40-30 36 18 46-22v34z" fill="#1f3050"/>
  <rect x="138" y="88" width="118" height="72" rx="3" fill="#192842"/><rect x="150" y="112" width="50" height="40" rx="3" fill="#263c60"/><rect x="210" y="104" width="34" height="48" rx="3" fill="#22385a"/>
 </g>
 <g font-family="Inter,Arial" font-size="7.5" fill="#cfe0ff"><text x="17" y="22">CAM 01 · ВХОД</text><text x="143" y="22">CAM 02 · ПАРКОВКА</text><text x="17" y="98">CAM 03 · ДВОР</text><text x="143" y="98">CAM 04 · СКЛАД</text></g>
 <circle cx="250" cy="20" r="3" fill="#ef4444" class="blink"/>
 <rect x="12" y="12" width="244" height="2" fill="#93b4ff" opacity=".35" class="scan"/>
 <rect x="112" y="172" width="44" height="22" fill="url(#${p}dh)"/><rect x="74" y="192" width="120" height="8" rx="4" fill="url(#${p}d)"/>
</g>
<g filter="url(#${p}ds)" transform="translate(16 128) rotate(-10)">
 <rect x="128" y="62" width="58" height="108" rx="8" fill="url(#${p}w)"/>
 <rect x="112" y="150" width="92" height="30" rx="8" fill="url(#${p}wh)"/>
 <circle cx="126" cy="165" r="3" fill="#9aa3b2"/><circle cx="190" cy="165" r="3" fill="#9aa3b2"/>
 <rect x="20" y="22" width="210" height="76" rx="26" fill="url(#${p}w)"/>
 <path d="M12 28c0-12 10-20 22-20h196c10 0 16 7 16 16v12H12z" fill="url(#${p}wh)"/>
 <rect x="2" y="28" width="58" height="70" rx="20" fill="url(#${p}d)"/>
 ${lens(p, 31, 63, 27)}
 <g fill="url(#${p}ir)"><circle cx="64" cy="44" r="3.4"/><circle cx="64" cy="82" r="3.4"/></g>
 <circle cx="214" cy="80" r="3.4" fill="#22c55e"/><circle cx="214" cy="80" r="7" fill="#22c55e" opacity=".25" class="blink"/>
 <rect x="80" y="70" width="90" height="4" rx="2" fill="#c3cad5"/>
 <text x="88" y="60" font-family="Inter,Arial" font-size="11" font-weight="800" fill="#8a94a6" letter-spacing="2">ELDIK</text>
</g>
<g filter="url(#${p}ds)" transform="translate(300 232)">
 <ellipse cx="62" cy="10" rx="62" ry="12" fill="url(#${p}wh)"/>
 <path d="M8 10h108v8a54 54 0 0 1-108 0z" fill="url(#${p}w)"/>
 <path d="M22 18h80a40 40 0 0 1-80 0z" fill="#0b0e14" opacity=".9"/>
 ${lens(p, 62, 30, 17)}
 <ellipse cx="44" cy="26" rx="14" ry="6" fill="#fff" opacity=".18"/>
</g>`;
})();

// Slide 2: alarm hub + keypad + motion sensor + door sensor + phone alert
export const heroAlarm = (() => {
  const p = "h2";
  return `${defs(p)}
<ellipse cx="230" cy="312" rx="190" ry="14" fill="url(#${p}sh)"/>
<g filter="url(#${p}ds)">
 <rect x="150" y="70" width="150" height="150" rx="36" fill="url(#${p}w)"/>
 <rect x="160" y="80" width="130" height="130" rx="30" fill="none" stroke="#fff" stroke-opacity=".7"/>
 <text x="225" y="196" font-family="Inter,Arial" font-size="12" font-weight="800" fill="#9aa3b2" text-anchor="middle" letter-spacing="3">ELDIK</text>
 <circle cx="225" cy="140" r="9" fill="#22c55e"/><circle cx="225" cy="140" r="20" fill="none" stroke="#22c55e" stroke-opacity=".45" stroke-width="2" class="blink"/><circle cx="225" cy="140" r="32" fill="none" stroke="#22c55e" stroke-opacity=".18" stroke-width="2"/>
</g>
<g filter="url(#${p}ds)" transform="translate(30 120)">
 <rect width="92" height="150" rx="22" fill="url(#${p}w)"/>
 <ellipse cx="46" cy="56" rx="32" ry="30" fill="#1a1f29"/>
 <ellipse cx="46" cy="56" rx="28" ry="26" fill="#2a303c"/>
 <g stroke="#3d4555" stroke-width="1"><path d="M22 46h48M20 56h52M22 66h48M46 32v48M34 34v44M58 34v44"/></g>
 <ellipse cx="36" cy="46" rx="10" ry="6" fill="#fff" opacity=".12"/>
 <circle cx="46" cy="122" r="3.5" fill="#ef4444" class="blink"/>
</g>
<g filter="url(#${p}ds)" transform="translate(334 96)">
 <rect width="100" height="176" rx="18" fill="url(#${p}d)"/>
 <rect x="10" y="12" width="80" height="40" rx="7" fill="#06120c"/>
 <text x="50" y="30" font-family="Inter,Arial" font-size="9" fill="#4ade80" text-anchor="middle" font-weight="700">ОХРАНА ВКЛ</text>
 <text x="50" y="44" font-family="Inter,Arial" font-size="8" fill="#86efac" text-anchor="middle">● ● ● ●</text>
 <g fill="#2c3443" stroke="#3e4758">
  <rect x="12" y="62" width="22" height="20" rx="5"/><rect x="39" y="62" width="22" height="20" rx="5"/><rect x="66" y="62" width="22" height="20" rx="5"/>
  <rect x="12" y="88" width="22" height="20" rx="5"/><rect x="39" y="88" width="22" height="20" rx="5"/><rect x="66" y="88" width="22" height="20" rx="5"/>
  <rect x="12" y="114" width="22" height="20" rx="5"/><rect x="39" y="114" width="22" height="20" rx="5"/><rect x="66" y="114" width="22" height="20" rx="5"/>
  <rect x="12" y="140" width="22" height="20" rx="5"/><rect x="39" y="140" width="22" height="20" rx="5"/>
 </g>
 <rect x="66" y="140" width="22" height="20" rx="5" fill="#16a34a"/>
 <g font-family="Inter,Arial" font-size="9" fill="#cbd5e1" text-anchor="middle" font-weight="600"><text x="23" y="75">1</text><text x="50" y="75">2</text><text x="77" y="75">3</text><text x="23" y="101">4</text><text x="50" y="101">5</text><text x="77" y="101">6</text><text x="23" y="127">7</text><text x="50" y="127">8</text><text x="77" y="127">9</text><text x="23" y="153">*</text><text x="50" y="153">0</text><text x="77" y="153" fill="#fff">✓</text></g>
</g>
<g filter="url(#${p}ds)" transform="translate(168 240)">
 <rect width="70" height="30" rx="8" fill="url(#${p}w)"/><rect x="76" y="6" width="42" height="18" rx="6" fill="url(#${p}w)"/>
 <circle cx="12" cy="15" r="2.5" fill="#22c55e"/>
</g>
<g transform="translate(270 14)" class="det">
 <rect width="150" height="46" rx="14" fill="#0f172a" stroke="#22c55e" stroke-opacity=".5"/>
 <circle cx="24" cy="23" r="12" fill="#16a34a"/><path d="M18 23l4 4 8-8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <text x="44" y="20" font-family="Inter,Arial" font-size="10" font-weight="700" fill="#fff">Дом под охраной</text>
 <text x="44" y="34" font-family="Inter,Arial" font-size="8.5" fill="#94a3b8">Все датчики в норме</text>
</g>`;
})();

// Slide 3 (Academy): laptop with camera feeds + PTZ camera + cap
export const heroAcademy = (() => {
  const p = "h3";
  return `${defs(p)}
<ellipse cx="230" cy="314" rx="200" ry="14" fill="url(#${p}sh)"/>
<circle cx="250" cy="150" r="110" fill="#7c5cff" opacity=".25" filter="url(#${p}bl)"/>
<g filter="url(#${p}ds)" transform="translate(40 92)">
 <rect x="20" y="0" width="230" height="150" rx="10" fill="#151a24" stroke="#3a4252" stroke-width="2"/>
 <rect x="28" y="8" width="214" height="134" rx="4" fill="#0d1424"/>
 <rect x="32" y="12" width="104" height="62" rx="2" fill="#1b2a48"/><path d="M32 74V52l24-10 20 6 24-14 36 12v28z" fill="#2a3f6a"/><rect x="70" y="40" width="20" height="30" fill="none" stroke="#22c55e" stroke-width="1.4"/>
 <rect x="140" y="12" width="98" height="62" rx="2" fill="#18243f"/><path d="M140 74V46h30v28zM176 74V34h30v40zM212 74V52h26v22z" fill="#26395e"/>
 <rect x="32" y="78" width="104" height="60" rx="2" fill="#16223a"/><path d="M32 138l34-26 30 14 40-18v30z" fill="#24375a"/>
 <rect x="140" y="78" width="98" height="60" rx="2" fill="#1d2c4c"/><rect x="152" y="98" width="40" height="34" rx="2" fill="#2c4470"/><rect x="200" y="92" width="28" height="40" rx="2" fill="#284068"/>
 <g font-family="Inter,Arial" font-size="6.5" fill="#cfe0ff"><text x="36" y="21">CAM 01</text><text x="144" y="21">CAM 02</text><text x="36" y="87">CAM 03</text><text x="144" y="87">CAM 04</text></g>
 <circle cx="234" cy="18" r="2.6" fill="#ef4444" class="blink"/>
 <rect x="32" y="12" width="206" height="2" fill="#a5b4fc" opacity=".35" class="scan"/>
 <path d="M0 152h270l-14 14H14z" fill="url(#${p}wh)"/><rect x="110" y="152" width="50" height="4" rx="2" fill="#9aa3b2"/>
</g>
<g filter="url(#${p}ds)" transform="translate(300 40)">
 <rect x="44" y="0" width="52" height="20" rx="6" fill="url(#${p}wh)"/>
 <rect x="60" y="18" width="20" height="30" fill="url(#${p}wh)"/>
 <path d="M14 48h112a8 8 0 0 1 8 8v18a62 62 0 0 1-128 0V56a8 8 0 0 1 8-8z" fill="url(#${p}w)"/>
 <rect x="30" y="58" width="80" height="22" rx="11" fill="#0d1017"/>
 ${lens(p, 52, 69, 9)}
 <g fill="url(#${p}led)"><circle cx="78" cy="69" r="4"/><circle cx="92" cy="69" r="4"/></g>
 <circle cx="70" cy="146" r="58" fill="url(#${p}w)"/>
 <path d="M12 146a58 58 0 0 0 116 0z" fill="#000" opacity=".08"/>
 <circle cx="70" cy="148" r="40" fill="#0d1017"/>
 ${lens(p, 70, 148, 26)}
 <g fill="url(#${p}led)"><circle cx="40" cy="128" r="4"/><circle cx="100" cy="128" r="4"/><circle cx="36" cy="160" r="4"/><circle cx="104" cy="160" r="4"/></g>
 <ellipse cx="48" cy="116" rx="18" ry="9" fill="#fff" opacity=".35" transform="rotate(-30 48 116)"/>
 <path d="M118 30c10 6 16 16 16 28" stroke="#c4b5fd" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
 <path d="M126 20c14 9 22 22 22 38" stroke="#c4b5fd" stroke-width="3" fill="none" stroke-linecap="round" opacity=".4"/>
</g>
<g transform="translate(26 22)" class="det">
 <path d="M50 4 98 24 50 44 2 24z" fill="#1e1b4b" stroke="#a78bfa" stroke-width="1.5"/>
 <path d="M22 32v16c0 8 56 8 56 0V32L50 44z" fill="#312e81"/>
 <path d="M86 28v24" stroke="#fbbf24" stroke-width="2"/><circle cx="86" cy="54" r="4" fill="#fbbf24"/>
</g>
<g transform="translate(150 256)">
 <rect width="160" height="34" rx="17" fill="#1e1b4b" stroke="#a78bfa" stroke-opacity=".5"/>
 <circle cx="18" cy="17" r="9" fill="#7c3aed"/><path d="M14 17l3 3 6-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
 <text x="34" y="21" font-family="Inter,Arial" font-size="10" font-weight="700" fill="#ede9fe">Сертификат ELDIK</text>
</g>`;
})();

// Slide 4: two generic smartphones + trade-in badge
export const heroPhones = (() => {
  const p = "h4";
  return `${defs(p)}
<linearGradient id="${p}s1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".5" stop-color="#d9480f"/><stop offset="1" stop-color="#3b0d0d"/></linearGradient>
<linearGradient id="${p}s2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e7d3a8"/><stop offset="1" stop-color="#8a7344"/></linearGradient>
<linearGradient id="${p}fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f877a"/><stop offset=".5" stop-color="#e9e2d2"/><stop offset="1" stop-color="#7e776a"/></linearGradient>
<ellipse cx="240" cy="318" rx="170" ry="12" fill="url(#${p}sh)"/>
<circle cx="260" cy="160" r="120" fill="#f5c04a" opacity=".18" filter="url(#${p}bl)"/>
<g filter="url(#${p}ds)" transform="translate(270 26) rotate(10)">
 <rect width="150" height="290" rx="30" fill="url(#${p}fr)"/>
 <rect x="4" y="4" width="142" height="282" rx="27" fill="url(#${p}s2)"/>
 <rect x="14" y="14" width="72" height="104" rx="20" fill="#cbb98f" stroke="#a89263"/>
 ${lens(p, 38, 40, 15)}${lens(p, 38, 92, 15)}${lens(p, 66, 66, 13)}
 <circle cx="68" cy="30" r="5" fill="url(#${p}led)"/>
 <rect x="4" y="4" width="142" height="282" rx="27" fill="url(#${p}gl)" opacity=".18"/>
</g>
<g filter="url(#${p}ds)" transform="translate(130 20) rotate(-4)">
 <rect width="156" height="300" rx="32" fill="url(#${p}fr)"/>
 <rect x="5" y="5" width="146" height="290" rx="28" fill="#05070a"/>
 <rect x="10" y="10" width="136" height="280" rx="24" fill="url(#${p}s1)"/>
 <path d="M10 180c40-30 90-10 136-50v136a24 24 0 0 1-24 24H34a24 24 0 0 1-24-24z" fill="#7c1d06" opacity=".55"/>
 <rect x="56" y="20" width="44" height="13" rx="6.5" fill="#05070a"/>
 <text x="78" y="78" font-family="Inter,Arial" font-size="34" font-weight="300" fill="#fff" text-anchor="middle">12:00</text>
 <text x="78" y="96" font-family="Inter,Arial" font-size="9" fill="#ffe8d6" text-anchor="middle">Кош келиңиз · ELDIK</text>
 <rect x="20" y="214" width="116" height="40" rx="12" fill="#000" opacity=".35"/>
 <text x="30" y="231" font-family="Inter,Arial" font-size="9" font-weight="800" fill="#fff">ELDIK PHONE</text>
 <text x="30" y="245" font-family="Inter,Arial" font-size="8" fill="#ffd8a8">Заказыңыз жолдо 🚚</text>
 <rect x="56" y="276" width="44" height="4" rx="2" fill="#fff" opacity=".8"/>
 <path d="M14 14h60L20 120z" fill="#fff" opacity=".08"/>
</g>
<g transform="translate(0 214)" class="det">
 <rect width="150" height="58" rx="14" fill="#f5c04a"/>
 <text x="75" y="25" font-family="Inter,Arial" font-size="12" font-weight="800" fill="#1a1204" text-anchor="middle">Эски телефонуңузду</text>
 <text x="75" y="42" font-family="Inter,Arial" font-size="12" font-weight="800" fill="#1a1204" text-anchor="middle">накталай алабыз</text>
</g>
<g transform="translate(6 40)">
 <rect width="112" height="40" rx="12" fill="#1a140a" stroke="#f5c04a" stroke-opacity=".5"/>
 <text x="56" y="18" font-family="Inter,Arial" font-size="9" fill="#e7d3a8" text-anchor="middle">Рассрочка</text>
 <text x="56" y="31" font-family="Inter,Arial" font-size="11" font-weight="800" fill="#f5c04a" text-anchor="middle">M Plus · Zero</text>
</g>`;
})();
