// Wektorowa sztanga 3D na pomoście oraz miniatury do sklepu (czyste SVG, bez warstw DOM 3D).

import { plateHeight, plateTier, plateTravel, plateWidth } from './stats.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Jednolity rzut izometryczny dla całej sceny: oś gryfu (U), pion w dół (V), głębia ku widzowi (W).
const U = { x: 0.84, y: 0.27 };
const V = { x: 0, y: 0.9 };
const W = { x: -0.56, y: 0.39 };

const CX = 210;
const CY = 116;

// Parametry rzutowanego okręgu (R = 1) w płaszczyźnie (V, W) oraz punkty styczności dla walca wzdłuż U.
const ELLIPSE_RX = 1.0143;
const ELLIPSE_RY = 0.4969;
const ELLIPSE_ROT = 106.98;
const TAN = { x: 0.2996, y: -0.969 };

// Skala wymiarów sztangi w przestrzeni 3D (wspólna dla startu i przymierzalni).
const HALF_SHAFT = 62;
const COLLAR_W = 10;
const COLLAR_R = 15.5;
const SHAFT_R = 4.6;
const SLEEVE_R = 7.4;
const SLEEVE_LEN = 106;
const CLAMP_W = 9.5;
const CLAMP_R = 13.5;
const PLATE_GAP = 2.2;
const PLATE_SCALE_R = 0.365;
const EMPTY_R = 34;
const FLOOR_V = 50;

const BAR_PALETTE = {
  steel:    { hi: '#e6ecf2', mid: '#8e98a4', lo: '#444c56', rim: '#6b7480', knurl: '#262c33' },
  copper:   { hi: '#f8d0ae', mid: '#c67d47', lo: '#5f3518', rim: '#8b5128', knurl: '#3b1f0c' },
  black:    { hi: '#737982', mid: '#2d3138', lo: '#0d0f13', rim: '#434850', knurl: '#050608' },
  chrome:   { hi: '#ffffff', mid: '#b7c2cd', lo: '#4c5560', rim: '#dce4ec', knurl: '#3b434d' },
  titanium: { hi: '#d3e3f2', mid: '#6f859b', lo: '#2b3a4b', rim: '#92a8be', knurl: '#1c2734' },
  gold:     { hi: '#fff6be', mid: '#dfa91e', lo: '#785404', rim: '#f5cc52', knurl: '#523802' },
};

const CLAMP_PALETTE = {
  steel: null,
  red:   { hi: '#ff8a8e', mid: '#d93d43', lo: '#7b1b1f', rim: '#ffadb0' },
  gold:  { hi: '#fff4b3', mid: '#e8b522', lo: '#8c6306', rim: '#ffe073' },
  blue:  { hi: '#8ab4ff', mid: '#2f6bea', lo: '#173c91', rim: '#b2ceff' },
  green: { hi: '#82ebb3', mid: '#35b371', lo: '#17623a', rim: '#aef5cf' },
  black: { hi: '#737982', mid: '#2c3036', lo: '#0d0f13', rim: '#525861' },
};

const TIER_COLORS = {
  red:    { hi: '#ff7075', base: '#e24147', mid: '#c42e34', lo: '#7e181d', ring: '#ff9fa3', ink: '#ffffff' },
  blue:   { hi: '#6ca0ff', base: '#2f6bea', mid: '#2253c2', lo: '#13327a', ring: '#8bb6ff', ink: '#ffffff' },
  yellow: { hi: '#ffe573', base: '#f4c024', mid: '#d49f10', lo: '#875f04', ring: '#fff0a6', ink: '#261d04' },
  green:  { hi: '#6be3a3', base: '#35b371', mid: '#238f56', lo: '#125431', ring: '#98f0c0', ink: '#ffffff' },
};

let uid = 0;

const f = (n) => Number(n.toFixed(2));
const proj = (u, v = 0, w = 0) => ({
  x: CX + u * U.x + v * V.x + w * W.x,
  y: CY + u * U.y + v * V.y + w * W.y,
});
const pt = (u, v = 0, w = 0) => {
  const p = proj(u, v, w);
  return `${f(p.x)},${f(p.y)}`;
};

function cylinderBodyPath(u1, u2, r) {
  const c1 = proj(u1);
  const c2 = proj(u2);
  const rx = f(r * ELLIPSE_RX);
  const ry = f(r * ELLIPSE_RY);
  const a1x = f(c1.x + r * TAN.x);
  const a1y = f(c1.y + r * TAN.y);
  const a2x = f(c2.x + r * TAN.x);
  const a2y = f(c2.y + r * TAN.y);
  const b2x = f(c2.x - r * TAN.x);
  const b2y = f(c2.y - r * TAN.y);
  const b1x = f(c1.x - r * TAN.x);
  const b1y = f(c1.y - r * TAN.y);
  // Łuk od B1 do A1 po tylnej (lewej) stronie walca tworzy gładką obwiednię bez schodków.
  return `M${a1x},${a1y} L${a2x},${a2y} A${rx},${ry} ${ELLIPSE_ROT} 0 1 ${b2x},${b2y} L${b1x},${b1y} A${rx},${ry} ${ELLIPSE_ROT} 0 1 ${a1x},${a1y} Z`;
}

function faceMatrix(u) {
  const c = proj(u);
  return `matrix(${W.x} ${W.y} ${V.x} ${V.y} ${f(c.x)} ${f(c.y)})`;
}

// Jednostkowy wektor prostopadły do osi gryfu U (w dół na ekranie), dla idealnie równego cieniowania walca.
const U_LEN = Math.hypot(U.x, U.y);
const N = { x: -U.y / U_LEN, y: U.x / U_LEN };

