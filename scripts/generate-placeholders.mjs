/*
 * Generates the sample/placeholder photos that ship with the site.
 *
 * Everything is drawn as SVG and rendered to JPG with sharp, so the project
 * has no external image dependencies. Replace the generated files with your
 * own photos whenever you like — filenames are what connect images to data.
 *
 *   npm run placeholder-images
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const productsDir = path.join(root, 'src', 'assets', 'products');
const latestDir = path.join(root, 'src', 'assets', 'latest');
const assetsDir = path.join(root, 'src', 'assets');
const publicDir = path.join(root, 'public');

/* ── Shared building blocks ─────────────────────────────────────────────── */

function scene(inner, options = {}) {
  const {
    from = '#f8efe1',
    to = '#ecdec9',
    glow = '#ffffff',
    glowOpacity = 0.6,
    defs = '',
    width = 1200,
    height = 1200,
  } = options;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1200 1200" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop offset="0" stop-color="${glow}" stop-opacity="${glowOpacity}"/>
      <stop offset="1" stop-color="${glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.6" stop-color="#3a2a1c" stop-opacity="0"/>
      <stop offset="1" stop-color="#3a2a1c" stop-opacity="0.12"/>
    </radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="table" tableValues="0 0.05"/>
      </feComponentTransfer>
    </filter>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="22" stdDeviation="26" flood-color="#33251a" flood-opacity="0.18"/>
    </filter>
    <filter id="soft-sm" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#33251a" flood-opacity="0.16"/>
    </filter>
    ${defs}
  </defs>
  <rect width="1200" height="1200" fill="url(#bg)"/>
  <ellipse cx="600" cy="560" rx="640" ry="620" fill="url(#glow)"/>
  ${inner}
  <rect width="1200" height="1200" fill="url(#vignette)"/>
  <rect width="1200" height="1200" filter="url(#grain)"/>
</svg>`;
}

function circleBackdrop(cx, cy, r, color = '#ffffff', opacity = 0.32) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>`;
}

/* ── Product scenes ─────────────────────────────────────────────────────── */

function earringsScene(width = 1200, height = 1500) {
  const makeEarring = (cx) => {
    const petals = Array.from({ length: 7 }, (_, index) => {
      const angle = ((index * 360) / 7).toFixed(1);
      return `<g transform="rotate(${angle} 0 0)">
        <ellipse cx="0" cy="-80" rx="45" ry="82" fill="url(#clay)" stroke="#8d3f23" stroke-opacity="0.25" stroke-width="2"/>
      </g>`;
    }).join('');

    return `<g>
      <circle cx="${cx}" cy="398" r="46" fill="none" stroke="url(#brass)" stroke-width="12"/>
      <line x1="${cx}" y1="444" x2="${cx}" y2="492" stroke="url(#brass)" stroke-width="9" stroke-linecap="round"/>
      <circle cx="${cx}" cy="500" r="12" fill="#e8c58c" stroke="#a97c38" stroke-width="2"/>
      <g transform="translate(${cx} 628)" filter="url(#soft-sm)">
        ${petals}
        <circle cx="0" cy="0" r="34" fill="#eccda8" stroke="#a98055" stroke-width="2"/>
        <circle cx="-10" cy="-9" r="8" fill="#fff6e8" opacity="0.55"/>
      </g>
    </g>`;
  };

  const inner = `
    <circle cx="600" cy="610" r="380" fill="none" stroke="#b98a5e" stroke-opacity="0.22" stroke-width="1.5"/>
    ${circleBackdrop(600, 590, 470)}
    <g filter="url(#soft)">
      ${makeEarring(402)}
      ${makeEarring(798)}
    </g>
    <circle cx="264" cy="858" r="5" fill="#b98a5e" opacity="0.45"/>
    <circle cx="944" cy="336" r="6" fill="#b98a5e" opacity="0.45"/>
    <circle cx="918" cy="880" r="4" fill="#b98a5e" opacity="0.35"/>
    <circle cx="288" cy="322" r="4" fill="#b98a5e" opacity="0.35"/>`;

  return scene(inner, {
    from: '#f8efe1',
    to: '#eddfc9',
    glow: '#fff6e6',
    width,
    height,
    defs: `
      <linearGradient id="clay" x1="0" y1="0" x2="0.35" y2="1">
        <stop offset="0" stop-color="#d07b4d"/>
        <stop offset="1" stop-color="#a44a28"/>
      </linearGradient>
      <linearGradient id="brass" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#e6c48a"/>
        <stop offset="1" stop-color="#af823a"/>
      </linearGradient>`,
  });
}

