// Вся графика нарисована кодом (SVG): питомцы, яйца, иконки, сцены и предметы.
// Классы (ears, tail, eyes, mouth...) нужны для анимаций в style.css.

const LOOKS = {
  cat:    { hi: '#ffd08a', main: '#ffa94a', shade: '#e8832a', light: '#fff0d8', dark: '#d96f1c', line: '#8a4515', inner: '#ff9fa8', iris: '#3f7d3a' },
  dog:    { hi: '#e8bc8c', main: '#cb925f', shade: '#a86f41', light: '#fbe8cf', dark: '#8a5730', line: '#5a371c', inner: '#f0a493', iris: '#5d3a1c' },
  bunny:  { hi: '#f6f1ff', main: '#d8ccf2', shade: '#b4a3de', light: '#ffffff', dark: '#a28fd0', line: '#6a5795', inner: '#ffadc6', iris: '#7b3f9c' },
  dragon: { hi: '#a6f2c0', main: '#55cb88', shade: '#2fa468', light: '#fff0a6', dark: '#27905b', line: '#17603d', inner: '#ffcf57', iris: '#c24a1d' },
};

// Геометрия по стадиям (viewBox 200×220, лапы стоят на y=204).
const BODY = [
  null,
  { hy: 128, hr: 54, by: 176, bx: 36, bh: 28, eye: 14 },
  { hy: 102, hr: 52, by: 162, bx: 40, bh: 42, eye: 12 },
  { hy: 88,  hr: 57, by: 155, bx: 50, bh: 49, eye: 11 },
];

export const mouthY = (stage) => (stage ? BODY[stage].hy + 23 * (BODY[stage].hr / 52) : 140);

const mirror = (part) => `${part}<g transform="scale(-1 1)">${part}</g>`;
const o = (look, width = 2.5) => `stroke="${look.line}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`;

let uid = 0;
const gradient = (id, a, b, c) => `<radialGradient id="${id}" cx=".38" cy=".3" r=".8">
  <stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;

// ---------- части, свои у каждого вида (координаты головы: центр 0,0, радиус 52) ----------

const EARS = {
  cat: (l, f) => mirror(`<g class="ear"><path d="M-47-14C-52-40-50-62-41-66-32-66-18-54-8-44Z" fill="${f}" ${o(l)}/>
    <path d="M-40-24C-43-40-42-53-38-56-33-54-25-48-19-42Z" fill="${l.inner}"/></g>`),
  dog: (l) => mirror(`<g class="ear"><path d="M-34-40C-62-48-76-16-70 16-68 34-52 40-44 26-36 10-36-10-24-30Z" fill="${l.dark}" ${o(l)}/>
    <path d="M-62 2C-64 16-58 28-52 26" fill="none" stroke="${l.line}" stroke-width="2" opacity=".5"/></g>`),
  bunny: (l, f) => mirror(`<g class="ear"><g transform="translate(-22 -76) rotate(-12)">
    <ellipse rx="15" ry="44" fill="${f}" ${o(l)}/><ellipse cy="4" rx="7" ry="32" fill="${l.inner}"/></g></g>`),
  dragon: (l) => `${mirror(`<path d="M-24-40C-42-50-48-68-42-82-34-66-24-60-8-48Z" fill="#fff3cf" ${o(l, 2)}/>
    <path d="M-38-66l7 2M-34-57l9 1" stroke="${l.line}" stroke-width="1.5" fill="none"/>`)}
    <path d="M-12-46 0-68 12-46Z" fill="${l.inner}" ${o(l, 2)}/>
    ${mirror(`<g class="ear"><path d="M-48-4-72-18-64-2-74 8-60 10-64 22-46 18Z" fill="${l.shade}" ${o(l, 2)}/></g>`)}`,
};

const MARKS = {
  cat: (l) => `<path d="M-12-47q4 10 2 18M0-50v22M12-47q-4 10-2 18" stroke="${l.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${mirror(`<path d="M-51 4h14M-48 15l13-3" stroke="${l.dark}" stroke-width="5" fill="none" stroke-linecap="round"/>`)}`,
  dog: (l) => `<ellipse cx="22" cy="-7" rx="19" ry="21" fill="${l.dark}" opacity=".75" transform="rotate(-15 22 -7)"/>
    <path d="M-8-47q8-6 16 0-4 14-8 24-4-10-8-24Z" fill="${l.light}"/>`,
  bunny: (l) => `<path d="M-14-44Q-8-58-4-48-1-64 5-49 11-58 14-43 0-36-14-44Z" fill="${l.hi}" ${o(l, 2)}/>`,
  dragon: (l) => `<g fill="${l.shade}" opacity=".7"><circle cx="-30" cy="-26" r="5"/><circle cx="-20" cy="-34" r="3.5"/><circle cx="32" cy="-24" r="4"/></g>`,
};