function metalGradDef(id, p) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="${p.lo}"/>
    <stop offset="22%" stop-color="${p.hi}"/>
    <stop offset="44%" stop-color="${p.mid}"/>
    <stop offset="78%" stop-color="${p.lo}"/>
    <stop offset="94%" stop-color="${p.rim}"/>
    <stop offset="100%" stop-color="${p.lo}"/>
  </linearGradient>`;
}

function cylGradDef(id, p, radius) {
  // Gradient w przestrzeni użytkownika prostopadły do U: identyczny połysk na całej długości gryfu i tulei.
  const span = radius * 1.04;
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f(CX - N.x * span)}" y1="${f(CY - N.y * span)}" x2="${f(CX + N.x * span)}" y2="${f(CY + N.y * span)}">
    <stop offset="0%" stop-color="${p.lo}"/>
    <stop offset="20%" stop-color="${p.hi}"/>
    <stop offset="44%" stop-color="${p.mid}"/>
    <stop offset="76%" stop-color="${p.lo}"/>
    <stop offset="93%" stop-color="${p.rim}"/>
    <stop offset="100%" stop-color="${p.lo}"/>
  </linearGradient>`;
}

function platePalette(tier, skin) {
  const t = TIER_COLORS[tier] ?? TIER_COLORS.blue;
  if (skin === 'gold') {
    return {
      hi: '#fff5b8', base: '#e5b224', mid: '#c4900e', lo: '#6e4d03',
      dish: '#b8860a', ring: '#fff2a8', hubHi: '#fff7cc', hubLo: '#8c6406',
      ink: '#2a1f03', neon: null, stripe: null,
    };
  }
  if (skin === 'iron') {
    return {
      hi: '#747a84', base: '#43474f', mid: '#31353c', lo: '#17191d',
      dish: '#2a2d33', ring: '#636973', hubHi: '#9ea6b0', hubLo: '#3e444c',
      ink: '#eef1f5', neon: null, stripe: null,
    };
  }
  if (skin === 'stripe') {
    return {
      hi: '#434852', base: '#21252b', mid: '#171a1f', lo: '#0b0d10',
      dish: '#15181d', ring: t.base, hubHi: '#d4dce5', hubLo: '#535c67',
      ink: '#f1f3f5', neon: null, stripe: t.base,
    };
  }
  if (skin === 'neon') {
    return {
      hi: '#242933', base: '#101319', mid: '#0b0d12', lo: '#050608',
      dish: '#0a0c10', ring: t.base, hubHi: '#8a94a0', hubLo: '#2b3038',
      ink: t.hi, neon: t.base, stripe: t.base,
    };
  }
  return {
    hi: t.hi, base: t.base, mid: t.mid, lo: t.lo,
    dish: t.mid, ring: t.ring, hubHi: '#e3eaf2', hubLo: '#57606b',
    ink: t.ink, neon: null, stripe: null,
  };
}

function renderPlatform(ns, hasPlates, neonGlows) {
  const uL = -194;
  const uR = 194;
  const uWoodL = -68;
  const uWoodR = 68;
  const wBack = -96;
  const wFront = 96;
  const vTop = FLOOR_V;
  const vBot = FLOOR_V + 10;

  // Zewnętrzna stalowa rama pomostu + grubość przedniej i prawej krawędzi
  const outerTop = `${pt(uL, vTop, wBack)} ${pt(uR, vTop, wBack)} ${pt(uR, vTop, wFront)} ${pt(uL, vTop, wFront)}`;
  const frontWall = `${pt(uL, vTop, wFront)} ${pt(uR, vTop, wFront)} ${pt(uR, vBot, wFront)} ${pt(uL, vBot, wFront)}`;
  const rightWall = `${pt(uR, vTop, wBack)} ${pt(uR, vTop, wFront)} ${pt(uR, vBot, wFront)} ${pt(uR, vBot, wBack)}`;
  const leftWall = `${pt(uL, vTop, wBack)} ${pt(uL, vTop, wFront)} ${pt(uL, vBot, wFront)} ${pt(uL, vBot, wBack)}`;

  // Wewnętrzne pole gumy (6px ramki stalowej)
  const pad = 7;
  const rubber = `${pt(uL + pad, vTop, wBack + pad)} ${pt(uR - pad, vTop, wBack + pad)} ${pt(uR - pad, vTop, wFront - pad)} ${pt(uL + pad, vTop, wFront - pad)}`;

  // Drewniany środek: 8 desek dębowych wzdłuż osi W
  const planks = 8;
  const plankColors = ['#cfa979', '#c49b69', '#d6b283', '#be9562', '#d2ac7c', '#c79f6d', '#d8b587', '#c19866'];
  const woodWidth = uWoodR - uWoodL;
  let woodMarkup = '';
  for (let i = 0; i < planks; i += 1) {
    const a = uWoodL + (woodWidth * i) / planks;
    const b = uWoodL + (woodWidth * (i + 1)) / planks;
    const poly = `${pt(a, vTop, wBack + pad)} ${pt(b, vTop, wBack + pad)} ${pt(b, vTop, wFront - pad)} ${pt(a, vTop, wFront - pad)}`;
    woodMarkup += `<polygon points="${poly}" fill="${plankColors[i % plankColors.length]}"/>`;
    if (i > 0) {
      const p1 = proj(a, vTop, wBack + pad);
      const p2 = proj(a, vTop, wFront - pad);
      woodMarkup += `<line x1="${f(p1.x)}" y1="${f(p1.y)}" x2="${f(p2.x)}" y2="${f(p2.y)}" stroke="#000" stroke-opacity="0.16" stroke-width="0.9"/>`;
    }
  }
  // Subtelne poprzeczne łączenia klepek
  for (const wMark of [-42, 18, 56]) {
    const p1 = proj(uWoodL, vTop, wMark);
    const p2 = proj(uWoodR, vTop, wMark);
    woodMarkup += `<line x1="${f(p1.x)}" y1="${f(p1.y)}" x2="${f(p2.x)}" y2="${f(p2.y)}" stroke="#000" stroke-opacity="0.09" stroke-width="0.8"/>`;
  }
  const woodOverlay = `${pt(uWoodL, vTop, wBack + pad)} ${pt(uWoodR, vTop, wBack + pad)} ${pt(uWoodR, vTop, wFront - pad)} ${pt(uWoodL, vTop, wFront - pad)}`;

  // Strefy zrzutu (białe, bardzo subtelne linie techniczne na gumie)
  const laneL = `${pt(uL + 18, vTop, wBack + 18)} ${pt(uWoodL - 10, vTop, wBack + 18)} ${pt(uWoodL - 10, vTop, wFront - 18)} ${pt(uL + 18, vTop, wFront - 18)}`;
  const laneR = `${pt(uWoodR + 10, vTop, wBack + 18)} ${pt(uR - 18, vTop, wBack + 18)} ${pt(uR - 18, vTop, wFront - 18)} ${pt(uWoodR + 10, vTop, wFront - 18)}`;

  // Stalowe narożniki z nitami
  const bolts = [
    [uL + 4, wBack + 4], [uR - 4, wBack + 4], [uR - 4, wFront - 4], [uL + 4, wFront - 4],
  ].map(([u, w]) => {
    const p = proj(u, vTop, w);
    return `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="1.6" fill="#525a64"/>`;
  }).join('');

  // Cienie kontaktowe pod krążkami i pod gryfem
  const cLeft = proj(-102, vTop, 8);
  const cRight = proj(102, vTop, 8);
  const cBar = proj(0, vTop, 6);
  const shadowOpacity = hasPlates ? 0.78 : 0.42;

  const neonFloor = neonGlows.map(({ u, color }) => {
    const p = proj(u, vTop, 4);
    return `<ellipse cx="${f(p.x)}" cy="${f(p.y)}" rx="30" ry="13" transform="rotate(17 ${f(p.x)} ${f(p.y)})" fill="${color}" opacity="0.22" filter="url(#${ns}-blur)"/>`;
  }).join('');

  return `<g class="svg-platform" aria-hidden="true">
    <polygon points="${pt(uL - 8, vBot + 3, wBack - 4)} ${pt(uR + 8, vBot + 3, wBack - 4)} ${pt(uR + 8, vBot + 5, wFront + 8)} ${pt(uL - 8, vBot + 5, wFront + 8)}" fill="#000" opacity="0.45" filter="url(#${ns}-blur)"/>
    <polygon points="${leftWall}" fill="#14171c"/>
    <polygon points="${frontWall}" fill="url(#${ns}-edge)"/>
    <polygon points="${rightWall}" fill="#101318"/>
    <polygon points="${outerTop}" fill="#262b33" stroke="#39414c" stroke-width="0.9"/>
    <polygon points="${rubber}" fill="#1a1e24"/>
    <polygon points="${rubber}" fill="url(#${ns}-rubber)"/>
    <polygon points="${laneL}" fill="none" stroke="#fff" stroke-opacity="0.09" stroke-width="1.3" stroke-linejoin="round"/>
    <polygon points="${laneR}" fill="none" stroke="#fff" stroke-opacity="0.09" stroke-width="1.3" stroke-linejoin="round"/>
    ${woodMarkup}
    <polygon points="${woodOverlay}" fill="url(#${ns}-wood-light)" stroke="#000" stroke-opacity="0.32" stroke-width="1"/>
    ${bolts}
    ${neonFloor}
    <ellipse cx="${f(cBar.x)}" cy="${f(cBar.y)}" rx="120" ry="13" transform="rotate(17.8 ${f(cBar.x)} ${f(cBar.y)})" fill="#000" opacity="0.32" filter="url(#${ns}-blur)"/>
    ${hasPlates ? `<ellipse cx="${f(cLeft.x)}" cy="${f(cLeft.y)}" rx="46" ry="20" transform="rotate(17.8 ${f(cLeft.x)} ${f(cLeft.y)})" fill="#000" opacity="${shadowOpacity}" filter="url(#${ns}-blur)"/>
    <ellipse cx="${f(cRight.x)}" cy="${f(cRight.y)}" rx="46" ry="20" transform="rotate(17.8 ${f(cRight.x)} ${f(cRight.y)})" fill="#000" opacity="${shadowOpacity}" filter="url(#${ns}-blur)"/>` : ''}
  </g>`;
}