function pendantScene(width = 1200, height = 1500) {
  const inner = `
    <circle cx="600" cy="610" r="360" fill="none" stroke="#7ea99d" stroke-opacity="0.22" stroke-width="1.5"/>
    ${circleBackdrop(600, 600, 460)}
    <g filter="url(#soft)">
      <path d="M 330 232 C 408 376 500 470 600 552" fill="none" stroke="#c9c2b2" stroke-width="7" stroke-linecap="round"/>
      <path d="M 870 232 C 792 376 700 470 600 552" fill="none" stroke="#c9c2b2" stroke-width="7" stroke-linecap="round"/>
      <circle cx="600" cy="572" r="24" fill="none" stroke="url(#silver)" stroke-width="7"/>
      <polygon points="540,636 648,598 716,666 700,780 606,828 518,764" fill="url(#glass)" stroke="#d7dbd8" stroke-width="5" stroke-linejoin="round"/>
      <path d="M 566 630 C 596 612 628 600 662 606" fill="none" stroke="url(#silver)" stroke-width="6" stroke-linecap="round"/>
      <path d="M 532 706 C 578 760 654 766 704 706" fill="none" stroke="url(#silver)" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
      <ellipse cx="588" cy="678" rx="38" ry="20" transform="rotate(-32 588 678)" fill="#ffffff" opacity="0.3"/>
    </g>
    <path d="M 300 872 C 420 838 500 846 600 872 C 706 900 800 894 906 856" fill="none" stroke="#7ea99d" stroke-opacity="0.3" stroke-width="2"/>`;

  return scene(inner, {
    from: '#eaf3ef',
    to: '#d7e8e1',
    glow: '#f4fbf7',
    width,
    height,
    defs: `
      <linearGradient id="glass" x1="0.1" y1="0" x2="0.8" y2="1">
        <stop offset="0" stop-color="#a9d9c8"/>
        <stop offset="0.55" stop-color="#79b5a6"/>
        <stop offset="1" stop-color="#4f9284"/>
      </linearGradient>
      <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8ebec"/>
        <stop offset="1" stop-color="#9aa2a6"/>
      </linearGradient>`,
  });
}