const MUZZLE = {
  cat: (l) => `<ellipse cx="-9" cy="20" rx="14" ry="11" fill="${l.light}"/><ellipse cx="9" cy="20" rx="14" ry="11" fill="${l.light}"/>
    <path d="M-5 12h10l-5 6Z" fill="#e86d7f" ${o(l, 1.5)}/>
    ${mirror(`<path d="M-22 18-58 12M-22 23-56 27" stroke="${l.line}" stroke-width="1.3" fill="none" opacity=".7"/>`)}`,
  dog: (l) => `<ellipse cy="22" rx="27" ry="19" fill="${l.light}"/>
    <ellipse cy="12" rx="10" ry="7.5" fill="#33221c"/><ellipse cx="-3" cy="9.5" rx="3" ry="1.8" fill="#fff" opacity=".7"/>
    <path d="M0 19v6" stroke="${l.line}" stroke-width="2"/>`,
  bunny: (l) => `<ellipse cx="-8" cy="21" rx="12" ry="10" fill="${l.light}"/><ellipse cx="8" cy="21" rx="12" ry="10" fill="${l.light}"/>
    <ellipse cy="14" rx="5" ry="3.5" fill="#f2789c"/>
    <path d="M-5 29h10v8q-5 3-10 0Z" fill="#fff" ${o(l, 1.5)}/><path d="M0 29v9" stroke="${l.line}" stroke-width="1.2"/>
    ${mirror(`<path d="M-20 20-46 17M-20 25-44 30" stroke="${l.line}" stroke-width="1.1" fill="none" opacity=".5"/>`)}`,
  dragon: (l) => `<ellipse cy="21" rx="28" ry="17" fill="${l.hi}"/>
    ${mirror(`<ellipse cx="-9" cy="13" rx="3" ry="4" fill="${l.line}" transform="rotate(-20 -9 13)"/>`)}`,
};

const TAIL = {
  cat: (l) => `<path d="M30 30C74 38 82-6 62-28" fill="none" stroke="${l.line}" stroke-width="21" stroke-linecap="round"/>
    <path d="M30 30C74 38 82-6 62-28" fill="none" stroke="${l.main}" stroke-width="16" stroke-linecap="round"/>
    <path d="M70 14l-13-4M73-3l-15 2M68-18l-12 8" stroke="${l.dark}" stroke-width="5" stroke-linecap="round"/>`,
  dog: (l) => `<path d="M32 20C58 18 66 0 66-16" fill="none" stroke="${l.line}" stroke-width="18" stroke-linecap="round"/>
    <path d="M32 20C58 18 66 0 66-16" fill="none" stroke="${l.main}" stroke-width="13" stroke-linecap="round"/>
    <circle cx="66" cy="-16" r="6.5" fill="${l.light}"/>`,
  bunny: (l) => `<path d="M34 12q2-11 12-8 8-7 13 3 11 2 7 12 7 8-3 14-1 11-12 7-8 7-14-2-10-2-6-12-5-8 3-14Z" fill="${l.light}" ${o(l, 2)}/>
    <path d="M44 16q6-4 11 1M45 28q5 3 10-1" fill="none" stroke="${l.shade}" stroke-width="2" stroke-linecap="round"/>`,
  dragon: (l) => `<path d="M26 20C52 48 82 32 76-4L66 0C68 22 52 28 36 6Z" fill="${l.main}" ${o(l)}/>
    <path d="M71-2 58-6 74-30 88-4Z" fill="${l.inner}" ${o(l, 2)}/>
    <g fill="${l.inner}" ${o(l, 1.5)}><path d="M52 35 54 47 63 34Z"/><path d="M69 27 78 32 76 18Z"/></g>`,
};