function renderShaftSegment(u1, u2, r, fillUrl, { knurlPattern = null, endCap = false, groove = false } = {}) {
  const body = cylinderBodyPath(u1, u2, r);
  const c2 = proj(u2);
  let out = `<path d="${body}" fill="url(#${fillUrl})"/>`;
  if (knurlPattern) {
    out += `<path d="${body}" fill="url(#${knurlPattern})" opacity="0.58"/>`;
  }
  // Subtelna linia blasku wzdłuż górnej krawędzi walca
  const h1 = proj(u1, -r * 0.48, r * 0.16);
  const h2 = proj(u2, -r * 0.48, r * 0.16);
  out += `<line x1="${f(h1.x)}" y1="${f(h1.y)}" x2="${f(h2.x)}" y2="${f(h2.y)}" stroke="#fff" stroke-opacity="0.35" stroke-width="${r > 6 ? 1.4 : 1}" stroke-linecap="round"/>`;
  if (groove) {
    // Rysy tokarskie na tulei olimpijskiej
    const steps = Math.max(2, Math.floor((u2 - u1) / 9));
    for (let i = 1; i < steps; i += 1) {
      const ug = u1 + ((u2 - u1) * i) / steps;
      const g1 = proj(ug, -r * 0.85, 0);
      const g2 = proj(ug, r * 0.85, 0);
      out += `<line x1="${f(g1.x)}" y1="${f(g1.y)}" x2="${f(g2.x)}" y2="${f(g2.y)}" stroke="#000" stroke-opacity="0.16" stroke-width="0.7"/>`;
    }
  }
  if (endCap) {
    out += `<g transform="${faceMatrix(u2)}">
      <circle cx="0" cy="0" r="${f(r)}" fill="url(#${fillUrl})" stroke="#000" stroke-opacity="0.35" stroke-width="0.8"/>
      <circle cx="0" cy="0" r="${f(r * 0.52)}" fill="#1c2026" stroke="#fff" stroke-opacity="0.24" stroke-width="0.7"/>
      <circle cx="0" cy="0" r="${f(r * 0.24)}" fill="#4b535e"/>
    </g>`;
  }
  return out;
}