function cuffScene(width = 1200, height = 1500) {
  const cx = 600;
  const cy = 620;
  const rx = 326;
  const ry = 238;
  const band = 52;

  let braid = '';
  for (let index = 0; index < 64; index += 1) {
    const angle = (index / 64) * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x1 = cx + (rx - band) * cos;
    const y1 = cy + (ry - band) * sin;
    const x2 = cx + (rx + band) * cos;
    const y2 = cy + (ry + band) * sin;
    const color = index % 2 === 0 ? '#8a6936' : '#c9a96b';
    braid += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="11" stroke-linecap="round" opacity="0.9"/>`;
  }

  const inner = `
    <ellipse cx="600" cy="906" rx="320" ry="46" fill="#5f4a2c" opacity="0.1"/>
    ${circleBackdrop(600, 590, 450)}
    <g transform="rotate(-7 600 620)" filter="url(#soft)">
      <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#b18c50" stroke-width="${band * 2}"/>
      <g>${braid}</g>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx - band}" ry="${ry - band}" fill="none" stroke="#7d5f33" stroke-width="3" stroke-opacity="0.55"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${rx + band}" ry="${ry + band}" fill="none" stroke="#7d5f33" stroke-width="3" stroke-opacity="0.55"/>
      <circle cx="600" cy="858" r="34" fill="url(#gold)" stroke="#7d5f33" stroke-width="2"/>
      <circle cx="589" cy="847" r="9" fill="#fff4dc" opacity="0.55"/>
    </g>`;

  return scene(inner, {
    from: '#f4ecdd',
    to: '#e5d8c0',
    glow: '#fdf5e6',
    width,
    height,
    defs: `
      <linearGradient id="gold" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#e7c789"/>
        <stop offset="1" stop-color="#ab7c34"/>
      </linearGradient>`,
  });
}

function ringsScene(width = 1200, height = 1500) {
  const leaf = (x, y, rotate, scale = 1) =>
    `<ellipse cx="${x}" cy="${y}" rx="${28 * scale}" ry="${12 * scale}" transform="rotate(${rotate} ${x} ${y})" fill="url(#leaf)" opacity="0.92"/>`;

  const inner = `
    ${circleBackdrop(600, 600, 460)}
    <path d="M 318 792 C 380 660 468 574 588 520" fill="none" stroke="#6f7d5d" stroke-width="6" stroke-linecap="round"/>
    ${leaf(392, 700, -52)}
    ${leaf(462, 628, -38)}
    ${leaf(536, 570, -28)}
    ${leaf(470, 700, 38, 0.85)}
    ${leaf(548, 624, 42, 0.8)}
    <g filter="url(#soft)">
      <circle cx="470" cy="600" r="152" fill="none" stroke="url(#silver)" stroke-width="14"/>
      <circle cx="628" cy="628" r="166" fill="none" stroke="url(#silver)" stroke-width="14"/>
      <circle cx="744" cy="576" r="138" fill="none" stroke="url(#silver)" stroke-width="14"/>
      <path d="M 380 492 A 152 152 0 0 1 528 458" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-opacity="0.7"/>
      <path d="M 526 530 A 166 166 0 0 1 690 486" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-opacity="0.65"/>
    </g>
    <circle cx="898" cy="842" r="5" fill="#6f7d5d" opacity="0.4"/>
    <circle cx="292" cy="354" r="4" fill="#6f7d5d" opacity="0.35"/>`;

  return scene(inner, {
    from: '#eef0e6',
    to: '#dfe5d4',
    glow: '#f9fbf3',
    width,
    height,
    defs: `
      <linearGradient id="silver" x1="0.1" y1="0" x2="0.8" y2="1">
        <stop offset="0" stop-color="#e9ecee"/>
        <stop offset="0.5" stop-color="#b9c0c4"/>
        <stop offset="1" stop-color="#8b9499"/>
      </linearGradient>
      <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8b9a76"/>
        <stop offset="1" stop-color="#667552"/>
      </linearGradient>`,
  });
}

function bagScene(width = 1200, height = 1500) {
  const bagPath =
    'M 432 560 C 402 690 372 810 356 912 Q 352 954 398 954 L 802 954 Q 848 954 844 912 C 828 810 798 690 768 560 Z';

  let stitches = '';
  for (let row = 0; row < 10; row += 1) {
    const y = 604 + row * 35;
    for (let col = 0; col < 12; col += 1) {
      const x = 348 + col * 40 + (row % 2 === 0 ? 0 : 20);
      stitches += `<path d="M ${x} ${y} l 9 11 l 9 -11" fill="none" stroke="#c7b088" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`;
    }
  }

  const inner = `
    <ellipse cx="600" cy="946" rx="300" ry="36" fill="#6b4c2c" opacity="0.12"/>
    ${circleBackdrop(600, 610, 440)}
    <g filter="url(#soft)">
      <path d="M 448 580 C 428 396 772 396 752 580" fill="none" stroke="#a9855a" stroke-width="28" stroke-linecap="round"/>
      <path d="M 448 580 C 428 396 772 396 752 580" fill="none" stroke="#d0b083" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 17"/>
      <path d="${bagPath}" fill="url(#cotton)"/>
      <g clip-path="url(#bagclip)">
        <rect x="330" y="700" width="540" height="54" fill="#c9754e" opacity="0.42"/>
        <rect x="330" y="812" width="540" height="38" fill="#c9754e" opacity="0.3"/>
        ${stitches}
      </g>
      <path d="${bagPath}" fill="none" stroke="#b39a72" stroke-width="4" opacity="0.7"/>
      <g transform="rotate(-8 742 626)">
        <rect x="700" y="606" width="88" height="44" rx="8" fill="#b98a5e"/>
        <circle cx="716" cy="628" r="3" fill="#f4e6ce"/>
        <circle cx="772" cy="628" r="3" fill="#f4e6ce"/>
      </g>
    </g>
    <path d="M 470 900 C 520 922 680 922 736 896" fill="none" stroke="#b39a72" stroke-width="3" opacity="0.45"/>`;

  return scene(inner, {
    from: '#fbf1e4',
    to: '#f1dfc7',
    glow: '#fff9ee',
    width,
    height,
    defs: `
      <linearGradient id="cotton" x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0" stop-color="#f7eeda"/>
        <stop offset="1" stop-color="#e2cda8"/>
      </linearGradient>
      <clipPath id="bagclip"><path d="${bagPath}"/></clipPath>`,
  });
}

function beanieScene(width = 1200, height = 1500) {
  let brimRibs = '';
  for (let x = 408; x <= 792; x += 26) {
    brimRibs += `<line x1="${x}" y1="772" x2="${x}" y2="850" stroke="#b5c7d8" stroke-width="4" opacity="0.6"/>`;
  }

  let domeRibs = '';
  for (let index = 0; index < 9; index += 1) {
    const offset = -320 + index * 80;
    domeRibs += `<path d="M ${600 + offset * 0.22} 548 C ${600 + offset * 0.55} 640 ${600 + offset * 0.8} 710 ${600 + offset} 772" fill="none" stroke="#5f7891" stroke-width="5" opacity="0.22"/>`;
  }

  let knit = '';
  for (let row = 0; row < 7; row += 1) {
    const y = 566 + row * 30;
    for (let col = 0; col < 10; col += 1) {
      const x = 432 + col * 38 + (row % 2 === 0 ? 0 : 19);
      knit += `<path d="M ${x} ${y} l 8 9 l 8 -9" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.16"/>`;
    }
  }

  const inner = `
    <ellipse cx="600" cy="892" rx="250" ry="34" fill="#4b5d6d" opacity="0.1"/>
    ${circleBackdrop(600, 610, 450)}
    <g filter="url(#soft)">
      <circle cx="600" cy="500" r="64" fill="#eef3f8"/>
      <circle cx="562" cy="474" r="26" fill="#eef3f8"/>
      <circle cx="636" cy="472" r="28" fill="#eef3f8"/>
      <circle cx="600" cy="452" r="24" fill="#f6f9fc"/>
      <circle cx="540" cy="512" r="20" fill="#e6edf4"/>
      <circle cx="660" cy="514" r="20" fill="#e6edf4"/>
      <path d="M 410 780 C 410 520 790 520 790 780 Z" fill="url(#wool)"/>
      <g clip-path="url(#domeclip)">${domeRibs}${knit}</g>
      <rect x="382" y="752" width="436" height="112" rx="52" fill="url(#brim)"/>
      <g clip-path="url(#brimclip)">${brimRibs}</g>
      <rect x="382" y="752" width="436" height="112" rx="52" fill="none" stroke="#9fb3c8" stroke-width="3" opacity="0.55"/>
    </g>`;

  return scene(inner, {
    from: '#eef1f4',
    to: '#dde5ed',
    glow: '#fbfdff',
    width,
    height,
    defs: `
      <linearGradient id="wool" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stop-color="#a7bacd"/>
        <stop offset="1" stop-color="#7d95ad"/>
      </linearGradient>
      <linearGradient id="brim" x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0" stop-color="#d2dfea"/>
        <stop offset="1" stop-color="#b4c6d7"/>
      </linearGradient>
      <clipPath id="domeclip"><path d="M 410 780 C 410 520 790 520 790 780 Z"/></clipPath>
      <clipPath id="brimclip"><rect x="382" y="752" width="436" height="112" rx="52"/></clipPath>`,
  });
}