const WINGS = (l, size) => mirror(`<g transform="translate(-30 -14) scale(${size})"><g class="wing">
  <path d="M0 0C-22-34-52-40-70-34-60-24-62-14-70-6-56-6-50 2-52 12-40 2-30 6-28 18-20 8-10 8 4 18Z" fill="${l.shade}" ${o(l)}/>
  <path d="M0 2C-24-20-46-30-66-32M-8 6C-24-6-38-4-50 8M-4 10C-14 6-22 8-28 16" stroke="${l.line}" stroke-width="2" fill="none" opacity=".6"/>
  </g></g>`);

// Украшения взрослого.
const COLLAR = {
  cat: (l) => `<path d="M-36 38Q0 62 36 38" stroke="#e8394f" stroke-width="9" fill="none" stroke-linecap="round"/>
    <circle cy="55" r="9" fill="#ffd23f" ${o(l, 2)}/><path d="M-9 55h18" stroke="${l.line}" stroke-width="1.5"/><circle cy="59" r="2" fill="${l.line}"/>`,
  dog: (l) => `<path d="M-36 38Q0 64 36 38" stroke="#2f7de0" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M-9 54h18l-9 15Z" fill="#ffd23f" ${o(l, 2)}/>`,
  bunny: (l) => `<g transform="translate(36 -38) rotate(18)" fill="#ff6f9f" ${o(l, 2)}><path d="M0 0-20-13V13Z"/><path d="M0 0 20-13V13Z"/><circle r="6"/></g>`,
  dragon: (l) => `<path d="M-32 41Q0 62 32 41" stroke="#ffc533" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M0 50 10 60 0 74-10 60Z" fill="#ff5470" ${o(l, 2)}/><path d="M-3 57l3-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
};

function face(look, eye, sad) {
  const one = (x) => `<g transform="translate(${x} -5)">
    <ellipse rx="${eye}" ry="${eye * 1.15}" fill="${look.iris}" stroke="#241a2e" stroke-width="2"/>
    <ellipse cy="${eye * 0.08}" rx="${eye * 0.62}" ry="${eye * 0.78}" fill="#1d1526"/>
    <circle cx="${-eye * 0.32}" cy="${-eye * 0.42}" r="${eye * 0.34}" fill="#fff"/>
    <circle cx="${eye * 0.34}" cy="${eye * 0.45}" r="${eye * 0.16}" fill="#fff"/></g>`;
  const brows = sad ? `<path d="M-34-23-14-31M34-23 14-31" stroke="${look.line}" stroke-width="3" stroke-linecap="round"/>
    <path class="tear" d="M-24 10q6 9 0 12t0-12Z" fill="#6cc7ff"/>` : '';
  return `<g class="eyes-open"><g class="eyes">${one(-21)}${one(21)}</g></g>
    <path class="eyes-joy" d="M-32-3q11-15 22 0M10-3q11-15 22 0" stroke="#241a2e" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${brows}
    <g fill="#ff7b93" opacity=".4"><ellipse cx="-37" cy="13" rx="9" ry="6"/><ellipse cx="37" cy="13" rx="9" ry="6"/></g>`;
}

const mouth = (petId, sad) => {
  const y = petId === 'dog' ? 26 : 23;
  const closed = sad ? `M-10 ${y + 7}q10-10 20 0` : `M-11 ${y}q5 7 11 0 6 7 11 0`;
  const tongue = petId === 'dog' && !sad
    ? '<path class="tongue" d="M-6 30q0 14 6 14t6-14Z" fill="#ff7d95" stroke="#b8485f" stroke-width="1.5"/>' : '';
  return `<g class="mouth-closed">${tongue}<path d="${closed}" fill="none" stroke="#3a2530" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="mouth-open"><ellipse cy="${y + 5}" rx="9" ry="8" fill="#6d2438"/><ellipse cy="${y + 9}" rx="5.5" ry="3.5" fill="#ff7d95"/></g>`;
};

function creature(petId, stage, sad, id) {
  const l = LOOKS[petId];
  const g = BODY[stage];
  const f = `url(#${id})`;
  const headScale = g.hr / 52;
  const bodyScale = `translate(100 ${g.by}) scale(${g.bx / 40} ${g.bh / 40})`;
  const dragon = petId === 'dragon';
  const belly = dragon
    ? `<ellipse cy="8" rx="24" ry="29" fill="${l.light}"/><path d="M-20-4h40M-23 8h46M-21 20h42" stroke="#d9b94a" stroke-width="2" fill="none"/>`
    : `<ellipse cy="9" rx="23" ry="27" fill="${l.light}"/>`;
  const spots = petId === 'dog' ? `<ellipse cx="-27" cy="-8" rx="9" ry="13" fill="${l.dark}" opacity=".7"/>`
    : petId === 'cat' ? `<path d="M-39-4h11M-40 9h10M39-4H28M40 9H30" stroke="${l.dark}" stroke-width="5" stroke-linecap="round"/>` : '';
  const feetY = 204 - 9;

  return `<defs>${gradient(id, l.hi, l.main, l.shade)}</defs>
    <ellipse class="shadow" cx="100" cy="205" rx="${g.bx + 18}" ry="8" fill="#000" opacity=".18"/>
    <g class="hop">
      ${dragon ? `<g transform="translate(100 ${g.by - g.bh * 0.35})">${WINGS(l, [0, 0.5, 0.8, 1.05][stage])}</g>` : ''}
      ${stage >= 2 || petId === 'bunny' ? `<g transform="${bodyScale}"><g class="tail">${TAIL[petId](l)}</g></g>` : ''}
      <g class="breathe">
        <g transform="${bodyScale}">
          <ellipse rx="40" ry="40" fill="${f}" ${o(l, 2.2)}/>${belly}${spots}
        </g>
        ${[-1, 1].map((side) => `<g transform="translate(${100 + side * g.bx * 0.6} ${feetY})">
          <ellipse rx="${g.bx * 0.42}" ry="10" fill="${f}" ${o(l, 2.2)}/>
          <path d="M-5 3v5M3 3v5" stroke="${l.line}" stroke-width="1.8" stroke-linecap="round"/></g>`).join('')}
        ${[-1, 1].map((side) => `<g transform="translate(${100 + side * g.bx * 0.78} ${g.by + 2}) rotate(${side * -22})">
          <ellipse rx="${g.bx * 0.22}" ry="${g.bh * 0.46}" fill="${f}" ${o(l, 2.2)}/></g>`).join('')}
      </g>
      <g transform="translate(100 ${g.hy}) scale(${headScale})"><g class="head">
        ${EARS[petId](l, f)}
        <ellipse rx="53" ry="47" fill="${f}" ${o(l)}/>
        ${petId === 'cat' ? mirror(`<path d="M-50 6-66 13-52 19-63 31-40 33Z" fill="${l.main}" ${o(l, 2)}/>`) : ''}
        ${stage >= 2 ? MARKS[petId](l) : ''}
        ${MUZZLE[petId](l)}
        ${face(l, g.eye, sad)}
        ${mouth(petId, sad)}
        ${stage === 3 ? COLLAR[petId](l) : ''}
      </g></g>
    </g>`;
}

// ---------- яйцо: свой узор у каждого вида и трещины перед вылуплением ----------

const PATTERNS = {
  cat: `<g fill="none" stroke="#f29a3c" stroke-width="9" stroke-linecap="round"><path d="M42 118q20 12 38 2M158 118q-20 12-38 2M44 158q18-6 34 4M156 158q-18-6-34 4"/></g>
    <g fill="#e8832a"><ellipse cx="100" cy="168" rx="12" ry="10"/><circle cx="85" cy="154" r="5"/><circle cx="96" cy="148" r="5"/><circle cx="108" cy="149" r="5"/><circle cx="117" cy="156" r="5"/></g>`,
  dog: `<g fill="#b5794a"><ellipse cx="68" cy="105" rx="17" ry="21"/><ellipse cx="138" cy="150" rx="22" ry="17"/><circle cx="74" cy="172" r="11"/><circle cx="128" cy="90" r="9"/></g>
    <path d="M86 135a7 7 0 1 1 6-9h18a7 7 0 1 1 6 9 7 7 0 1 1-6 9H92a7 7 0 1 1-6-9Z" fill="#fff" stroke="#8a5730" stroke-width="2"/>`,
  bunny: [[66, 118], [132, 105], [105, 165], [70, 168], [140, 156]].map(([x, y]) => `<g transform="translate(${x} ${y})">
    <g fill="#ff9dbd"><circle cy="-9" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="5" cy="8" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="-9" cy="-2" r="7"/></g>
    <circle r="5" fill="#ffd23f"/></g>`).join(''),
  dragon: `<g fill="#55cb88" stroke="#27905b" stroke-width="2">${[0, 1, 2, 3].flatMap((row) => [0, 1, 2, 3, 4].map((col) =>
    `<path d="M${42 + col * 28 - (row % 2) * 14} ${112 + row * 22}q14 24 28 0q-14-8-28 0Z"/>`)).join('')}</g>`,
};

function egg(petId, crack, id) {
  const l = LOOKS[petId];
  const shell = 'M100 50C142 50 163 112 163 148 163 184 135 204 100 204S37 184 37 148C37 112 58 50 100 50Z';
  const cracks = [
    'M100 52l-8 16 12 10-6 14',
    'M98 92l-18 8-6-9-16 12M104 78l17 10 8-8 15 17',
    'M43 128l17 7 9-13 14 15 16-13 15 15 14-14 12 13 18-9',
  ].slice(0, crack).join('');
  return `<defs>${gradient(id, '#fffdf6', '#fbeed6', '#e3c9a0')}<clipPath id="${id}c"><path d="${shell}"/></clipPath></defs>
    <ellipse class="shadow" cx="100" cy="205" rx="58" ry="8" fill="#000" opacity=".18"/>
    ${petId === 'dragon' ? `<ellipse class="glow" cx="100" cy="130" rx="86" ry="96" fill="${l.inner}" opacity=".25"/>` : ''}
    <g class="egg hop">
      <path d="${shell}" fill="url(#${id})"/>
      <g clip-path="url(#${id}c)">${PATTERNS[petId]}
        <path d="M163 148C163 184 135 204 100 204S37 184 37 148c10 34 36 42 63 42s53-8 63-42Z" fill="#7a4a20" opacity=".14"/></g>
      <path d="${shell}" fill="none" stroke="#a9845a" stroke-width="2.5"/>
      <ellipse cx="70" cy="95" rx="9" ry="20" fill="#fff" opacity=".75" transform="rotate(28 70 95)"/><circle cx="62" cy="124" r="4" fill="#fff" opacity=".75"/>
      ${cracks ? `<path d="${cracks}" fill="none" stroke="#5b3d24" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
      ${crack === 3 ? `<path d="M70 124l13 13 16-13 15 15 14-14q-28-18-58-1Z" fill="#2a1c2e"/>
        <g class="eyes" fill="${l.inner}"><ellipse cx="90" cy="122" rx="5" ry="6"/><ellipse cx="111" cy="122" rx="5" ry="6"/></g>` : ''}
    </g>`;
}

// stage: 0 яйцо, 1 малыш, 2 подросток, 3 взрослый. crack: 0..3, только для яйца.
export function petSvg(petId, stage, { sad = false, crack = 0 } = {}) {
  const id = `p${++uid}`;
  const art = stage ? creature(petId, stage, sad, id) : egg(petId, crack, id);
  return `<svg class="pet-svg" viewBox="0 0 200 220" aria-hidden="true">${art}</svg>`;
}

// ---------- иконки предметов (цветные) и значки заданий (белые линии) ----------

const INK = '#3b2a4a';
const ITEMS = {
  apple: '<path d="M24 14c-6-4-17-2-17 11 0 10 7 18 12 18 2 0 3-1.500 5-1.500s3 1.500 5 1.500c5 0 12-8 12-18 0-13-11-15-17-11Z" fill="#ff4d5e"/><path d="M24 14c0-4 2-8 6-9" fill="none"/><path d="M26 10c3-6 10-6 12-4-2 5-8 7-12 4Z" fill="#4cc96b"/><path d="M13 22c1-3 3-5 5-5" fill="none" stroke="#fff"/>',
  soup: '<path d="M5 23h38c0 13-8 19-19 19S5 36 5 23Z" fill="#ff8a3d"/><ellipse cx="24" cy="23" rx="19" ry="6" fill="#ffd36b"/><circle cx="18" cy="23" r="3" fill="#ff6b4a"/><circle cx="30" cy="22" r="3" fill="#6fd06a"/><path d="M17 14c-3-4 3-5 0-10m12 10c-3-4 3-5 0-10" fill="none"/>',
  water: '<path d="M11 8h26l-3 34H14Z" fill="#e8f7ff"/><path d="M13 18c6-4 14 4 22 0l-2 22H15Z" fill="#39b5ff"/><circle cx="20" cy="28" r="2" fill="#fff"/><circle cx="27" cy="34" r="1.500" fill="#fff"/>',
  juice: '<path d="M11 14h26v30H11Z" fill="#ffb02e"/><path d="m11 14 6-7h14l6 7Z" fill="#ffd36b"/><path d="m28 9 4-7h8" fill="none"/><circle cx="24" cy="29" r="9" fill="#ff7a1a"/><path d="M24 21v16m-8-8h16m-14-6 12 12m0-12L18 35" fill="none" stroke="#ffe3a8" stroke-width="1.500"/>',
  ball: '<circle cx="24" cy="24" r="19" fill="#ff5470"/><path d="M8 14c10 2 14 12 12 28M40 14C30 16 26 26 28 42" fill="none" stroke="#fff" stroke-width="4"/><circle cx="24" cy="24" r="19" fill="none"/>',
  park: '<path d="M21 30h6v13h-6Z" fill="#a8683a"/><circle cx="24" cy="15" r="11" fill="#43c66b"/><circle cx="15" cy="24" r="10" fill="#43c66b"/><circle cx="33" cy="24" r="10" fill="#2fa95a"/><circle cx="24" cy="26" r="8" fill="#43c66b" stroke="none"/><path d="M5 43h38" fill="none"/>',
  kite: '<path d="M30 4 44 18 28 34 15 18Z" fill="#8b6bff"/><path d="M30 4v30L15 18Z" fill="#ff7ab6"/><path d="M28 34c-6 6-4 8-12 8s-9 2-11 3" fill="none"/><path d="m17 38 7 8v-8l-7 8Z" fill="#ffd23f"/>',
  cartoons: '<path d="m16 5 8 9 8-9" fill="none"/><rect x="5" y="13" width="38" height="29" rx="6" fill="#8b6bff"/><rect x="10" y="18" width="23" height="19" rx="3" fill="#8fe3ff"/><path d="m18 22 9 5.500-9 5.500Z" fill="#ff5470"/><circle cx="38" cy="22" r="2" fill="#ffd23f"/><circle cx="38" cy="30" r="2" fill="#ffd23f"/>',
  blocks: '<rect x="5" y="27" width="18" height="17" rx="2" fill="#ff5470"/><rect x="25" y="27" width="18" height="17" rx="2" fill="#39b5ff"/><rect x="15" y="9" width="18" height="17" rx="2" fill="#ffc533"/><circle cx="24" cy="17.500" r="4" fill="#fff" stroke="none"/>',
  hunger: '<path d="M30 6c10 0 15 11 8 19-5 6-12 4-16 8l-7-7c4-4 2-9 6-14 3-4 6-6 9-6Z" fill="#ff9b3d"/><path d="m18 30-6 6a5 5 0 1 0-1 6 5 5 0 1 0 7-1l5-6Z" fill="#fff"/>',
  thirst: '<path d="M24 4s15 17 15 26a15 15 0 0 1-30 0C9 21 24 4 24 4Z" fill="#39b5ff"/><path d="M16 30c0 5 3 8 6 9" fill="none" stroke="#fff"/>',
  happiness: '<path d="M24 42C12 34 5 27 5 18c0-6 4-10 10-10 4 0 7 2 9 6 2-4 5-6 9-6 6 0 10 4 10 10 0 9-7 16-19 24Z" fill="#ff5c93"/><path d="M12 18c0-3 2-5 4-5" fill="none" stroke="#fff"/>',
  coin: '<circle cx="24" cy="24" r="19" fill="#ffc533"/><circle cx="24" cy="24" r="12" fill="#ffdf70"/><path d="m24 16 2.500 5.500 6 .500-4.500 4 1.500 6-5.500-3.500-5.500 3.500 1.500-6-4.500-4 6-.500Z" fill="#e89b0c" stroke="none"/>',
  star: '<path d="m24 4 6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2Z" fill="#8b6bff"/>',
};

export const icon = (id, size = 48) => `<svg viewBox="0 0 48 48" width="${size}" height="${size}" stroke="${INK}"
  stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ITEMS[id]}</svg>`;

const GLYPHS = {
  squats: 'M3 9v6m3-9v12m0-6h12m0-6v12m3-9v6',
  pushups: 'M3 18h18M5 18l5-7 9 3v4M19 7a2 2 0 1 0 .1 0',
  steps: 'M4 5c3 0 3 5 7 6l8 3c2 1 2 4 0 4H4Zm0 10h17',
  plank: 'M12 7a7 7 0 1 0 .1 0M12 10v4l3 2M9 3h6',
  warmup: 'M12 8a4 4 0 1 0 .1 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.500 1.500m11 11L19 19M19 5l-1.500 1.500m-11 11L5 19',
  hard: 'm3 20 7-14 4 7 2-3 5 10ZM10 6V3h4l-1 2 1 2h-4',
  read: 'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14',
  learn: 'M9 18h6m-5 3h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11Z',
  plan: 'M5 5h14v16H5Zm3-2v4m8-4v4M5 10h14M9 15l2 2 4-4',
  next: 'M4 20l1-5L16 4l4 4L9 19Zm10-14 4 4',
};

export const glyph = (id) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${GLYPHS[id]}"/></svg>`;

// ---------- сцены ----------

const scene = (content) => `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${content}</svg>`;
const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="cloud" fill="#fff">
  <ellipse rx="30" ry="14"/><circle cx="-8" cy="-8" r="14"/><circle cx="12" cy="-5" r="11"/></g></g>`;

export const SCENES = {
  room: scene(`<rect width="400" height="300" fill="#ffd9b8"/>
    <g fill="#ffcda3">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 44}" width="20" height="230"/>`).join('')}</g>
    <g transform="translate(28 54)"><rect width="92" height="96" rx="10" fill="#8fd6ff" stroke="#fff" stroke-width="8"/>
      <circle cx="66" cy="28" r="13" fill="#ffd23f"/><path d="M4 92q22-34 44-12 20-26 40 2v10H4Z" fill="#6fd06a"/>
      <path d="M46 0v96M0 48h92" stroke="#fff" stroke-width="5"/>
      <path d="M-8-8h26Q16 40-8 62ZM100-8H74q2 48 26 70Z" fill="#ff7a8a"/></g>
    <g transform="translate(292 70)"><rect width="66" height="52" rx="4" fill="#fff7e8" stroke="#b9774a" stroke-width="6"/>
      <path d="M12 38q8-22 20-6t22-14" fill="none" stroke="#8b6bff" stroke-width="5" stroke-linecap="round"/></g>
    <rect y="222" width="400" height="78" fill="#c98a55"/><path d="M0 222h400" stroke="#fff3e2" stroke-width="9"/>
    <path d="M0 250h400M0 278h400M70 228v22m90 0v28m90-56v28m80 0v28" stroke="#ab6d3e" stroke-width="2" fill="none"/>
    <ellipse cx="200" cy="262" rx="130" ry="26" fill="#8b6bff"/><ellipse cx="200" cy="262" rx="100" ry="18" fill="none" stroke="#c9b8ff" stroke-width="4"/>`),
  park: scene(`<rect width="400" height="300" fill="#8fd6ff"/>
    <circle class="sun" cx="330" cy="62" r="28" fill="#ffd23f"/>${cloud(80, 66, 1)}${cloud(236, 100, 0.7)}
    <path d="M0 200q90-70 190-12 100-70 210-6v118H0Z" fill="#8fdc7a"/>
    <path d="M0 232q120-34 220-6t180-8v82H0Z" fill="#5fc664"/>
    <path d="M168 300q50-40 24-72h24q50 34 20 72Z" fill="#f4d9a0"/>
    ${[[40, 172, 1.1], [356, 178, 0.9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-6" y="20" width="12" height="46" fill="#a8683a"/><circle r="32" fill="#35ad57"/><circle cx="-20" cy="18" r="22" fill="#35ad57"/><circle cx="20" cy="18" r="22" fill="#2c9a4c"/></g>`).join('')}
    ${[[92, 270, '#ff5c93'], [118, 250, '#fff'], [300, 262, '#ffd23f'], [330, 282, '#ff5c93'], [40, 280, '#fff']].map(([x, y, c]) =>
      `<g transform="translate(${x} ${y})" fill="${c}"><circle cy="-5" r="4"/><circle cx="5" r="4"/><circle cy="5" r="4"/><circle cx="-5" r="4"/><circle r="3" fill="#ff8a3d"/></g>`).join('')}`),
};

// ---------- предметы для анимаций (те же координаты, что у питомца) ----------

const item = (id, x, y, size, cls) => `<g transform="translate(${x} ${y})"><g class="${cls}">
  <g transform="translate(${-size / 2} ${-size / 2})">${icon(id, size)}</g></g></g>`;
const dots = (cls, color, x, y) => [-16, -6, 7, 17].map((dx, i) =>
  `<circle class="${cls}" style="animation-delay:${i * 0.22}s" cx="${x + dx}" cy="${y}" r="${3 + (i % 2)}" fill="${color}"/>`).join('');

// Разовые анимации еды и питья.
export function eatFx(id, stage) {
  const y = mouthY(stage);
  return {
    apple: () => item('apple', 100, y + 10, 52, 'fx-bite') + dots('fx-crumb', '#ff8a8a', 100, y + 14),
    soup: () => `${item('soup', 100, 186, 76, 'fx-bowl')}<g transform="translate(100 ${y})"><g class="fx-spoon" style="--drop:${186 - y}px">
      <path d="M8 4 36 26" stroke="#aab4c4" stroke-width="6" stroke-linecap="round"/><ellipse cx="5" cy="2" rx="9" ry="7" fill="#ffd36b" stroke="#8892a6" stroke-width="2.500"/></g></g>`,
    water: () => item('water', 118, y + 8, 56, 'fx-sip') + dots('fx-drop', '#39b5ff', 100, y + 12),
    juice: () => `<path class="fx-straw" d="M146 ${y + 34}Q132 ${y - 6} 104 ${y + 6}" fill="none" stroke="#ff5470" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 5"/>`
      + item('juice', 150, y + 50, 58, 'fx-squeeze'),
  }[id]();
}

// Анимации, которые идут, пока длится развлечение.
export const PLAY_FX = {
  ball: item('ball', 196, 182, 42, 'fx-ball'),
  park: `<g transform="translate(44 70)"><g class="fx-butterfly"><g class="fx-flap" stroke="#3b2a4a" stroke-width="2">
    <ellipse cx="-9" cy="-4" rx="9" ry="11" fill="#ff7ab6"/><ellipse cx="9" cy="-4" rx="9" ry="11" fill="#ff7ab6"/>
    <ellipse cx="-6" cy="8" rx="6" ry="6" fill="#ffd23f"/><ellipse cx="6" cy="8" rx="6" ry="6" fill="#ffd23f"/></g>
    <path d="M0-8v18" stroke="#3b2a4a" stroke-width="4" stroke-linecap="round"/></g></g>`,
  kite: `<g class="fx-kite"><path d="M52 172Q0 130-6 78" fill="none" stroke="#3b2a4a" stroke-width="1.500"/>${item('kite', 0, 62, 60, '')}</g>`,
  cartoons: `<g transform="translate(176 150)"><path d="M6 46h50l6 12H0Z" fill="#a8683a"/><rect x="-6" y="-8" width="74" height="54" rx="8" fill="#3b2a4a"/>
    <rect class="fx-screen" width="62" height="38" rx="4" fill="#8fe3ff"/><circle class="fx-toon" cx="18" cy="24" r="9" fill="#ffd23f"/></g>
    <g class="fx-note" fill="#8b6bff"><circle cx="182" cy="124" r="5"/><path d="M185 124v-18l12 4v5l-9-3v12Z"/></g>`,
  blocks: [['#ff5470', -30, 180, 0], ['#39b5ff', -6, 180, 0.5], ['#ffc533', -18, 156, 1], ['#43c66b', -18, 132, 1.5]].map(([c, x, y, delay]) =>
    `<rect class="fx-block" style="animation-delay:${delay}s" x="${x}" y="${y}" width="24" height="24" rx="4" fill="${c}" stroke="#3b2a4a" stroke-width="2.500"/>`).join(''),
};

export const fxSvg = (content) => `<svg viewBox="0 0 200 220" aria-hidden="true">${content}</svg>`;