function renderCollar(u1, u2, r, fillUrl) {
  const body = cylinderBodyPath(u1, u2, r);
  return `<g class="svg-collar">
    <path d="${body}" fill="url(#${fillUrl})" stroke="#000" stroke-opacity="0.28" stroke-width="0.7"/>
    <g transform="${faceMatrix(u2)}">
      <circle cx="0" cy="0" r="${f(r)}" fill="url(#${fillUrl})" stroke="#fff" stroke-opacity="0.28" stroke-width="0.9"/>
      <circle cx="0" cy="0" r="${f(r * 0.72)}" fill="none" stroke="#000" stroke-opacity="0.28" stroke-width="1.2"/>
      <circle cx="0" cy="0" r="${f(SLEEVE_R * 0.96)}" fill="#16191f"/>
    </g>
  </g>`;
}

function renderClamp(u1, u2, fillUrl, palette, extraClass = '', style = '') {
  const body = cylinderBodyPath(u1, u2, CLAMP_R);
  // Górny zaczep szybkozamykacza (jaw-collar latch)
  const l1 = proj(u1 + 1.5, -CLAMP_R - 2.6, -2.5);
  const l2 = proj(u2 - 1.5, -CLAMP_R - 2.6, -2.5);
  const l3 = proj(u2 - 1.5, -CLAMP_R + 1.5, 2.5);
  const l4 = proj(u1 + 1.5, -CLAMP_R + 1.5, 2.5);
  return `<g class="svg-clamp${extraClass}"${style ? ` style="${style}"` : ''}>
    <path d="${body}" fill="url(#${fillUrl})" stroke="#000" stroke-opacity="0.32" stroke-width="0.75"/>
    <polygon points="${f(l1.x)},${f(l1.y)} ${f(l2.x)},${f(l2.y)} ${f(l3.x)},${f(l3.y)} ${f(l4.x)},${f(l4.y)}" fill="${palette.hi}" stroke="#000" stroke-opacity="0.35" stroke-width="0.7"/>
    <g transform="${faceMatrix(u2)}">
      <circle cx="0" cy="0" r="${f(CLAMP_R)}" fill="url(#${fillUrl})" stroke="#fff" stroke-opacity="0.32" stroke-width="0.9"/>
      <circle cx="0" cy="0" r="${f(CLAMP_R * 0.76)}" fill="none" stroke="#000" stroke-opacity="0.25" stroke-width="1"/>
      <circle cx="0" cy="0" r="${f(SLEEVE_R * 1.02)}" fill="#15181e" stroke="#fff" stroke-opacity="0.22" stroke-width="0.8"/>
    </g>
  </g>`;
}

function renderEmptyPlate(u1, u2, extraClass = '') {
  const um = (u1 + u2) / 2;
  return `<g class="svg-plate-empty${extraClass}">
    <g transform="${faceMatrix(um)}">
      <circle cx="0" cy="0" r="${EMPTY_R}" fill="#ffffff" fill-opacity="0.035" stroke="#7d8998" stroke-width="2.1" stroke-dasharray="6 5"/>
      <circle cx="0" cy="0" r="${f(EMPTY_R * 0.34)}" fill="none" stroke="#7d8998" stroke-opacity="0.5" stroke-width="1.3" stroke-dasharray="3 3"/>
    </g>
  </g>`;
}

function renderPlate(ns, { u1, u2, r, tier, skin, sets, showLabel, extraClass = '', style = '' }) {
  const p = platePalette(tier, skin);
  const gradBody = `${ns}-pb-${tier}-${skin}`;
  const gradFace = `${ns}-pf-${tier}-${skin}`;
  const gradHub = `${ns}-ph-${skin}`;
  const body = cylinderBodyPath(u1, u2, r);
  const midU = (u1 + u2) / 2;
  const stripeW = Math.max(2.4, (u2 - u1) * 0.34);

  // Obrys neonowy albo pasek na obwodzie walca
  let rimDetail = '';
  if (p.stripe) {
    const stripePath = cylinderBodyPath(midU - stripeW / 2, midU + stripeW / 2, r + 0.15);
    rimDetail = `<path d="${stripePath}" fill="${p.stripe}" opacity="${p.neon ? '0.95' : '0.88'}"${p.neon ? ` filter="url(#${ns}-neon)"` : ''}/>`;
  }

  // Delikatny blask wzdłuż górnego rantu krążka
  const g1 = proj(u1 + 0.8, -r * 0.86, -r * 0.18);
  const g2 = proj(u2 - 0.8, -r * 0.86, -r * 0.18);
  const rimHighlight = `<line x1="${f(g1.x)}" y1="${f(g1.y)}" x2="${f(g2.x)}" y2="${f(g2.y)}" stroke="#fff" stroke-opacity="${skin === 'gold' ? '0.68' : '0.34'}" stroke-width="1.6" stroke-linecap="round"/>`;

  // 4 symetryczne przetłoczenia (styl kalibrowanych krążków z zawodów)
  const ribW = f(Math.max(2.4, r * 0.11));
  const ribH = f(Math.max(4.5, r * 0.14));
  const ribOff = f(r * 0.82);
  const ribColor = p.neon ? p.neon : skin === 'gold' ? '#fff4b8' : '#ffffff';
  const ribOpacity = p.neon ? 0.65 : skin === 'iron' ? 0.12 : 0.2;

  const hubR = f(Math.max(SLEEVE_R + 3.2, r * 0.34));
  const boreR = f(SLEEVE_R * 1.02);
  const pinOff = f((hubR * 1 + boreR * 1) / 2);

  let labelMarkup = '';
  if (showLabel && r >= 22) {
    const lp = proj((u1 + u2) / 2, -r * 0.88, -r * 0.14);
    const fontSize = r >= 40 ? 11.5 : r >= 30 ? 10.5 : 9;
    labelMarkup = `<text x="${f(lp.x)}" y="${f(lp.y + 3.5)}" text-anchor="middle" font-family="var(--font-data)" font-weight="700" font-size="${fontSize}" fill="${p.ink}" style="paint-order:stroke;stroke:${p.ink === '#ffffff' ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.4)'};stroke-width:2.4px">${sets}</text>`;
  }

  return `<g class="svg-plate${extraClass}"${style ? ` style="${style}"` : ''}>
    <path d="${body}" fill="url(#${gradBody})" stroke="#000" stroke-opacity="0.38" stroke-width="0.8"/>
    ${rimDetail}
    ${rimHighlight}
    <g transform="${faceMatrix(u2)}">
      ${p.neon ? `<circle cx="0" cy="0" r="${f(r)}" fill="none" stroke="${p.neon}" stroke-width="2.6" filter="url(#${ns}-neon)"/>` : ''}
      <circle cx="0" cy="0" r="${f(r)}" fill="url(#${gradFace})" stroke="${p.neon ? p.neon : '#000'}" stroke-opacity="${p.neon ? 0.95 : 0.38}" stroke-width="${p.neon ? 1.8 : 0.9}"/>
      <circle cx="0" cy="0" r="${f(r * 0.94)}" fill="none" stroke="#fff" stroke-opacity="${skin === 'gold' ? 0.55 : 0.22}" stroke-width="1.1"/>
      <circle cx="0" cy="0" r="${f(r * 0.78)}" fill="${p.dish}" stroke="#000" stroke-opacity="0.34" stroke-width="1.3"/>
      <circle cx="0" cy="0" r="${f(r * 0.76)}" fill="none" stroke="${p.ring}" stroke-opacity="${p.neon || p.stripe ? 0.92 : 0.42}" stroke-width="${p.neon || p.stripe ? 2.4 : 1.5}"/>
      <g fill="${ribColor}" fill-opacity="${ribOpacity}">
        <rect x="${f(-ribW / 2)}" y="${f(-ribOff - ribH / 2)}" width="${ribW}" height="${ribH}" rx="1.4"/>
        <rect x="${f(-ribW / 2)}" y="${f(ribOff - ribH / 2)}" width="${ribW}" height="${ribH}" rx="1.4"/>
        <rect x="${f(-ribOff - ribH / 2)}" y="${f(-ribW / 2)}" width="${ribH}" height="${ribW}" rx="1.4"/>
        <rect x="${f(ribOff - ribH / 2)}" y="${f(-ribW / 2)}" width="${ribH}" height="${ribW}" rx="1.4"/>
      </g>
      <circle cx="0" cy="0" r="${f(Number(hubR) + 2.4)}" fill="none" stroke="#000" stroke-opacity="0.35" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="${hubR}" fill="url(#${gradHub})" stroke="#fff" stroke-opacity="0.32" stroke-width="0.8"/>
      <circle cx="0" cy="0" r="${f(Number(hubR) * 0.78)}" fill="none" stroke="#000" stroke-opacity="0.22" stroke-width="0.9"/>
      <circle cx="${f(-pinOff)}" cy="0" r="1.4" fill="#2d333c" opacity="0.75"/>
      <circle cx="${f(pinOff)}" cy="0" r="1.4" fill="#2d333c" opacity="0.75"/>
      <circle cx="0" cy="0" r="${boreR}" fill="#14181e" stroke="#000" stroke-opacity="0.6" stroke-width="1"/>
    </g>
    ${labelMarkup}
  </g>`;
}