function wallScene(width = 1200, height = 1500) {
  let fringe = '';
  const fringeColors = ['#b95c36', '#d99b52', '#e8cda5', '#cc7a52', '#8a6544'];
  for (let index = 0; index < 36; index += 1) {
    const x = 348 + index * 14;
    const length = 96 + (index % 5) * 14;
    fringe += `<line x1="${x}" y1="786" x2="${x + (index % 3) - 1}" y2="${786 + length}" stroke="${fringeColors[index % fringeColors.length]}" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
  }

  let weave = '';
  for (let y = 372; y < 780; y += 14) {
    weave += `<line x1="344" y1="${y}" x2="856" y2="${y}" stroke="#7d5b3d" stroke-width="1.5" opacity="0.09"/>`;
  }

  const inner = `
    ${circleBackdrop(600, 600, 460)}
    <g filter="url(#soft)">
      <path d="M 360 330 L 600 214 L 840 330" fill="none" stroke="#8a6544" stroke-width="6" stroke-linecap="round"/>
      <rect x="288" y="320" width="624" height="24" rx="12" fill="#8a6544"/>
      <circle cx="288" cy="332" r="17" fill="#a67a52"/>
      <circle cx="912" cy="332" r="17" fill="#a67a52"/>
      <rect x="342" y="350" width="516" height="436" rx="6" fill="#efe0c6"/>
      <g clip-path="url(#panelclip)">
        ${weave}
        <circle cx="600" cy="788" r="262" fill="#b95c36"/>
        <circle cx="600" cy="788" r="214" fill="#cf7d4c"/>
        <circle cx="600" cy="788" r="166" fill="#dfa166"/>
        <circle cx="600" cy="788" r="118" fill="#edcfa0"/>
        <circle cx="600" cy="788" r="70" fill="#f5e5c8"/>
      </g>
      <rect x="342" y="350" width="516" height="436" rx="6" fill="none" stroke="#b39168" stroke-width="4" opacity="0.7"/>
      ${fringe}
    </g>`;

  return scene(inner, {
    from: '#f3e6d4',
    to: '#e8d3b9',
    glow: '#fff6e8',
    width,
    height,
    defs: `
      <clipPath id="panelclip"><rect x="342" y="350" width="516" height="436" rx="6"/></clipPath>`,
  });
}

function scarfScene(width = 1200, height = 1500) {
  const left = [
    [340, 300],
    [378, 516],
    [362, 760],
    [432, 952],
  ];
  const right = [
    [762, 262],
    [804, 498],
    [818, 724],
    [864, 900],
  ];

  const point = (t, fraction) => {
    const omt = 1 - t;
    const bezier = (p0, p1, p2, p3) =>
      omt ** 3 * p0 +
      3 * omt ** 2 * t * p1 +
      3 * omt * t ** 2 * p2 +
      t ** 3 * p3;

    return [
      bezier(left[0][0], left[1][0], left[2][0], left[3][0]),
      bezier(left[0][1], left[1][1], left[2][1], left[3][1]),
    ].map((value, axis) => value + fraction * (bezier(right[0][axis], right[1][axis], right[2][axis], right[3][axis]) - value));
  };

  const fractions = [0, 0.2, 0.4, 0.6, 0.8, 1];
  const colors = ['#e7d5b6', '#cdb795', '#a9ad97', '#d9b295', '#bcc4b4'];

  let bands = '';
  for (let band = 0; band < colors.length; band += 1) {
    const points = [];
    const steps = 26;
    for (let step = 0; step <= steps; step += 1) {
      const t = step / steps;
      const [x, y] = point(t, fractions[band]);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    for (let step = steps; step >= 0; step -= 1) {
      const t = step / steps;
      const [x, y] = point(t, fractions[band + 1]);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    bands += `<polygon points="${points.join(' ')}" fill="${colors[band]}"/>`;
  }

  let seams = '';
  for (let index = 1; index < fractions.length - 1; index += 1) {
    const points = [];
    for (let step = 0; step <= 26; step += 1) {
      const t = step / 26;
      const [x, y] = point(t, fractions[index]);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    seams += `<polyline points="${points.join(' ')}" fill="none" stroke="#6b5b47" stroke-width="2.5" stroke-opacity="0.4" stroke-dasharray="7 9"/>`;
  }

  let fringe = '';
  for (let index = 0; index <= 22; index += 1) {
    const [x, y] = point(1, index / 22);
    const length = 26 + (index % 4) * 6;
    fringe += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + (index % 3) - 1).toFixed(1)}" y2="${(y + length).toFixed(1)}" stroke="${colors[index % colors.length]}" stroke-width="4" stroke-linecap="round"/>`;
  }

  const inner = `
    ${circleBackdrop(600, 600, 470)}
    <g transform="rotate(-3 600 600)" filter="url(#soft)">
      ${bands}
      ${seams}
      ${fringe}
    </g>`;

  return scene(inner, {
    from: '#f6efe4',
    to: '#e9dfce',
    glow: '#fdf8ef',
    width,
    height,
  });
}

function aboutScene(width = 1200, height = 1500) {
  const inner = `
    ${circleBackdrop(600, 560, 470)}
    <rect y="744" width="1200" height="456" fill="url(#table)"/>
    <rect y="744" width="1200" height="8" fill="#7c5738" opacity="0.35"/>
    <g filter="url(#soft-sm)">
      <ellipse cx="446" cy="748" rx="108" ry="18" fill="#5f4326" opacity="0.18"/>
      <rect x="388" y="566" width="116" height="150" rx="10" fill="#c47a52"/>
      <ellipse cx="446" cy="566" rx="58" ry="16" fill="#e0b184"/>
      <ellipse cx="446" cy="716" rx="58" ry="16" fill="#c99c6d"/>
      <line x1="398" y1="596" x2="494" y2="596" stroke="#a85f3b" stroke-width="4" opacity="0.55"/>
      <line x1="398" y1="622" x2="494" y2="622" stroke="#a85f3b" stroke-width="4" opacity="0.55"/>
      <line x1="398" y1="648" x2="494" y2="648" stroke="#a85f3b" stroke-width="4" opacity="0.55"/>
      <line x1="398" y1="674" x2="494" y2="674" stroke="#a85f3b" stroke-width="4" opacity="0.55"/>

      <g transform="translate(742 664) rotate(-16)">
        <path d="M 0 0 L -118 -88" stroke="url(#steel)" stroke-width="16" stroke-linecap="round"/>
        <path d="M 0 0 L 112 -96" stroke="url(#steel)" stroke-width="16" stroke-linecap="round"/>
        <circle cx="-52" cy="58" r="26" fill="none" stroke="#8d663f" stroke-width="14"/>
        <circle cx="48" cy="66" r="26" fill="none" stroke="#8d663f" stroke-width="14"/>
        <circle cx="0" cy="0" r="12" fill="#b7bec2"/>
      </g>

      <circle cx="862" cy="672" r="70" fill="#d9c39a"/>
      <path d="M 812 640 C 856 660 870 700 842 728" fill="none" stroke="#b79b6c" stroke-width="6"/>
      <path d="M 872 610 C 912 648 910 692 880 728" fill="none" stroke="#b79b6c" stroke-width="6"/>
      <path d="M 820 700 C 860 676 900 700 916 716" fill="none" stroke="#b79b6c" stroke-width="6"/>

      <path d="M 520 744 Q 520 812 600 812 Q 680 812 680 744 Z" fill="url(#bowl)"/>
      <ellipse cx="600" cy="744" rx="80" ry="18" fill="#e0b184"/>
      <circle cx="580" cy="736" r="16" fill="#c98a63"/>
      <circle cx="622" cy="730" r="12" fill="#d79b74"/>

      <path d="M 916 700 C 880 748 840 756 790 748 C 748 742 712 748 690 766" fill="none" stroke="#8a6544" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(316 700) rotate(14)">
        <ellipse cx="0" cy="0" rx="42" ry="21" fill="none" stroke="#b98a5e" stroke-width="6"/>
        <ellipse cx="0" cy="0" rx="17" ry="8" fill="#c47048"/>
      </g>
    </g>
    <circle cx="1020" cy="804" r="4" fill="#7c5738" opacity="0.35"/>
    <circle cx="246" cy="812" r="3" fill="#7c5738" opacity="0.3"/>`;

  return scene(inner, {
    from: '#f7eddd',
    to: '#eedcc3',
    glow: '#fff7ea',
    width,
    height,
    defs: `
      <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c99a68"/>
        <stop offset="1" stop-color="#ac7a4c"/>
      </linearGradient>
      <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#eef0f1"/>
        <stop offset="1" stop-color="#98a0a4"/>
      </linearGradient>
      <linearGradient id="bowl" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stop-color="#cf8f66"/>
        <stop offset="1" stop-color="#a9663f"/>
      </linearGradient>`,
  });
}