function buildPlateDefs(ns, skin) {
  const hubBase = skin === 'gold'
    ? { hi: '#fff7cc', mid: '#e2b126', lo: '#7d5704' }
    : skin === 'iron'
      ? { hi: '#9aa2ad', mid: '#596069', lo: '#2b2f36' }
      : { hi: '#eef3f8', mid: '#9aa4b0', lo: '#48505a' };

  let defs = `<linearGradient id="${ns}-ph-${skin}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="${hubBase.hi}"/>
    <stop offset="50%" stop-color="${hubBase.mid}"/>
    <stop offset="100%" stop-color="${hubBase.lo}"/>
  </linearGradient>`;

  for (const tier of ['red', 'blue', 'yellow', 'green']) {
    const p = platePalette(tier, skin);
    defs += `<linearGradient id="${ns}-pb-${tier}-${skin}" x1="0.3" y1="0" x2="0.7" y2="1">
      <stop offset="0%" stop-color="${p.mid}"/>
      <stop offset="18%" stop-color="${p.hi}"/>
      <stop offset="48%" stop-color="${p.base}"/>
      <stop offset="82%" stop-color="${p.lo}"/>
      <stop offset="100%" stop-color="${p.mid}"/>
    </linearGradient>
    <linearGradient id="${ns}-pf-${tier}-${skin}" x1="0.15" y1="0.05" x2="0.85" y2="0.95">
      <stop offset="0%" stop-color="${p.hi}"/>
      <stop offset="35%" stop-color="${p.base}"/>
      <stop offset="100%" stop-color="${p.lo}"/>
    </linearGradient>`;
  }
  return defs;
}

/**
 * Pełna wektorowa scena sztangi 3D na pomoście.
 * Kolejność rysowania od lewej (u = -175) do prawej (u = +175) daje dokładne zasłanianie 3D.
 */