/* ── OG cover & favicon ─────────────────────────────────────────────────── */

function ogCover() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.9" y2="1">
      <stop offset="0" stop-color="#f8efe1"/>
      <stop offset="1" stop-color="#ecdac0"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.35" cy="0.4" r="0.6">
      <stop offset="0" stop-color="#fff8ec" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#fff8ec" stop-opacity="0"/>
    </radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="table" tableValues="0 0.045"/>
      </feComponentTransfer>
    </filter>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <ellipse cx="360" cy="315" rx="560" ry="420" fill="url(#glow)"/>
  <circle cx="250" cy="315" r="142" fill="none" stroke="#b0522d" stroke-width="5"/>
  <path d="M 176 388 C 206 296 226 244 250 244 C 274 244 294 296 324 388" fill="none" stroke="#b0522d" stroke-width="5" stroke-linecap="round"/>
  <circle cx="250" cy="342" r="19" fill="#b0522d"/>

  <text x="450" y="266" font-family="Verdana, Geneva, sans-serif" font-size="21" letter-spacing="7" fill="#a9552f">SMALL-BATCH · HANDMADE</text>
  <text x="446" y="356" font-family="Georgia, 'Times New Roman', serif" font-size="104" fill="#33291f">HandMade</text>
  <text x="452" y="416" font-family="Verdana, Geneva, sans-serif" font-size="30" fill="#63564a">Jewelry &amp; textiles, made by hand</text>

  <path d="M 452 470 L 770 470" stroke="#b0522d" stroke-width="2" opacity="0.4"/>
  <text x="452" y="512" font-family="Verdana, Geneva, sans-serif" font-size="19" letter-spacing="3" fill="#8b7b6a">ONE OF A KIND · ORDER BY MESSAGE</text>

  <circle cx="1004" cy="128" r="66" fill="none" stroke="#b0522d" stroke-width="2" opacity="0.35"/>
  <circle cx="1078" cy="486" r="22" fill="none" stroke="#6c7457" stroke-width="2" opacity="0.45"/>
  <rect width="1200" height="630" filter="url(#grain)"/>