export function barbellSvg({
  load = { plates: [], empty: 0 },
  bar = 'steel',
  plates: skin = 'colour',
  clamp = 'steel',
  met = false,
  arrival = null,
  hadSlot = false,
  labels = false,
  chalk = false,
} = {}) {
  uid += 1;
  const ns = `bb${uid}`;
  const barPal = BAR_PALETTE[bar] ?? BAR_PALETTE.steel;
  const clampPal = CLAMP_PALETTE[clamp] ?? barPal;
  const shaftGrad = `${ns}-shaft`;
  const sleeveGrad = `${ns}-sleeve`;
  const collarGrad = `${ns}-collar`;
  const clampGrad = `${ns}-clamp`;

  const totalSlots = load.plates.length + load.empty;
  const pw = Math.min(20, plateWidth(totalSlots) * 0.94);

  // Pozycje na prawej tulei (od kołnierza na zewnątrz) i symetrycznie na lewej.
  const rightStart = HALF_SHAFT + COLLAR_W + 2.5;
  const leftStart = -(HALF_SHAFT + COLLAR_W + 2.5);
  const sleeveOuter = HALF_SHAFT + COLLAR_W + SLEEVE_LEN;

  const rightSlots = [];
  const leftSlots = [];
  for (let i = 0; i < load.plates.length; i += 1) {
    const sets = load.plates[i];
    const r = Math.max(20, Math.min(48, plateHeight(sets) * PLATE_SCALE_R));
    const offset = i * (pw + PLATE_GAP);
    const tier = plateTier(sets);
    rightSlots.push({ kind: 'plate', index: i, sets, tier, r, u1: rightStart + offset, u2: rightStart + offset + pw });
    leftSlots.push({ kind: 'plate', index: i, sets, tier, r, u1: leftStart - offset - pw, u2: leftStart - offset });
  }
  for (let e = 0; e < load.empty; e += 1) {
    const offset = (load.plates.length + e) * (pw + PLATE_GAP);
    rightSlots.push({ kind: 'empty', index: load.plates.length + e, u1: rightStart + offset, u2: rightStart + offset + pw });
    leftSlots.push({ kind: 'empty', index: load.plates.length + e, u1: leftStart - offset - pw, u2: leftStart - offset });
  }

  const stackSpan = totalSlots ? totalSlots * (pw + PLATE_GAP) : 0;
  const rightClampU1 = rightStart + stackSpan + 1;
  const leftClampU2 = leftStart - stackSpan - 1;

  const neonGlows = skin === 'neon'
    ? [
      ...leftSlots.filter((s) => s.kind === 'plate').map((s) => ({ u: (s.u1 + s.u2) / 2, color: TIER_COLORS[s.tier].base })),
      ...rightSlots.filter((s) => s.kind === 'plate').map((s) => ({ u: (s.u1 + s.u2) / 2, color: TIER_COLORS[s.tier].base })),
    ]
    : [];

  // Rysowanie od tyłu (lewa końcówka) do przodu (prawa końcówka)
  let scene = renderPlatform(ns, load.plates.length > 0, neonGlows);

  // 1. Lewa tuleja (część na zewnątrz od lewego zacisku/krążków)
  const leftOuterTip = -sleeveOuter;
  const leftInnerStop = met ? leftClampU2 - CLAMP_W : (leftSlots.length ? leftSlots[leftSlots.length - 1].u1 : leftStart);
  if (leftInnerStop > leftOuterTip) {
    scene += renderShaftSegment(leftOuterTip, leftInnerStop + 2, SLEEVE_R, sleeveGrad, { groove: true });
  }

  // 2. Lewy zacisk (jeśli cel osiągnięty)
  const travelFor = (idx, dir) => {
    const dist = plateTravel(idx, pw) * 0.92;
    return `--tx:${f(dir * dist * U.x)}px;--ty:${f(dir * dist * U.y)}px;--hx:${f(dir * 3.5 * U.x)}px;--hy:${f(dir * 3.5 * U.y)}px;--sx:${f(dir * 1.8 * U.x)}px;--sy:${f(dir * 1.8 * U.y)}px`;
  };
  if (met) {
    scene += renderClamp(
      leftClampU2 - CLAMP_W,
      leftClampU2,
      clampGrad,
      clampPal,
      arrival ? ' arrive svg-clamp-new' : '',
      arrival ? travelFor(totalSlots, 1) : '',
    );
  }

  // 3. Lewa strona: puste miejsca i krążki od najbardziej zewnętrznego do wewnętrznego (rosnące u!)
  const leftOrdered = [...leftSlots].reverse();
  for (const item of leftOrdered) {
    if (item.kind === 'empty') {
      // Ciągła tuleja przechodząca przez puste miejsce na krążek
      scene += renderShaftSegment(item.u1 - 2.6, item.u2 + 2.6, SLEEVE_R, sleeveGrad, { groove: true });
      scene += renderEmptyPlate(item.u1, item.u2);
    } else {
      scene += renderShaftSegment(item.u1 - 2.5, item.u1 + 1, SLEEVE_R, sleeveGrad);
      const isNewest = arrival && item.index === load.plates.length - 1;
      const isHit = arrival && item.index < load.plates.length - 1;
      if (isNewest && hadSlot) scene += renderEmptyPlate(item.u1, item.u2, ' arrive svg-plate-leaving');
      scene += renderPlate(ns, {
        ...item,
        skin,
        showLabel: false,
        extraClass: isNewest ? ' arrive svg-plate-new' : isHit ? ' arrive svg-plate-hit' : '',
        style: arrival ? travelFor(item.index, 1) : '',
      });
    }
  }
  // Tuleja między wewnętrznym lewym krążkiem a kołnierzem
  scene += renderShaftSegment(leftSlots.length ? leftSlots[0].u2 - 1 : leftOuterTip, -HALF_SHAFT - COLLAR_W + 1, SLEEVE_R, sleeveGrad, { groove: !leftSlots.length });

  // 4. Lewy kołnierz
  scene += renderCollar(-HALF_SHAFT - COLLAR_W, -HALF_SHAFT, COLLAR_R, collarGrad);

  // 5. Środkowy gryf z drobnym radełkowaniem (lewy chwyt, środek, prawy chwyt + pierścienie znacznikowe)
  scene += renderShaftSegment(-HALF_SHAFT - 1, HALF_SHAFT + 1, SHAFT_R, shaftGrad);
  for (const [k1, k2] of [[-54, -22], [-10, 10], [22, 54]]) {
    scene += `<path d="${cylinderBodyPath(k1, k2, SHAFT_R + 0.05)}" fill="url(#${ns}-knurl)" opacity="0.46"/>`;
  }
  for (const markU of [-38, 38]) {
    scene += renderShaftSegment(markU - 1.2, markU + 1.2, SHAFT_R + 0.1, shaftGrad);
  }

  // 6. Prawy kołnierz
  scene += renderCollar(HALF_SHAFT, HALF_SHAFT + COLLAR_W, COLLAR_R, collarGrad);

  // 7. Prawa strona: krążki i puste miejsca od wewnętrznego do zewnętrznego (rosnące u!)
  let chalkAnchor = null;
  for (const item of rightSlots) {
    if (item.kind === 'empty') {
      scene += renderShaftSegment(item.u1 - 2.6, item.u2 + 2.6, SLEEVE_R, sleeveGrad, { groove: true });
      scene += renderEmptyPlate(item.u1, item.u2);
    } else {
      scene += renderShaftSegment(item.u1 - 2.6, item.u1 + 1, SLEEVE_R, sleeveGrad);
      const isNewest = arrival && item.index === load.plates.length - 1;
      const isHit = arrival && item.index < load.plates.length - 1;
      if (isNewest && hadSlot) scene += renderEmptyPlate(item.u1, item.u2, ' arrive svg-plate-leaving');
      if (isNewest) chalkAnchor = proj(item.u1, 0, 0);
      scene += renderPlate(ns, {
        ...item,
        skin,
        showLabel: labels,
        extraClass: isNewest ? ' arrive svg-plate-new' : isHit ? ' arrive svg-plate-hit' : '',
        style: arrival ? travelFor(item.index, -1) : '',
      });
    }
  }

  // 8. Prawy zacisk
  if (met) {
    scene += renderShaftSegment(rightClampU1 - 2.5, rightClampU1 + 1, SLEEVE_R, sleeveGrad);
    scene += renderClamp(
      rightClampU1,
      rightClampU1 + CLAMP_W,
      clampGrad,
      clampPal,
      arrival ? ' arrive svg-clamp-new' : '',
      arrival ? travelFor(totalSlots, -1) : '',
    );
  }

  // 9. Prawa tuleja z frezowaną zaślepką na końcu
  const rightTailStart = met ? rightClampU1 + CLAMP_W - 1 : (rightSlots.length ? rightSlots[rightSlots.length - 1].u2 - 1 : rightStart - 2.5);
  scene += renderShaftSegment(rightTailStart, sleeveOuter, SLEEVE_R, sleeveGrad, { endCap: true, groove: true });

  // 10. Opcjonalna chmurka magnezji w SVG przy uderzeniu krążka
  if (arrival && chalk && chalkAnchor) {
    let puffs = '';
    for (let i = 0; i < 14; i += 1) {
      const a = i * 2.39996;
      const dist = 16 + ((i * 0.618) % 1) * 28;
      puffs += `<circle class="svg-chalk arrive" cx="${f(chalkAnchor.x)}" cy="${f(chalkAnchor.y)}" r="6" fill="url(#${ns}-chalk)" style="--dx:${f(Math.cos(a) * dist)}px;--dy:${f(Math.sin(a) * dist)}px"/>`;
    }
    scene += `<g class="svg-chalk-puff" aria-hidden="true">${puffs}</g>`;
  }

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 420 228');
  svg.setAttribute('class', 'barbell-svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<defs>
    ${cylGradDef(shaftGrad, barPal, SHAFT_R)}
    ${cylGradDef(sleeveGrad, barPal, SLEEVE_R)}
    ${cylGradDef(collarGrad, barPal, COLLAR_R)}
    ${cylGradDef(clampGrad, clampPal, CLAMP_R)}
    ${buildPlateDefs(ns, skin)}
    <linearGradient id="${ns}-edge" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#313741"/>
      <stop offset="100%" stop-color="#0b0d10"/>
    </linearGradient>
    <radialGradient id="${ns}-wood-light" cx="50%" cy="42%" r="62%">
      <stop offset="0%" stop-color="#fff8ea" stop-opacity="0.22"/>
      <stop offset="70%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.28"/>
    </radialGradient>
    <pattern id="${ns}-rubber" width="6" height="6" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.8" r="0.65" fill="#fff" fill-opacity="0.06"/>
      <circle cx="4.6" cy="4.4" r="0.55" fill="#fff" fill-opacity="0.045"/>
      <circle cx="4.2" cy="1.2" r="0.5" fill="#000" fill-opacity="0.25"/>
    </pattern>
    <pattern id="${ns}-knurl" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
      <path d="M0,0 L2.4,2.4 M2.4,0 L0,2.4" stroke="${barPal.knurl}" stroke-width="0.48" opacity="0.72"/>
      <path d="M0,1.2 L1.2,0 M1.2,2.4 L2.4,1.2" stroke="#fff" stroke-width="0.28" opacity="0.22"/>
    </pattern>
    <radialGradient id="${ns}-chalk" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <filter id="${ns}-blur" x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="4.5"/>
    </filter>
    <filter id="${ns}-neon" x="-35%" y="-35%" width="170%" height="170%">
      <feGaussianBlur stdDeviation="2.8" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  ${scene}`;
  return svg;
}

/**
 * Lekka, ostra miniatura wektorowa do listy przedmiotów w sklepie (76 × 48).
 * Pokazuje zbliżenie dokładnie tej części sztangi, której dotyczy przedmiot (gryf, krążki lub zacisk).
 */
export function shopBarPreviewSvg(slot, id, worn) {
  uid += 1;
  const ns = `sp${uid}`;
  const kind = id.slice(slot.length + 1);
  const barId = slot === 'bar' ? kind : worn.bar;
  const skinId = slot === 'plates' ? kind : worn.plates;
  const clampId = slot === 'clamp' ? kind : worn.clamp;

  const barPal = BAR_PALETTE[barId] ?? BAR_PALETTE.steel;
  const clampPal = CLAMP_PALETTE[clampId] ?? barPal;

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 76 48');
  svg.setAttribute('class', 'shop-bar-svg');
  svg.setAttribute('aria-hidden', 'true');

  if (slot === 'bar') {
    // Zbliżenie ukośnego gryfu: radełkowany drążek, kołnierz i tuleja z połyskiem
    svg.innerHTML = `<defs>
      ${metalGradDef(`${ns}-b`, barPal)}
      <pattern id="${ns}-k" width="3.5" height="3.5" patternUnits="userSpaceOnUse">
        <path d="M0,0 L3.5,3.5 M3.5,0 L0,3.5" stroke="${barPal.knurl}" stroke-width="0.7" opacity="0.7"/>
      </pattern>
    </defs>
    <g transform="translate(38 24) rotate(-18) translate(-38 -24)">
      <rect x="-4" y="19.5" width="46" height="9" rx="1" fill="url(#${ns}-b)"/>
      <rect x="4" y="19.5" width="30" height="9" fill="url(#${ns}-k)" opacity="0.6"/>
      <rect x="20" y="19.5" width="2.4" height="9" fill="url(#${ns}-b)"/>
      <line x1="-2" y1="21.4" x2="40" y2="21.4" stroke="#fff" stroke-opacity="0.45" stroke-width="1"/>
      <rect x="40" y="13.5" width="7" height="21" rx="2" fill="url(#${ns}-b)" stroke="#000" stroke-opacity="0.35" stroke-width="0.8"/>
      <rect x="47" y="16.5" width="32" height="15" rx="2" fill="url(#${ns}-b)" stroke="#000" stroke-opacity="0.3" stroke-width="0.7"/>
      <line x1="48" y1="19.2" x2="77" y2="19.2" stroke="#fff" stroke-opacity="0.42" stroke-width="1.3"/>
    </g>`;
    return svg;
  }

  if (slot === 'plates') {
    // Zbliżenie trzech ułożonych 3D krążków pokazujących fakturę i skórkę
    const tiers = [
      { tier: 'red', cx: 25, r: 16.5 },
      { tier: 'blue', cx: 38, r: 15 },
      { tier: 'yellow', cx: 50, r: 13.5 },
    ];
    let defs = buildPlateDefs(ns, skinId) + metalGradDef(`${ns}-b`, barPal);
    defs += `<filter id="${ns}-neon" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    let body = `<rect x="0" y="21" width="76" height="6" fill="url(#${ns}-b)"/>`;
    for (const { tier, cx, r } of tiers) {
      const p = platePalette(tier, skinId);
      const rx = f(r * 0.56);
      const ry = f(r * 0.96);
      const x1 = cx - 5;
      const x2 = cx + 2;
      body += `<g>
        <path d="M${x1},${f(24 - ry)} L${x2},${f(24 - ry)} A${rx},${ry} 0 0 1 ${x2},${f(24 + ry)} L${x1},${f(24 + ry)} A${rx},${ry} 0 0 1 ${x1},${f(24 - ry)} Z" fill="url(#${ns}-pb-${tier}-${skinId})" stroke="#000" stroke-opacity="0.4" stroke-width="0.7"/>
        ${p.stripe ? `<path d="M${x1 + 2},${f(24 - ry)} L${x1 + 4.4},${f(24 - ry)} A${rx},${ry} 0 0 1 ${x1 + 4.4},${f(24 + ry)} L${x1 + 2},${f(24 + ry)} A${rx},${ry} 0 0 1 ${x1 + 2},${f(24 - ry)} Z" fill="${p.stripe}"${p.neon ? ` filter="url(#${ns}-neon)"` : ''}/>` : ''}
        <ellipse cx="${x2}" cy="24" rx="${rx}" ry="${ry}" fill="url(#${ns}-pf-${tier}-${skinId})" stroke="${p.neon ? p.neon : '#000'}" stroke-opacity="${p.neon ? 0.95 : 0.38}" stroke-width="${p.neon ? 1.4 : 0.7}"${p.neon ? ` filter="url(#${ns}-neon)"` : ''}/>
        <ellipse cx="${x2}" cy="24" rx="${f(rx * 0.74)}" ry="${f(ry * 0.74)}" fill="${p.dish}" stroke="${p.ring}" stroke-opacity="${p.neon || p.stripe ? 0.95 : 0.4}" stroke-width="${p.neon || p.stripe ? 1.5 : 0.9}"/>
        <ellipse cx="${x2}" cy="24" rx="${f(rx * 0.34)}" ry="${f(ry * 0.34)}" fill="url(#${ns}-ph-${skinId})"/>
        <ellipse cx="${x2}" cy="24" rx="${f(rx * 0.16)}" ry="${f(ry * 0.16)}" fill="#14181e"/>
      </g>`;
    }
    body += `<rect x="52" y="21" width="24" height="6" rx="1" fill="url(#${ns}-b)"/>`;
    svg.innerHTML = `<defs>${defs}</defs>${body}`;
    return svg;
  }

  // Zbliżenie zacisku (collar) na tulei za niebieskim krążkiem
  svg.innerHTML = `<defs>
    ${metalGradDef(`${ns}-b`, barPal)}
    ${metalGradDef(`${ns}-c`, clampPal)}
    ${buildPlateDefs(ns, 'colour')}
  </defs>
  <rect x="0" y="19.5" width="76" height="9" fill="url(#${ns}-b)"/>
  <path d="M12,8 L22,8 A8.5,16 0 0 1 22,40 L12,40 A8.5,16 0 0 1 12,8 Z" fill="url(#${ns}-pb-blue-colour)" stroke="#000" stroke-opacity="0.4" stroke-width="0.7"/>
  <ellipse cx="22" cy="24" rx="8.5" ry="16" fill="url(#${ns}-pf-blue-colour)" stroke="#000" stroke-opacity="0.35" stroke-width="0.7"/>
  <ellipse cx="22" cy="24" rx="6.2" ry="12" fill="#2253c2" stroke="#8bb6ff" stroke-opacity="0.4" stroke-width="0.9"/>
  <ellipse cx="22" cy="24" rx="3.2" ry="5.6" fill="url(#${ns}-ph-colour)"/>
  <rect x="22" y="19.5" width="14" height="9" fill="url(#${ns}-b)"/>
  <g>
    <rect x="35" y="10.5" width="8" height="4.5" rx="1.2" fill="${clampPal.hi}" stroke="#000" stroke-opacity="0.4" stroke-width="0.7"/>
    <path d="M33,13.5 L44,13.5 A5.5,10.5 0 0 1 44,34.5 L33,34.5 A5.5,10.5 0 0 1 33,13.5 Z" fill="url(#${ns}-c)" stroke="#000" stroke-opacity="0.38" stroke-width="0.8"/>
    <ellipse cx="44" cy="24" rx="5.5" ry="10.5" fill="url(#${ns}-c)" stroke="#fff" stroke-opacity="0.35" stroke-width="0.8"/>
    <ellipse cx="44" cy="24" rx="2.7" ry="4.8" fill="#15181e"/>
  </g>
  <rect x="44" y="19.5" width="24" height="9" rx="1.5" fill="url(#${ns}-b)"/>
  <ellipse cx="68" cy="24" rx="2.6" ry="4.5" fill="url(#${ns}-b)" stroke="#000" stroke-opacity="0.35" stroke-width="0.7"/>
  <ellipse cx="68" cy="24" rx="1.2" ry="2.1" fill="#1c2026"/>`;
  return svg;
}