</svg>`;
}

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#f7f0e4"/>
  <circle cx="32" cy="32" r="21" fill="none" stroke="#b0522d" stroke-width="2.5"/>
  <path d="M 20 42 C 24 31 28 26 32 26 C 36 26 40 31 44 42" fill="none" stroke="#b0522d" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="32" cy="35" r="4" fill="#b0522d"/>
</svg>
`;

/* ── Render ─────────────────────────────────────────────────────────────── */

const products = [
  ['terracotta-bloom-earrings.jpg', earringsScene()],
  ['sea-glass-pendant.jpg', pendantScene()],
  ['woven-cuff-bracelet.jpg', cuffScene()],
  ['botanical-stacking-rings.jpg', ringsScene()],
  ['crochet-market-bag.jpg', bagScene()],
  ['cloud-knit-beanie.jpg', beanieScene()],
  ['sunrise-wall-hanging.jpg', wallScene()],
  ['linen-patchwork-scarf.jpg', scarfScene()],
];

const latest = [
  ['2026-12-10-terracotta-bloom-earrings.jpg', earringsScene(1200, 1500)],
  ['2026-12-03-crochet-market-bag.jpg', bagScene(1500, 1125)],
  ['2026-11-24-sunrise-wall-hanging.jpg', wallScene(1200, 1600)],
  ['2026-10-21-botanical-stacking-rings.jpg', ringsScene(1200, 1200)],
  ['2026-10-08-linen-patchwork-scarf.jpg', scarfScene(1500, 1080)],
  ['2026-09-19-woven-cuff-bracelet.jpg', cuffScene(1200, 1500)],
  ['2026-09-02-sea-glass-pendant.jpg', pendantScene(1200, 1400)],
  ['2026-08-16-cloud-knit-beanie.jpg', beanieScene(1200, 1320)],
];

async function render(svg, file) {
  await sharp(Buffer.from(svg))
    .jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toFile(file);
}

async function main() {
  await Promise.all([
    mkdir(productsDir, { recursive: true }),
    mkdir(latestDir, { recursive: true }),
    mkdir(assetsDir, { recursive: true }),
    mkdir(publicDir, { recursive: true }),
  ]);

  for (const [name, svg] of products) {
    await render(svg, path.join(productsDir, name));
  }

  for (const [name, svg] of latest) {
    await render(svg, path.join(latestDir, name));
  }

  await render(aboutScene(), path.join(assetsDir, 'about.jpg'));
  await render(ogCover(), path.join(publicDir, 'og-cover.jpg'));
  await writeFile(path.join(publicDir, 'favicon.svg'), favicon, 'utf8');

  console.log(`Generated ${products.length} product photos in src/assets/products/`);
  console.log(`Generated ${latest.length} latest-work photos in src/assets/latest/`);
  console.log('Generated src/assets/about.jpg, public/og-cover.jpg, public/favicon.svg');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
