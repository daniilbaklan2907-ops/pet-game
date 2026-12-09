// Вся графика нарисована кодом (SVG): питомцы, яйца, иконки, сцены и предметы.
// Классы (ears, tail, eyes, mouth...) нужны для анимаций в style.css.

const LOOKS = {
  cat:    { hi: '#ffd08a', main: '#ffa94a', shade: '#e8832a', light: '#fff0d8', dark: '#d96f1c', line: '#8a4515', inner: '#ff9fa8', iris: '#3f7d3a' },
  dog:    { hi: '#e8bc8c', main: '#cb925f', shade: '#a86f41', light: '#fbe8cf', dark: '#8a5730', line: '#5a371c', inner: '#f0a493', iris: '#c58238', fur: 0.55 },
  bunny:  { hi: '#f6f1ff', main: '#d8ccf2', shade: '#b4a3de', light: '#ffffff', dark: '#a28fd0', line: '#6a5795', inner: '#ffadc6', iris: '#7b3f9c', fur: 0.6 },
  dragon: { hi: '#a6f2c0', main: '#55cb88', shade: '#2fa468', light: '#fff0a6', dark: '#27905b', line: '#17603d', inner: '#ffcf57', iris: '#c24a1d' },
  // fur: насколько заметна текстура шерсти (1 по умолчанию)
  // limb: цвет лап-ручек, foot: цвет ступней, если они не как тело
  hamster: { hi: '#ffe3b3', main: '#f3b968', shade: '#d99443', light: '#fff7e9', dark: '#c77f30', line: '#835019', inner: '#ffa9b4', iris: '#7a4a24', fur: 0.75 },
  fox: { hi: '#ffb47a', main: '#f4772e', shade: '#d2560f', light: '#fff6ec', dark: '#5a2c14', line: '#7a3008', inner: '#ffd9c2', iris: '#b8701a', foot: '#5a2c14' },
  penguin: { hi: '#7d93c4', main: '#4a5d92', shade: '#324270', light: '#ffffff', dark: '#26335a', line: '#1c2544', inner: '#ff9fb3', iris: '#2b2f45', foot: '#ffa62b' },
  panda: { hi: '#ffffff', main: '#f4f4f6', shade: '#d6d6de', light: '#ffffff', dark: '#4a4655', line: '#2a2732', inner: '#ffb3c0', iris: '#3a2a20', limb: '#4a4655', foot: '#4a4655' },
};

// Другие окрасы: только то, что отличается от LOOKS. «Чёрный» это тёмно-серый, чтобы было видно мордочку.
const COAT_LOOKS = {
  hamster: {
    white: { hi: '#ffffff', main: '#f6f2ec', shade: '#dcd3c6', light: '#ffffff', dark: '#c9b6a0', line: '#8a7660', iris: '#c2385a' },
    gray: { hi: '#e4e6ee', main: '#b9bdcc', shade: '#949ab0', light: '#fbfbff', dark: '#767c94', line: '#4c5168' },
  },
  fox: {
    white: { hi: '#ffffff', main: '#eef2f8', shade: '#cbd5e6', light: '#ffffff', dark: '#8794ad', line: '#566078', iris: '#3a6ea8', foot: '#8794ad' },
    silver: { hi: '#aaaebe', main: '#767b8c', shade: '#595e6f', light: '#eef0f6', dark: '#363945', line: '#2a2d36', iris: '#d99a12', foot: '#363945' },
  },
  penguin: {
    graphite: { hi: '#8e8c9b', main: '#5a5865', shade: '#3d3c47', dark: '#2f2e38', line: '#222129' },
    pink: { hi: '#ffc6de', main: '#f283b2', shade: '#d25a8f', dark: '#b84478', line: '#7d2a52' },
  },
  panda: {
    red: { dark: '#c8602c', limb: '#c8602c', foot: '#c8602c', line: '#6e2f12' },
    brown: { hi: '#fffaf0', main: '#fbf0e0', shade: '#e4d0b4', dark: '#8a5a38', limb: '#8a5a38', foot: '#8a5a38', line: '#523019' },
  },
  cat: {
    gray: { hi: '#e3e7ef', main: '#b3bccd', shade: '#8e98ad', light: '#f6f8fc', dark: '#6f7a92', line: '#444c61' },
    black: { hi: '#938da4', main: '#6b657e', shade: '#504a63', light: '#e9e6f0', dark: '#3d3850', line: '#2a2538', iris: '#d99a12' },
  },
  dog: {
    white: { hi: '#ffffff', main: '#f3eee7', shade: '#d6ccbf', light: '#ffffff', dark: '#c3a284', line: '#7a6350' },
    black: { hi: '#8f8a96', main: '#69646f', shade: '#4e4956', light: '#efe6da', dark: '#3a3641', line: '#26222c', iris: '#8a4b1c' },
  },
  bunny: {
    white: { hi: '#ffffff', main: '#f5f3f7', shade: '#d6d1de', light: '#ffffff', dark: '#bab1c8', line: '#7c728c', iris: '#c2385a' },
    brown: { hi: '#e8c7a5', main: '#c99a70', shade: '#a87a52', light: '#fdf0e0', dark: '#8f6440', line: '#5f4128', iris: '#4a2d17' },
  },
  dragon: {
    red: { hi: '#ffb8a6', main: '#ee6a55', shade: '#c8452f', dark: '#a93522', line: '#7a2215', iris: '#8a5a00' },
    blue: { hi: '#bbdfff', main: '#5aa6ee', shade: '#3379c4', dark: '#2862a6', line: '#1b4377' },
  },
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
const o = (look, width = 2.5) => `stroke="${look.line}" stroke-width="${width * (look.thin ?? 1)}" stroke-linejoin="round" stroke-linecap="round"`;

let uid = 0;
const gradient = (id, a, b, c) => `<radialGradient id="${id}" cx=".38" cy=".3" r=".8">
  <stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;

// Смешать два цвета #rrggbb: t=0 первый, t=1 второй.
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) =>
  Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');

// Ровный овал и пушистый овал: по краю мелкие пучки шерсти, закрученные в одну сторону.
const oval = (rx, ry, cx = 0, cy = 0) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
const fur = (rx, ry, n, d, cx = 0, cy = 0) => {
  const at = (t, k) => `${(cx + rx * k * Math.cos(t)).toFixed(1)} ${(cy + ry * k * Math.sin(t)).toFixed(1)}`;
  const step = (2 * Math.PI) / n, out = 1 + d / Math.max(rx, ry);
  let path = `M${at(0, 1)}`;
  for (let t = 0; t < 2 * Math.PI - 1e-6; t += step) {
    path += `C${at(t + step * 0.02, out)} ${at(t + step * 0.5, out + 0.01)} ${at(t + step * 0.72, out)}Q${at(t + step * 0.8, 1)} ${at(t + step, 1)}`;
  }
  return path + 'Z';
};

// Матрица для feColorMatrix: залить цветом hex, прозрачность из шума (тёмные прожилки меха).
const grain = (hex) => [1, 3, 5].map((i) => `0 0 0 0 ${(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(3)}`).join(' ') + ' 1.9 0 0 0 -0.85';

// Питомцы, уже перерисованные в новом, более детальном стиле.
// ponytail: временный флаг, пока переделываем по одному; убрать, когда новыми станут все.
const HD = new Set(['cat', 'dog', 'bunny', 'hamster']);

// Четырёхлучевая искорка.
const sparkle = (x, y, r, cls = 'sparkle') => `<path class="${cls}" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="#fff"/>`;

// ---------- части, свои у каждого вида (координаты головы: центр 0,0, радиус 52) ----------

const EARS = {
  // droop: на сколько градусов уши опущены (грустит)
  cat: (l, f, droop = 0) => mirror(`<g class="ear"><g transform="rotate(${droop} -30 -30)"><path d="M-47-14C-52-40-50-62-41-66-32-66-18-54-8-44Z" fill="${f}" ${o(l)}/>
    <path d="M-40-24C-43-40-42-53-38-56-33-54-25-48-19-42Z" fill="${l.inner}"/>
    <path d="M-40-24C-43-40-42-53-38-56-36-50-37-36-33-28Z" fill="#000" opacity=".1"/>
    <path d="M-38-27l-5-11M-33-29l-3-12M-28-32l1-9M-36-24l-8-6M-30-27l-5-8" stroke="${l.light}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-44-60l-3-9 6 5" fill="${l.main}" ${o(l, 1.5)}/></g></g>`),
  // id: есть в детальном стиле (для текстуры шерсти), droop: уши прижаты, когда грустит
  dog: (l, f, droop = 0, id = '') => mirror(`<g class="ear"><g transform="rotate(${droop} -30 -36)"><path d="M-34-40C-62-48-76-16-70 16-68 34-52 40-44 26-36 10-36-10-24-30Z" fill="${l.dark}" ${o(l)}/>
    ${id && `<path d="M-34-40C-62-48-76-16-70 16-68 34-52 40-44 26-36 10-36-10-24-30Z" filter="url(#${id}u)"/>`}
    <path d="M-60-30C-68-14-68 6-62 20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".18"/>
    <path d="M-40 26C-36 10-36-10-26-28" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" opacity=".14"/>
    <path d="M-62 2C-64 16-58 28-52 26" fill="none" stroke="${l.line}" stroke-width="2" opacity=".5"/></g></g>`),
  // грустный заяц роняет уши в стороны
  bunny: (l, f, droop = 0, id = '') => mirror(`<g class="ear"><g transform="rotate(${droop * 2.2} -20 -34)"><g transform="translate(-22 -76) rotate(-12)">
    <ellipse rx="15" ry="44" fill="${f}" ${o(l)}/>${id && `<ellipse rx="15" ry="44" filter="url(#${id}t)" opacity="${l.fur}"/>`}
    <ellipse cy="4" rx="7" ry="32" fill="${l.inner}"/>
    ${id && `<ellipse cy="10" rx="4" ry="24" fill="${mix(l.inner, '#d94f7c', 0.35)}" opacity=".45"/>
    <path d="M0-20v40" stroke="${mix(l.inner, '#c0406a', 0.5)}" stroke-width="1.2" opacity=".35" stroke-linecap="round"/>
    <ellipse cy="4" rx="7" ry="32" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="1.5 2.5" opacity=".7"/>
    <path d="M-9-30Q-12 0-8 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`}</g></g></g>`),
  dragon: (l) => `${mirror(`<path d="M-24-40C-42-50-48-68-42-82-34-66-24-60-8-48Z" fill="#fff3cf" ${o(l, 2)}/>
    <path d="M-38-66l7 2M-34-57l9 1" stroke="${l.line}" stroke-width="1.5" fill="none"/>`)}
    <path d="M-12-46 0-68 12-46Z" fill="${l.inner}" ${o(l, 2)}/>
    ${mirror(`<g class="ear"><path d="M-48-4-72-18-64-2-74 8-60 10-64 22-46 18Z" fill="${l.shade}" ${o(l, 2)}/></g>`)}`,
  // ушки-лепестки: внутри розовая ямка с тенью и пушком
  hamster: (l, f, droop = 0, id = '') => mirror(`<g class="ear"><g transform="rotate(${droop} -30 -28)"><circle cx="-38" cy="-38" r="17" fill="${f}" ${o(l)}/>
    ${id ? `<circle cx="-38" cy="-38" r="17" filter="url(#${id}t)" opacity="${l.fur}"/><circle cx="-38" cy="-38" r="9.5" fill="${l.inner}"/>
      <path d="M-46.5-36A9.5 9.5 0 0 1-30-43" fill="none" stroke="${mix(l.inner, '#c0406a', 0.4)}" stroke-width="3" opacity=".35"/>
      <circle cx="-38" cy="-38" r="9.5" fill="none" stroke="${l.light}" stroke-width="1.6" stroke-dasharray="1.5 2.2" opacity=".9"/>`
    : `<circle cx="-38" cy="-38" r="8.5" fill="${l.inner}"/>`}</g></g>`),
  fox: (l, f) => mirror(`<g class="ear"><path d="M-48-14C-60-44-56-74-46-78-34-76-16-62-6-45Z" fill="${f}" ${o(l)}/>
    <path d="M-52-58C-52-70-50-77-46-78-40-77-34-73-28-68-36-62-44-58-52-58Z" fill="${l.dark}"/>
    <path d="M-42-22C-48-40-48-52-43-58-36-55-27-50-19-43Z" fill="${l.inner}"/>
    <path d="M-40-26l-5-12M-35-28l-3-13M-30-31l0-10" stroke="${l.light}" stroke-width="1.8" stroke-linecap="round"/></g>`),
  penguin: () => '',
  panda: (l) => mirror(`<g class="ear"><circle cx="-39" cy="-37" r="18" fill="${l.dark}" ${o(l)}/><circle cx="-39" cy="-37" r="8" fill="#000" opacity=".18"/></g>`),
};

const MARKS = {
  cat: (l) => `<path d="M-12-47q4 10 2 18M0-50v22M12-47q-4 10-2 18" stroke="${l.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${mirror(`<path d="M-51 4h14M-48 15l13-3" stroke="${l.dark}" stroke-width="5" fill="none" stroke-linecap="round"/>`)}`,
  // пятно на глазу; id: в детальном стиле край мягкий (размытие)
  dog: (l, id) => `<path d="M4-20C10-31 30-32 39-20 46-8 42 10 30 15 18 19 4 12 2 0 0-8 1-14 4-20Z" fill="${l.dark}" opacity=".75" ${id && `filter="url(#${id}b)"`}/>
    <path d="M-8-47q8-6 16 0-4 14-8 24-4-10-8-24Z" fill="${l.light}"/>`,
  bunny: (l) => `<path d="M-14-44Q-8-58-4-48-1-64 5-49 11-58 14-43 0-36-14-44Z" fill="${l.hi}" ${o(l, 2)}/>`,
  dragon: (l) => `<g fill="${l.shade}" opacity=".7"><circle cx="-30" cy="-26" r="5"/><circle cx="-20" cy="-34" r="3.5"/><circle cx="32" cy="-24" r="4"/></g>`,
  hamster: (l, id) => `<path d="M-11-46Q0-52 11-46 8-30 0-20-8-30-11-46Z" fill="${l.dark}" opacity=".75" ${id && `filter="url(#${id}b)"`}/>`,
  fox: (l) => `<path d="M-7-47Q0-52 7-47L0-28Z" fill="${l.light}" opacity=".85"/>`,
  penguin: (l) => `<path d="M-8-45Q-14-60-3-62-6-54 2-52 4-64 14-60 6-54 9-45Z" fill="${l.main}" ${o(l, 2)}/>`,
  panda: (l) => `<path d="M-9-46q-2-9 5-10 0 6 4 5 1-9 9-7-5 4-3 12Z" fill="${l.main}" ${o(l, 1.5)}/>`,
};

const MUZZLE = {
  cat: (l) => `<ellipse cx="-9" cy="20" rx="14" ry="11" fill="${l.light}"/><ellipse cx="9" cy="20" rx="14" ry="11" fill="${l.light}"/>
    ${mirror(`<g fill="${l.dark}" opacity=".45"><circle cx="-12" cy="19" r="1.1"/><circle cx="-16" cy="22" r="1.1"/><circle cx="-11" cy="24" r="1.1"/><circle cx="-20" cy="19" r="1"/></g>`)}
    <path d="M-6.5 11.5Q0 9 6.5 11.5 6.5 14.5 0 19-6.5 14.5-6.5 11.5Z" fill="#ee7488" ${o(l, 1.4)}/>
    <path d="M0 14.5v4" stroke="${l.line}" stroke-width="1.3"/><ellipse cx="-2.2" cy="12.4" rx="2.4" ry="1.1" fill="#fff" opacity=".8"/>
    ${mirror(`<g fill="none" stroke-linecap="round"><path d="M-22 18Q-40 12-62 10M-22 22Q-40 21-63 24M-22 25Q-38 28-57 34" stroke="${l.line}" stroke-width="2.2" opacity=".3"/>
      <path d="M-22 18Q-40 12-62 10M-22 22Q-40 21-63 24M-22 25Q-38 28-57 34" stroke="#fff" stroke-width="1.2" opacity=".95"/></g>`)}`,
  dog: (l) => `<ellipse cy="22" rx="27" ry="19" fill="${l.light}"/>
    ${mirror(`<g fill="${l.dark}" opacity=".4"><circle cx="-12" cy="23" r="1.2"/><circle cx="-17" cy="20" r="1.2"/><circle cx="-18" cy="26" r="1.2"/></g>`)}
    <path d="M-11 9.5Q0 4 11 9.5 11 16 0 19.5-11 16-11 9.5Z" fill="#33221c"/>
    <path d="M-7 13.5q2.5-2 4 .5M7 13.5q-2.5-2-4 .5" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <ellipse cx="-3.5" cy="8.6" rx="4" ry="1.8" fill="#fff" opacity=".55"/><circle cx="4.5" cy="8.6" r="1.1" fill="#fff" opacity=".45"/>
    <path d="M0 19v6" stroke="${l.line}" stroke-width="2"/>`,
  // мордочка с объёмом (щёчки темнеют книзу), нос-сердечко с бороздкой вниз, два зубика со щёлкой
  bunny: (l) => { const m = `m${++uid}`; return `<defs><radialGradient id="${m}" cx=".45" cy=".3" r=".75"><stop offset=".4" stop-color="${l.light}"/><stop offset="1" stop-color="${mix(l.light, l.shade, 0.45)}"/></radialGradient></defs>
    <ellipse cx="-8" cy="21" rx="12.5" ry="10.5" fill="url(#${m})"/><ellipse cx="8" cy="21" rx="12.5" ry="10.5" fill="url(#${m})"/>
    ${mirror(`<g fill="${l.dark}" opacity=".5"><circle cx="-10" cy="20" r=".9"/><circle cx="-14" cy="22.5" r=".9"/><circle cx="-10" cy="25" r=".9"/><circle cx="-15" cy="18" r=".9"/></g>`)}
    <path d="M-4.2 24.5H-.5V31.2Q-2.8 32.2-4.2 30.8Z" fill="#fff" ${o(l, 1.2)}/><path d="M4.2 24.5H.5V31.2Q2.8 32.2 4.2 30.8Z" fill="#fff" ${o(l, 1.2)}/>
    <path d="M-3.7 29.6h2.6M1.1 29.6h2.6" stroke="${l.shade}" stroke-width="1.4" opacity=".5"/>
    <g class="nose"><path d="M-5 12.5Q-5 10 -2 10.5 0 11 0 12 0 11 2 10.5 5 10 5 12.5 4.5 16 0 18-4.5 16-5 12.5Z" fill="#f2789c" ${o(l, 1.1)}/>
      <ellipse cx="-2.3" cy="12.4" rx="1.6" ry=".9" fill="#fff" opacity=".85"/></g>
    <path d="M0 18v5" stroke="${l.line}" stroke-width="1.3" stroke-linecap="round"/>
    ${mirror(`<path d="M-21 20Q-35 15-50 14M-21 24Q-35 25-49 29M-20 27Q-32 32-44 37" stroke="${l.line}" stroke-width="1" fill="none" stroke-linecap="round" opacity=".55"/>`)}`; },
  dragon: (l) => `<ellipse cy="21" rx="28" ry="17" fill="${l.hi}"/>
    ${mirror(`<ellipse cx="-9" cy="13" rx="3" ry="4" fill="${l.line}" transform="rotate(-20 -9 13)"/>`)}`,
  // пухлые щёки (темнеют книзу), нос с бликом, зубки выглядывают из-под губы, как у зайца
  hamster: (l) => { const m = `m${++uid}`; return `<defs><radialGradient id="${m}" cx=".45" cy=".3" r=".75"><stop offset=".45" stop-color="${l.light}"/><stop offset="1" stop-color="${mix(l.light, l.shade, 0.4)}"/></radialGradient></defs>
    ${mirror(`<ellipse cx="-27" cy="20" rx="25" ry="20" fill="url(#${m})"/>`)}<ellipse cy="22" rx="17" ry="14" fill="url(#${m})"/>
    ${mirror(`<g fill="${l.dark}" opacity=".5"><circle cx="-11" cy="19" r=".9"/><circle cx="-15" cy="21.5" r=".9"/><circle cx="-11" cy="24" r=".9"/><circle cx="-16" cy="17" r=".9"/></g>`)}
    <path d="M-4.2 24.5H-.5V31.2Q-2.8 32.2-4.2 30.8Z" fill="#fff" ${o(l, 1.2)}/><path d="M4.2 24.5H.5V31.2Q2.8 32.2 4.2 30.8Z" fill="#fff" ${o(l, 1.2)}/>
    <path d="M-3.7 29.6h2.6M1.1 29.6h2.6" stroke="${l.shade}" stroke-width="1.4" opacity=".5"/>
    <g class="nose"><path d="M-5 12Q0 9.5 5 12 5 15.5 0 17.5-5 15.5-5 12Z" fill="#e86d7f" ${o(l, 1.1)}/><ellipse cx="-1.8" cy="12" rx="1.8" ry=".9" fill="#fff" opacity=".85"/></g>
    <path d="M0 17.5v5" stroke="${l.line}" stroke-width="1.3" stroke-linecap="round"/>
    ${mirror(`<path d="M-24 18Q-40 13-58 12M-24 23Q-40 24-57 28M-23 27Q-36 32-50 38" stroke="${l.line}" stroke-width="1" fill="none" stroke-linecap="round" opacity=".55"/>`)}`; },
  fox: (l) => `<path d="M-52 3Q-30 3-15 13Q0 6 15 13 30 3 52 3 45 40 0 45-45 40-52 3Z" fill="${l.light}"/>
    <path d="M-9 12Q0 7 9 12L0 22Z" fill="#33221c" stroke="#33221c" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-2" cy="11" rx="3" ry="1.4" fill="#fff" opacity=".6"/>`,
  penguin: (l) => `<path d="M0-24C12-44 46-36 44-4 43 28 22 41 0 41S-43 28-44-4C-46-36-12-44 0-24Z" fill="${l.light}"/>`,
  // белый кружок под глазом, иначе на тёмном пятне глаз не видно
  panda: (l) => `${mirror(`<ellipse cx="-22" cy="-3" rx="19" ry="23" fill="${l.dark}" transform="rotate(35 -22 -3)"/><circle cx="-21" cy="-5" r="14.5" fill="#fff"/>`)}
    <ellipse cy="15" rx="8" ry="5.5" fill="#2a2430"/><ellipse cx="-2" cy="13" rx="3" ry="1.4" fill="#fff" opacity=".6"/><path d="M0 19v5" stroke="${l.line}" stroke-width="2"/>`,
};

const TAIL = {
  cat: (l) => `<path d="M30 30C74 38 82-6 62-28" fill="none" stroke="${l.line}" stroke-width="21" stroke-linecap="round"/>
    <path d="M30 30C74 38 82-6 62-28" fill="none" stroke="${l.main}" stroke-width="16" stroke-linecap="round"/>
    <path d="M70 14l-13-4M73-3l-15 2M68-18l-12 8" stroke="${l.dark}" stroke-width="5" stroke-linecap="round"/>
    <path d="${fur(11, 12, 9, 5, 62, -30)}" fill="${l.main}" ${o(l, 2)}/><path d="M57-36q5-4 10 0" fill="none" stroke="${l.hi}" stroke-width="3" stroke-linecap="round"/>`,
  dog: (l) => `<path d="M32 20C58 18 66 0 66-16" fill="none" stroke="${l.line}" stroke-width="18" stroke-linecap="round"/>
    <path d="M32 20C58 18 66 0 66-16" fill="none" stroke="${l.main}" stroke-width="13" stroke-linecap="round"/>
    <circle cx="66" cy="-16" r="6.5" fill="${l.light}"/>`,
  bunny: (l, id) => `<path d="M34 12q2-11 12-8 8-7 13 3 11 2 7 12 7 8-3 14-1 11-12 7-8 7-14-2-10-2-6-12-5-8 3-14Z" fill="${l.light}" ${o(l, 2)}/>
    ${id ? `<g clip-path="url(#${id}tc)"><circle cx="52" cy="26" r="14" fill="url(#${id}s)"/><path d="M34 12h40v36H34Z" filter="url(#${id}t)" opacity=".35"/></g>
      <clipPath id="${id}tc"><path d="M34 12q2-11 12-8 8-7 13 3 11 2 7 12 7 8-3 14-1 11-12 7-8 7-14-2-10-2-6-12-5-8 3-14Z"/></clipPath>`
    : `<path d="M44 16q6-4 11 1M45 28q5 3 10-1" fill="none" stroke="${l.shade}" stroke-width="2" stroke-linecap="round"/>`}`,
  dragon: (l) => `<path d="M26 20C52 48 82 32 76-4L66 0C68 22 52 28 36 6Z" fill="${l.main}" ${o(l)}/>
    <path d="M71-2 58-6 74-30 88-4Z" fill="${l.inner}" ${o(l, 2)}/>
    <g fill="${l.inner}" ${o(l, 1.5)}><path d="M52 35 54 47 63 34Z"/><path d="M69 27 78 32 76 18Z"/></g>`,
  hamster: (l) => `<ellipse cx="42" cy="24" rx="10" ry="8" fill="${l.inner}" ${o(l, 2)}/><ellipse cx="39" cy="21" rx="4" ry="2.4" fill="#fff" opacity=".55"/>`,
  fox: (l) => `<path d="M26 24C52 46 92 28 84-8 80-24 70-30 62-30 70-8 56 8 34 4Z" fill="${l.main}" ${o(l)}/>
    <path d="M84-8C80-24 70-30 62-30 66-20 66-12 64-6L72-10 74-2Z" fill="${l.light}" ${o(l, 2)}/>
    <path d="M44 22q12 2 22-6M58 4q8-4 10-12M38 12q8 0 14-4" fill="none" stroke="${l.shade}" stroke-width="2.5" stroke-linecap="round"/>`,
  penguin: (l) => `<path d="M32 18 58 32 30 32Z" fill="${l.shade}" ${o(l, 2)}/>`,
  panda: (l) => `<circle cx="42" cy="22" r="11" fill="${l.main}" ${o(l, 2)}/>`,
};

const WINGS = (l, size) => mirror(`<g transform="translate(-30 -14) scale(${size})"><g class="wing">
  <path d="M0 0C-22-34-52-40-70-34-60-24-62-14-70-6-56-6-50 2-52 12-40 2-30 6-28 18-20 8-10 8 4 18Z" fill="${l.shade}" ${o(l)}/>
  <path d="M0 2C-24-20-46-30-66-32M-8 6C-24-6-38-4-50 8M-4 10C-14 6-22 8-28 16" stroke="${l.line}" stroke-width="2" fill="none" opacity=".6"/>
  </g></g>`);

// Ремешок ошейника: тень по краям, блик сверху, строчка снизу.
const strap = (d, color, w = 9) => `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="${mix(color, '#000000', 0.35)}" stroke-width="${w + 2}"/>
  <path d="${d}" stroke="${color}" stroke-width="${w}"/><path d="${d}" stroke="${mix(color, '#ffffff', 0.4)}" stroke-width="${w * 0.22}" transform="translate(0 ${-w * 0.24})" opacity=".85"/>
  <path d="${d}" stroke="${mix(color, '#ffffff', 0.65)}" stroke-width="1" stroke-dasharray="2.5 2.5" transform="translate(0 ${w * 0.2})" opacity=".8"/></g>`;
// Золото: светлый край, тёмный низ.
const metal = (id) => `<linearGradient id="${id}" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#b8860b"/></linearGradient>`;

// Украшения взрослого.
const COLLAR = {
  cat: () => { const m = `m${++uid}`; return `${strap('M-36 38Q0 62 36 38', '#e8394f')}<defs>${metal(m)}</defs>
    <ellipse cy="47" rx="3" ry="2.4" fill="none" stroke="#b8860b" stroke-width="1.8"/>
    <circle cy="56" r="9.5" fill="url(#${m})" stroke="#8a6200" stroke-width="1.6"/><path d="M-9.3 54.5h18.6" stroke="#8a6200" stroke-width="1.6"/>
    <circle cy="60" r="2.2" fill="#5a3f00"/><path d="M0 61v3.5" stroke="#5a3f00" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="-3.5" cy="51" rx="3" ry="2" fill="#fff" opacity=".85"/>`; },
  dog: () => { const m = `m${++uid}`; return `${strap('M-36 38Q0 64 36 38', '#2f7de0')}<defs>${metal(m)}</defs>
    <circle cy="52" r="3.4" fill="none" stroke="#9aa0b4" stroke-width="2.2"/><circle cy="52" r="3.4" fill="none" stroke="#fff" stroke-width=".8" opacity=".7"/>
    <circle cy="63" r="9" fill="url(#${m})" stroke="#8a6200" stroke-width="1.6"/>
    <path d="M-4.5 61.5a1.6 1.6 0 1 1 1.4-2h6.2a1.6 1.6 0 1 1 1.4 2 1.6 1.6 0 1 1-1.4 2h-6.2a1.6 1.6 0 1 1-1.4-2Z" fill="none" stroke="#9a6d00" stroke-width="1.1"/>
    <ellipse cx="-3.5" cy="58.5" rx="3" ry="1.8" fill="#fff" opacity=".8"/>`; },
  // атласный бант: петли со складками, узелок, два хвостика
  bunny: () => { const m = `m${++uid}`; const loop = `<path d="M-4-2C-14-17-27-15-25-2-24 9-13 10-4 3Z" fill="url(#${m})"/>
      <path d="M-6 0C-12-6-18-9-22-5M-7 2C-13 2-18 3-21 6" fill="none" stroke="#b8285e" stroke-width="1.2" opacity=".55"/>
      <path d="M-21-8q4-5 10-3" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".65"/>`;
    return `<defs><linearGradient id="${m}" x2="0" y2="1"><stop offset="0" stop-color="#ffa8c8"/><stop offset=".5" stop-color="#ff6f9f"/><stop offset="1" stop-color="#d63c70"/></linearGradient></defs>
    <g transform="translate(36 -38) rotate(18)" stroke="#a8245a" stroke-width="1.6" stroke-linejoin="round">
      <path d="M-3 4-10 22-5 20-2 25 2 6Z" fill="#e04f82"/><path d="M3 4 11 21 6 20 4 25 0 6Z" fill="#d63c70"/>
      ${mirror(loop)}<ellipse rx="5" ry="6" fill="url(#${m})"/><ellipse cx="-1.5" cy="-2.5" rx="1.8" ry="1.2" fill="#fff" stroke="none" opacity=".7"/></g>`; },
  dragon: (l) => `<path d="M-32 41Q0 62 32 41" stroke="#ffc533" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M0 50 10 60 0 74-10 60Z" fill="#ff5470" ${o(l, 2)}/><path d="M-3 57l3-3" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`,
  // платок из ткани: свет сверху, складки, строчка по краю, горошек
  hamster: () => { const m = `m${++uid}`; return `<defs><linearGradient id="${m}" x2="0" y2="1"><stop offset="0" stop-color="#6fdc8f"/><stop offset="1" stop-color="#2e9e52"/></linearGradient></defs>
    <path d="M-34 39Q0 52 34 39L0 73Z" fill="url(#${m})" stroke="#1f6b39" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M-14 50Q-5 59-1 70M13 50Q6 60 2 69" fill="none" stroke="#1f6b39" stroke-width="1.3" opacity=".35"/>
    <path d="M-27 43.5Q0 54 27 43.5" fill="none" stroke="#e9fff0" stroke-width="1" stroke-dasharray="2.5 2.2" opacity=".75"/>
    <g fill="#fff"><circle cx="-10" cy="53" r="2.5"/><circle cx="9" cy="55" r="2.5"/><circle cy="63" r="2.5"/><circle cx="-19" cy="49" r="1.8"/><circle cx="19" cy="49" r="1.8"/></g>
    <path d="M-22 45Q-8 51 6 51" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".3"/>`; },
  fox: (l) => `<path d="M-36 39Q0 62 36 39" stroke="#3fa856" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M0 50C14 52 16 66 0 76-16 66-14 52 0 50Z" fill="#6fd06a" ${o(l, 2)}/><path d="M0 54v18" stroke="${l.line}" stroke-width="1.5"/>`,
  penguin: (l) => `<g transform="translate(0 47)" fill="#e8394f" ${o(l, 2)}><path d="M0 0-20-12V12Z"/><path d="M0 0 20-12V12Z"/><circle r="6"/></g>`,
  panda: (l) => `<path d="M-36 39Q0 62 36 39" stroke="#e8394f" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="-7" y="50" width="14" height="18" rx="4" fill="#ffd23f" ${o(l, 2)}/><path d="M-3 56h6M-3 62h6" stroke="${l.line}" stroke-width="1.5"/>`,
};

// ---------- одежда ----------
// head, face, neck: координаты головы (центр 0,0, радиус 52). Костюм: координаты тела (радиус 40).

const OUT = 'stroke="#3b2a4a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const flower = (x, y, color) => `<g transform="translate(${x} ${y})" fill="${color}" stroke="#3b2a4a" stroke-width="1.2">
  <circle cy="-7" r="5.5"/><circle cx="7" cy="-2" r="5.5"/><circle cx="4" cy="6" r="5.5"/><circle cx="-4" cy="6" r="5.5"/><circle cx="-7" cy="-2" r="5.5"/>
  <circle r="4" fill="#ffd23f"/></g>`;

const WEAR = {
  cap: `<path d="M-35-33C-36-62-18-70 0-70S36-62 35-33Q0-45-35-33Z" fill="#2f8ef0" ${OUT}/>
    <path d="M18-39Q52-46 66-30 44-26 20-33Z" fill="#1c6fc4" ${OUT}/><circle cy="-70" r="4.5" fill="#ffd23f" ${OUT}/>
    <circle cy="-53" r="8" fill="#fff" ${OUT}/>`,
  beanie: `<path d="M-40-30C-42-66-20-76 0-76S42-66 40-30Z" fill="#e8394f" ${OUT}/>
    <rect x="-43" y="-40" width="86" height="15" rx="7" fill="#fff" ${OUT}/>
    <path d="M-30-38v11M-18-38v11M-6-38v11M6-38v11M18-38v11M30-38v11" stroke="#d8d3e8" stroke-width="2"/>
    <circle cy="-79" r="11" fill="#fff" ${OUT}/><path d="M0-65v14M-7-58h14M-5-63l10 10M5-63-5-53" stroke="#fff" stroke-width="2"/>`,
  wreath: `<path d="M-46-24Q-30-50 0-50T46-24" fill="none" stroke="#3fa856" stroke-width="7" stroke-linecap="round"/>
    ${flower(-39, -31, '#ff7ab6')}${flower(-20, -45, '#fff')}${flower(0, -50, '#8b6bff')}${flower(20, -45, '#fff')}${flower(39, -31, '#ff7ab6')}`,
  crown: `<path d="M-30-37-37-72-17-55 0-80 17-55 37-72 30-37Q0-47-30-37Z" fill="#ffd23f" ${OUT}/>
    <g ${OUT} stroke-width="1.5"><circle cy="-52" r="5.5" fill="#ff4d6a"/><circle cx="-18" cy="-47" r="3.5" fill="#39b5ff"/><circle cx="18" cy="-47" r="3.5" fill="#43c66b"/>
    <circle cx="-37" cy="-73" r="4" fill="#fff"/><circle cy="-81" r="4" fill="#fff"/><circle cx="37" cy="-73" r="4" fill="#fff"/></g>`,
  glasses: `<g fill="#bfe9ff" fill-opacity=".25" stroke="#6a3fd0" stroke-width="4"><circle cx="-21" cy="-5" r="19"/><circle cx="21" cy="-5" r="19"/></g>
    <path d="M-3-8q3-4 6 0M-40-9l-11-5M40-9l11-5" fill="none" stroke="#6a3fd0" stroke-width="4" stroke-linecap="round"/>`,
  shades: `<g fill="#221a33" ${OUT}><path d="M-43-19h38q2 30-19 30t-19-30Z"/><path d="M5-19h38q2 30-19 30T5-19Z"/></g>
    <path d="M-6-17q6-5 12 0M-43-16l-9-3M43-16l9-3" fill="none" ${OUT}/>
    <path d="M-35-13l-3 11M15-13l-3 11" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
  bowtie: `<g transform="translate(0 47)" fill="#e8394f" ${OUT}><path d="M0 0-24-13v26Z"/><path d="M0 0 24-13v26Z"/><rect x="-7" y="-7" width="14" height="14" rx="4"/></g>`,
  scarf: `<path d="M-40 33Q0 62 40 33l4 12Q0 80-44 45Z" fill="#ff7a2a" ${OUT}/>
    <path d="M14 55 32 52 36 88 18 91Z" fill="#ff7a2a" ${OUT}/>
    <path d="M-22 46-24 58M0 52v14M22 48l3 12M17 68l17-3M19 79l16-3" stroke="#fff" stroke-width="4" opacity=".8"/>
    <path d="M20 90v7M27 89v7M34 88v7" ${OUT}/>`,
  medal: `<path d="M-30 36 -4 62h8L30 36l-12-3L0 52-18 33Z" fill="#2f8ef0" ${OUT}/>
    <circle cy="68" r="14" fill="#ffd23f" ${OUT}/><path d="m0 59 3 6 6 1-4.500 4.500 1 6.500-5.500-3-5.500 3 1-6.500L-9 66l6-1Z" fill="#e89b0c"/>`,
};

// Костюмы: сзади (плащ), поверх тела, цвет рукавов и то, что надевается на голову.
const COSTUMES = {
  pirate: {
    body: `<ellipse rx="40" ry="40" fill="#fff" ${OUT}/><path d="M-35-18h70M-40-3h80M-39 12h78M-31 27h62" stroke="#e8394f" stroke-width="7"/>
      <path d="M-24-32C-40-18-42 10-32 25L-14 34-10-34Z" fill="#7a4a2a" ${OUT}/><path d="M24-32C40-18 42 10 32 25L14 34 10-34Z" fill="#7a4a2a" ${OUT}/>
      <path d="M-33 24Q0 38 33 24" fill="none" stroke="#3b2a4a" stroke-width="7"/><rect x="-7" y="25" width="14" height="11" fill="#ffd23f" ${OUT}/>`,
    sleeve: '#7a4a2a',
    head: `<path d="M-41-35C-30-76 30-76 41-35 20-48-20-48-41-35Z" fill="#2d2438" ${OUT}/>
      <circle cy="-56" r="8" fill="#fff"/><g fill="#2d2438"><circle cx="-3" cy="-57" r="2"/><circle cx="3" cy="-57" r="2"/></g>`,
  },
  hero: {
    back: '<path d="M-28-34C-48-6-66 28-60 50Q-30 38 0 50T60 50C66 28 48-6 28-34Z" fill="#e8394f" ' + OUT + '/>',
    body: `<ellipse rx="40" ry="40" fill="#3b6ae0" ${OUT}/><path d="M0-22 22-10 15 14 0 25-15 14-22-10Z" fill="#ffd23f" ${OUT}/>
      <path d="M4-12-8 5h8l-4 14 14-19H2Z" fill="#e8394f"/><path d="M-36 20Q0 40 36 20" fill="none" stroke="#ffd23f" stroke-width="6"/>`,
    sleeve: '#3b6ae0',
    head: '',
  },
  astronaut: {
    back: `<rect x="-52" y="-30" width="104" height="52" rx="14" fill="#b9c3d6" ${OUT}/>`,
    body: `<ellipse rx="40" ry="40" fill="#f2f5fb" ${OUT}/><rect x="-19" y="-12" width="38" height="24" rx="6" fill="#c9d3e6" ${OUT}/>
      <circle cx="-9" cy="-2" r="4" fill="#ff4d6a"/><circle cx="2" cy="-2" r="4" fill="#43c66b"/><circle cx="12" cy="-2" r="3" fill="#ffd23f"/>
      <path d="M-12 6h24" ${OUT}/><path d="M-34 20Q0 40 34 20" fill="none" stroke="#ff8a2a" stroke-width="6"/>`,
    sleeve: '#f2f5fb',
    head: '',
  },
};

// Шлем космонавта; у зайца, лиса и дракона больше из-за ушей и рогов.
const helmet = (petId) => {
  const [cy, rx, ry] = petId === 'bunny' ? [-30, 76, 96] : ['dragon', 'fox', 'cat'].includes(petId) ? [-10, 80, 80] : [-4, 72, 68];
  return `<ellipse cy="${cy}" rx="${rx}" ry="${ry}" fill="#bfe9ff" fill-opacity=".16" stroke="#dfe7f5" stroke-width="6"/>
    <ellipse cy="${cy}" rx="${rx + 3}" ry="${ry + 3}" fill="none" stroke="#3b2a4a" stroke-width="1.5"/>
    <path d="M${-rx * 0.72} ${cy - ry * 0.25}Q${-rx * 0.6} ${cy - ry * 0.7} ${-rx * 0.2} ${cy - ry * 0.82}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
};

// Что рисуется на голове поверх мордочки.
function headWear(petId, stage, outfit) {
  const costume = COSTUMES[outfit.costume];
  // взрослый ошейник прячется под костюмом, а бантик зайца ещё и под шапкой
  const collar = stage === 3 && !costume && !(petId === 'bunny' && outfit.head);
  const neck = outfit.neck ? WEAR[outfit.neck] : collar ? COLLAR[petId](LOOKS[petId]) : '';
  const patch = outfit.costume === 'pirate' && !outfit.face
    ? `<path d="M-45-22 45 4" stroke="#2d2438" stroke-width="3"/><ellipse cx="21" cy="-5" rx="15" ry="16" fill="#2d2438"/>` : '';
  return neck + patch + (outfit.face ? WEAR[outfit.face] : '') + (outfit.head ? WEAR[outfit.head] : costume?.head ?? '')
    + (outfit.costume === 'astronaut' ? helmet(petId) : '');
}

// Глаз: радужка с переливом и ободком, зрачок, блики (группа .look двигается за пальцем), веко и ресницы.
function face(look, eye, sad, id, lidColor, hd) {
  const e = eye;
  // hd: реалистичнее и спокойнее: тонкие волокна радужки, тёмный ободок, один мягкий блик.
  // Грустный смотрит большими зрачками и влажным низом глаза.
  const fibers = `<g stroke="${mix(look.iris, '#ffffff', 0.45)}" stroke-width="${e * 0.045}" stroke-linecap="round" opacity=".35">${[...Array(28)].map((_, i) => {
    const a = (i / 28) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), k = 0.8 + 0.12 * Math.abs(Math.sin(i * 5.1));
    return `<path d="M${(c * e * 0.5).toFixed(1)} ${(s * e * 0.66 + e * 0.08).toFixed(1)}L${(c * e * k).toFixed(1)} ${(s * e * k * 1.15).toFixed(1)}"/>`;
  }).join('')}</g>`;
  const [px, py] = sad ? [0.58, 0.78] : [0.4, 0.62];
  const hdEye = `<ellipse rx="${e}" ry="${e * 1.15}" fill="url(#${id}e)"/>${fibers}
      <ellipse rx="${e * 0.93}" ry="${e * 1.08}" fill="none" stroke="${mix(look.iris, '#000000', 0.6)}" stroke-width="${e * 0.12}" opacity=".45"/>
      <ellipse cy="${e * 0.08}" rx="${e * px}" ry="${e * py}" fill="#120d18"/>
      <ellipse cy="${-e * 0.62}" rx="${e * 0.9}" ry="${e * 0.42}" fill="#120d18" opacity=".16"/>
      <path d="M${-e * 0.55} ${e * 0.62}Q0 ${e * 1.02} ${e * 0.55} ${e * 0.62}" fill="none" stroke="#fff" stroke-width="${e * 0.1}" stroke-linecap="round" opacity="${sad ? 0.75 : 0.3}"/>
      <ellipse cx="${-e * 0.3}" cy="${-e * 0.4}" rx="${e * 0.22}" ry="${e * 0.2}" fill="#fff" opacity=".9"/>
      <circle cx="${e * 0.3}" cy="${e * 0.42}" r="${e * 0.09}" fill="#fff" opacity=".55"/>`;
  // полуприкрытое веко (сонный): закрывает верх глаза цветом шерсти
  const lid = (x) => `<g transform="translate(${x} -5)"><path d="M${-e * 1.12} ${e * 0.05}A${e * 1.12} ${e * 1.27} 0 0 1 ${e * 1.12} ${e * 0.05}Z" fill="${lidColor}"/>
    <path d="M${-e * 1.08} ${e * 0.05}Q0 ${e * 0.32} ${e * 1.08} ${e * 0.05}" fill="none" stroke="#241a2e" stroke-width="${e * 0.24}" stroke-linecap="round"/></g>`;
  const heart = (x) => `<g transform="translate(${x} -5) scale(${e / 12})"><g class="beat"><path d="M0 11C-17 1-15-12-7-12-3-12 0-8 0-6 0-8 3-12 7-12 15-12 17 1 0 11Z" fill="#ff4d6a" stroke="#241a2e" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="-7" cy="-5" rx="3.5" ry="2.5" fill="#fff" opacity=".8"/></g></g>`;
  const wow = (x) => `<g transform="translate(${x} -5)"><circle r="${e * 1.15}" fill="#fff" stroke="#241a2e" stroke-width="2.2"/>
    <circle r="${e * 0.5}" fill="#1d1526"/><circle cx="${-e * 0.18}" cy="${-e * 0.2}" r="${e * 0.17}" fill="#fff"/></g>`;
  const one = (x) => {
    const s = Math.sign(x);
    return `<g transform="translate(${x} -5)">
    <g class="look">
      ${hd ? hdEye : `<ellipse rx="${e}" ry="${e * 1.15}" fill="url(#${id}e)"/>
      <ellipse rx="${e * 0.84}" ry="${e}" fill="none" stroke="${mix(look.iris, '#ffffff', 0.5)}" stroke-width="${e * 0.12}" opacity=".45"/>
      <ellipse cy="${e * 0.08}" rx="${e * 0.56}" ry="${e * 0.72}" fill="#1d1526"/>
      <path d="M${-e * 0.62} ${e * 0.55}Q0 ${e * 1.05} ${e * 0.62} ${e * 0.55}" fill="none" stroke="#fff" stroke-width="${e * 0.13}" stroke-linecap="round" opacity=".55"/>
      <ellipse cx="${-e * 0.32}" cy="${-e * 0.42}" rx="${e * 0.38}" ry="${e * 0.34}" fill="#fff"/>
      <circle cx="${e * 0.36}" cy="${e * 0.38}" r="${e * 0.15}" fill="#fff"/>
      ${sparkle(e * 0.42, -e * 0.55, e * 0.28, 'glint')}`}
    </g>
    <ellipse rx="${e}" ry="${e * 1.15}" fill="none" stroke="#241a2e" stroke-width="2"/>
    ${hd ? `<path d="M${-e * 0.78} ${e * 1.02}Q0 ${e * 1.5} ${e * 0.78} ${e * 1.02}" fill="none" stroke="${look.inner}" stroke-width="${e * 0.13}" stroke-linecap="round" opacity=".6"/>` : ''}
    <path d="M${-e * 1.02} ${-e * 0.1}A${e * 1.02} ${e * 1.17} 0 0 1 ${e * 1.02} ${-e * 0.1}" fill="none" stroke="#241a2e" stroke-width="${e * (hd ? 0.22 : 0.3)}" stroke-linecap="round"/>
    <path d="M${s * e * 0.92} ${-e * 0.45}l${s * e * 0.48} ${-e * 0.3}M${s * e * 0.66} ${-e * 0.86}l${s * e * 0.36} ${-e * 0.42}" stroke="#241a2e" stroke-width="${e * 0.16}" stroke-linecap="round"/>
    </g>`;
  };
  const brows = sad ? `<path d="M-34-23-14-31M34-23 14-31" stroke="${look.line}" stroke-width="3" stroke-linecap="round"/>
    <path class="tear" d="M-24 10q6 9 0 12t0-12Z" fill="#6cc7ff"/>` : '';
  return `<g class="eyes-open"><g class="eyes">${one(-21)}${one(21)}</g><g class="lid-half">${lid(-21)}${lid(21)}</g></g>
    <path class="eyes-joy" d="M-32-3q11-15 22 0M10-3q11-15 22 0" stroke="#241a2e" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g class="eyes-closed" stroke="#241a2e" stroke-width="3.6" fill="none" stroke-linecap="round"><path d="M-32-6q11 10 22 0M10-6q11 10 22 0"/>
      <path d="M-32-6l-4-3M32-6l4-3" stroke-width="2.4"/></g>
    <g class="eyes-love">${heart(-21)}${heart(21)}</g>
    <g class="eyes-wow">${wow(-21)}${wow(21)}</g>
    ${brows}
    ${mirror(`<ellipse cx="-37" cy="13" rx="10" ry="6.5" fill="url(#${id}r)"/>
      <path d="M-41 10l-2.5 5M-37 10l-2.5 5M-33 10l-2.5 5" stroke="#ff7b93" stroke-width="1.3" stroke-linecap="round" opacity=".45"/>`)}`;
}

const BEAK = (sad) => `<g class="mouth-closed" stroke="#8a4a0a" stroke-width="2" stroke-linejoin="round">
    <path d="M-14 17Q0 8 14 17 8 ${sad ? 24 : 30} 0 ${sad ? 26 : 32}-8 ${sad ? 24 : 30}-14 17Z" fill="#ffa62b"/><path d="M-12 18Q0 ${sad ? 14 : 24} 12 18" fill="none"/></g>
  <g class="mouth-open mouth-o mouth-laugh mouth-yum mouth-pant" stroke="#8a4a0a" stroke-width="2" stroke-linejoin="round"><path d="M-13 18Q0 46 13 18Z" fill="#6d2438"/>
    <path d="M-15 19Q0 6 15 19 0 24-15 19Z" fill="#ffa62b"/><path d="M-9 31Q0 28 9 31 0 44-9 31Z" fill="#ff9f1c"/></g>`;

const mouth = (petId, sad) => {
  if (petId === 'penguin') return BEAK(sad);
  const y = petId === 'dog' ? 26 : 23;
  // у зайца и хомяка рот меньше и выше, чтобы зубики выглядывали из-под губы
  const closed = petId === 'bunny' || petId === 'hamster' ? (sad ? `M-8 ${y + 4}q8-7 16 0` : `M-8 ${y + 1}q4 5 8 0 4 5 8 0`)
    : sad ? `M-10 ${y + 7}q10-10 20 0` : `M-11 ${y}q5 7 11 0 6 7 11 0`;
  const tongue = petId === 'dog' && !sad
    ? '<path class="tongue" d="M-6 30q0 14 6 14t6-14Z" fill="#ff7d95" stroke="#b8485f" stroke-width="1.5"/>' : '';
  return `<g class="mouth-closed">${tongue}<path d="${closed}" fill="none" stroke="#3a2530" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="mouth-open"><ellipse cy="${y + 5}" rx="9" ry="8" fill="#6d2438"/><ellipse cy="${y + 9}" rx="5.5" ry="3.5" fill="#ff7d95"/></g>
    <ellipse class="mouth-o" cy="${y + 4}" rx="5" ry="6.5" fill="#6d2438" stroke="#3a2530" stroke-width="2"/>
    <g class="mouth-laugh" stroke="#3a2530" stroke-width="2.2" stroke-linejoin="round"><path d="M-13 ${y - 1}Q0 ${y + 24} 13 ${y - 1}Z" fill="#6d2438"/>
      <path d="M-7 ${y + 13}q7-7 14 0-7 6-14 0Z" fill="#ff7d95" stroke="none"/></g>
    <g class="mouth-yum"><path d="M-11 ${y}q5 7 11 0 6 7 11 0" fill="none" stroke="#3a2530" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M5 ${y + 3}q2 10 9 7 4-3 0-9Z" fill="#ff7d95" stroke="#b8485f" stroke-width="1.5"/></g>
    <g class="mouth-pant"><path d="M-9 ${y}Q0 ${y + 13} 9 ${y}Z" fill="#6d2438" stroke="#3a2530" stroke-width="2" stroke-linejoin="round"/>
      <path class="pant" d="M-6 ${y + 5}q0 15 6 15t6-15Z" fill="#ff7d95" stroke="#b8485f" stroke-width="1.5"/></g>`;
};

const FURRY = new Set(['cat', 'dog', 'bunny', 'hamster', 'fox', 'panda']);

function creature(petId, stage, sad, id, outfit, coat) {
  const l = { ...LOOKS[petId], ...COAT_LOOKS[petId]?.[coat] };
  const hd = HD.has(petId);
  if (hd) Object.assign(l, { line: mix(l.line, l.shade, 0.3), thin: 0.8 }); // контур тоньше и цвета шерсти, а не почти чёрный
  const g = BODY[stage];
  const f = `url(#${id})`;
  const headScale = g.hr / 52;
  const bodyScale = `translate(100 ${g.by}) scale(${g.bx / 40} ${g.bh / 40})`;
  const dragon = petId === 'dragon', penguin = petId === 'penguin', fluffy = FURRY.has(petId);
  const costume = COSTUMES[outfit.costume];
  // объём: тень снизу и мягкий блик сверху поверх любой формы
  // hd: ещё и мягкий отсвет по нижнему краю (форма обрезана сама по себе), контур поверх
  let clips = 0;
  const vol = (shape, fill, stroke = '') => {
    if (!hd) return `<${shape} fill="${fill}" ${stroke}/><${shape} fill="url(#${id}s)"/><${shape} fill="url(#${id}g)"/>`;
    const c = `${id}c${clips++}`;
    return `<clipPath id="${c}"><${shape}/></clipPath><${shape} fill="${fill}"/><g clip-path="url(#${c})"><${shape} filter="url(#${id}t)" opacity="${l.fur ?? 1}"/><${shape} fill="url(#${id}s)"/><${shape} fill="url(#${id}g)"/>
      <g transform="translate(-3 -4)"><${shape} fill="none" stroke="${l.hi}" stroke-width="9" opacity=".75" filter="url(#${id}b)"/></g></g>${stroke && `<${shape} fill="none" ${stroke}/>`}`;
  };
  const headPath = fluffy ? fur(53, 47, 18, 4.5) : oval(53, 47);
  const bodyPath = fluffy ? fur(40, 40, 14, 3.5) : oval(40, 40);
  const belly = dragon
    ? `${vol(`ellipse cy="8" rx="24" ry="29"`, l.light)}<path d="M-20-4h40M-23 8h46M-21 20h42" stroke="#d9b94a" stroke-width="2" fill="none"/>`
    : penguin ? `${vol(`ellipse cy="5" rx="29" ry="33"`, l.light)}${sparkle(-12, -12, 6)}${sparkle(10, 4, 4)}${sparkle(-4, 18, 3)}`
    : `${vol(`path d="${fur(23, 27, 14, 3, 0, 9)}"`, l.light)}<path d="${hd ? fur(19, 11, 12, 5, 0, -14) : fur(15, 8, 9, 4, 0, -15)}" fill="${l.light}"/>`;
  const spots = petId === 'dog' ? `<g fill="${l.dark}" ${hd ? `filter="url(#${id}b)"` : ''}><ellipse cx="-27" cy="-8" rx="9" ry="13" opacity=".7"/><ellipse cx="24" cy="20" rx="7" ry="6" opacity=".55"/></g>`
    : petId === 'cat' ? `<path d="M-39-4h11M-40 9h10M39-4H28M40 9H30M-35-17h8M35-17h-8M-36 22h8M36 22h-8" stroke="${l.dark}" stroke-width="5" stroke-linecap="round"/>`
    : petId === 'panda' ? `<path d="M-37-15Q0 8 37-15C28-32 14-40 0-40S-28-32-37-15Z" fill="${l.dark}"/>`
    : dragon ? mirror(`<path d="M-36-12q4 4 8 0M-38 2q4 4 8 0M-36 16q4 4 8 0M-30-24q4 4 8 0M-30 28q4 4 8 0" fill="none" stroke="${l.shade}" stroke-width="2" stroke-linecap="round"/>`)
    : penguin ? mirror(`<path d="M-36-14l3 3 3-3M-38 2l3 3 3-3M-35 18l3 3 3-3" fill="none" stroke="${l.hi}" stroke-width="1.8" stroke-linecap="round"/>`) : '';
  // тень от головы на теле
  const chin = ((g.hy + 47 * headScale) - g.by) / (g.bh / 40) + 3;
  const feetY = 204 - 9;
  const paw = (side) => {
    const rx = g.bx * 0.42;
    const toes = penguin
      ? `<path d="M${-rx * 0.45} 1l${rx * 0.12} 8M0 1v9M${rx * 0.45} 1l${-rx * 0.12} 8" stroke="${l.line}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`
      : `<path d="M${-rx * 0.3} 1v7M${rx * 0.3} 1v7" stroke="${l.line}" stroke-width="1.8" stroke-linecap="round"/>
        ${dragon ? `<g fill="#fff8e0" ${o(l, 1.2)}>${[-0.6, 0, 0.6].map((k) => `<path d="M${rx * k - 2.5} 8l1 5 4-5Z"/>`).join('')}</g>`
        : `<g fill="${l.inner}">${[-0.62, 0, 0.62].map((k) => `<ellipse cx="${rx * k}" cy="${k ? 5.5 : 6.5}" rx="2.6" ry="2"/>`).join('')}</g>`}`;
    return `<g transform="translate(${100 + side * g.bx * 0.6} ${feetY})">${vol(`ellipse rx="${rx}" ry="10"`, l.foot ?? f, o(l, 2.2))}${toes}</g>`;
  };
  const arm = (side) => {
    const rx = g.bx * 0.22, ry = g.bh * 0.46;
    const fingers = `<path d="M${-rx * 0.32} ${ry * 0.7}v${ry * 0.22}M${rx * 0.32} ${ry * 0.7}v${ry * 0.22}" stroke="${l.line}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;
    return `<g transform="translate(${100 + side * g.bx * 0.78} ${g.by + 2}) rotate(${side * -22})"><g class="arm arm-${side > 0 ? 'r' : 'l'}">
      ${vol(`ellipse rx="${rx}" ry="${ry}"`, costume?.sleeve ?? (petId === 'fox' ? `url(#${id}k)` : l.limb ?? f), o(l, 2.2))}
      ${costume ? `<ellipse cy="${ry * 0.78}" rx="${g.bx * 0.17}" ry="${g.bh * 0.13}" fill="${l.limb ?? f}" ${o(l, 1.8)}/>` : penguin ? '' : fingers}</g></g>`;
  };
  // взрослая панда держит бамбук: стебель за лапкой и за головой
  const bamboo = petId === 'panda' && stage === 3 ? `<g transform="translate(${100 + g.bx * 0.78} ${g.by + 14}) rotate(18)">
    <rect x="-5" y="-96" width="10" height="112" rx="4" fill="#7ccf5a" ${o(l, 2)}/><path d="M-5-60h10M-5-24h10" stroke="#3f8a36" stroke-width="3"/>
    <path d="M-2-90v80" stroke="#c4f0a0" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M4-80q22-14 30-4-16 10-30 4ZM-4-46q-22-12-28 0 14 8 28 0Z" fill="#5fb84e" ${o(l, 1.5)}/></g>` : '';

  return `<defs>${gradient(id, l.hi, l.main, hd ? mix(l.shade, l.line, 0.3) : l.shade)}
    <linearGradient id="${id}s" x2="0" y2="1"><stop offset=".45" stop-color="${l.shade}" stop-opacity="0"/><stop offset="1" stop-color="${l.shade}" stop-opacity=".6"/></linearGradient>
    <radialGradient id="${id}g" cx=".36" cy=".22" r=".42"><stop offset="0" stop-color="#fff" stop-opacity="${hd ? 0.75 : 0.55}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}o"><stop offset="0" stop-color="${l.line}" stop-opacity="${hd ? 0.5 : 0.32}"/><stop offset="1" stop-color="${l.line}" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}r"><stop offset="0" stop-color="#ff7b93" stop-opacity=".6"/><stop offset="1" stop-color="#ff7b93" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}e" x2="0" y2="1"><stop offset="0" stop-color="${mix(l.iris, '#000000', hd ? 0.25 : 0.5)}"/><stop offset=".5" stop-color="${l.iris}"/><stop offset="1" stop-color="${mix(l.iris, '#ffffff', 0.45)}"/></linearGradient>
    ${petId === 'fox' ? `<linearGradient id="${id}k" x2="0" y2="1"><stop offset=".5" stop-color="${l.main}"/><stop offset=".62" stop-color="${l.foot}"/></linearGradient>` : ''}
    ${hd ? `<filter id="${id}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
    <filter id="${id}t" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9 .14" numOctaves="3" seed="7"/>
      <feColorMatrix values="${grain(mix(l.shade, l.line, 0.35))}"/>
      <feComposite in2="SourceGraphic" operator="in"/></filter>
    <filter id="${id}u" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9 .14" numOctaves="3" seed="7"/>
      <feColorMatrix values="${grain(mix(l.dark, '#000000', 0.35))}"/><feComposite in2="SourceGraphic" operator="in"/></filter>` : ''}
    <radialGradient id="${id}f"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".7" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <ellipse class="shadow" cx="100" cy="205" rx="${g.bx + 24}" ry="10" fill="url(#${id}f)"/>
    <g class="hop">
      ${dragon ? `<g transform="translate(100 ${g.by - g.bh * 0.35})">${WINGS(l, [0, 0.5, 0.8, 1.05][stage])}</g>` : ''}
      ${stage >= 2 || petId === 'bunny' ? `<g transform="${bodyScale}"><g class="tail">${TAIL[petId](l, hd ? id : '')}</g></g>` : ''}
      ${costume?.back ? `<g transform="${bodyScale}">${costume.back}</g>` : ''}
      <g class="breathe">
        <g transform="${bodyScale}">
          ${dragon ? mirror(`<path d="M-36-22-50-20-40-10ZM-40-4-54 2-41 8ZM-38 14-50 22-36 26Z" fill="${l.inner}" ${o(l, 2)}/>`) : ''}
          ${vol(`path d="${bodyPath}"`, f, o(l, 2.2))}${costume ? costume.body : belly + spots}
          <ellipse cy="${chin}" rx="32" ry="11" fill="url(#${id}o)"/>
          <g class="rumble" fill="none" stroke="${l.line}" stroke-width="2.4" stroke-linecap="round"><path d="M46 2q3-4 6 0t6 0M48 12q3-4 6 0t6 0"/></g>
        </g>
        ${paw(-1)}${paw(1)}${bamboo}${arm(-1)}${arm(1)}
      </g>
      <g transform="translate(100 ${g.hy}) scale(${headScale})"><g class="head">
        ${EARS[petId](l, f, hd && sad ? -16 : 0, hd ? id : '')}
        ${petId === 'hamster' ? mirror(`<g class="pouch">${vol(`path d="${fur(19, 17, 11, 3, -42, 14)}"`, f, o(l))}</g>`) : ''}
        ${vol(`path d="${headPath}"`, f, o(l))}
        ${petId === 'cat' ? mirror(`<path d="M-50 6-66 13-52 19-63 31-40 33Z" fill="${l.main}" ${o(l, 2)}/>`) : ''}
        ${petId === 'fox' ? mirror(`<path d="M-50 2-66 10-53 15-64 26-48 26-56 36-36 32Z" fill="${l.light}" ${o(l, 2)}/>`) : ''}
        ${['cat', 'dog', 'fox', 'hamster'].includes(petId) ? `<path d="M-10-43-6-56-1-46 3-59 7-46 13-53 11-42Z" fill="${f}"/>
          <path d="M-10-43-6-56-1-46 3-59 7-46 13-53 11-42" fill="none" ${o(l, 2)}/>` : ''}
        ${stage >= 2 ? MARKS[petId](l, hd ? id : '') : ''}
        ${MUZZLE[petId](l)}
        ${face(l, g.eye * (hd ? 1.15 : 1), sad, id, petId === 'panda' ? '#fff' : l.main, hd)}
        ${mouth(petId, sad)}
        ${petId === 'cat' ? `<g transform="translate(17 42) rotate(-24)"><g class="paw-up">${vol('ellipse rx="10" ry="12.5"', costume?.sleeve ?? f, o(l, 2.2))}
          <g fill="${l.inner}"><ellipse cy="-4" rx="2.6" ry="2.2"/><ellipse cx="-5" cy="-2" rx="2.2" ry="2"/><ellipse cx="5" cy="-2" rx="2.2" ry="2"/><ellipse cy="4" rx="4.5" ry="3.5"/></g></g></g>` : ''}
        ${headWear(petId, stage, outfit)}
        ${dragon ? `<g class="smoke" fill="#fff" stroke="${l.line}" stroke-width="1" stroke-opacity=".35"><circle cx="16" cy="17" r="3"/><circle cx="25" cy="15" r="4.5"/><circle cx="36" cy="11" r="6"/></g>
          ${[0, 1].map((k) => `<g class="rings ring${k}" fill="none"><ellipse cy="32" rx="8" ry="5.5" stroke="${l.line}" stroke-width="5" stroke-opacity=".25"/><ellipse cy="32" rx="8" ry="5.5" stroke="#fff" stroke-width="3"/></g>`).join('')}` : ''}
        <g class="sigh" fill="#fff" stroke="${l.line}" stroke-width="1" stroke-opacity=".4"><circle cx="-20" cy="36" r="5"/><circle cx="-29" cy="43" r="3.5"/><circle cx="-35" cy="49" r="2.2"/></g>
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
  hamster: `<path d="M30 160q35-16 70 0t70 0v50H30Z" fill="#f3b968"/>${[[68, 112, -30], [128, 100, 25], [104, 138, 5], [142, 142, -20], [62, 144, 30]].map(([x, y, r]) =>
    `<path transform="translate(${x} ${y}) rotate(${r})" d="M0-12C8-4 9 8 0 11-9 8-8-4 0-12Z" fill="#8a5a2b"/>`).join('')}`,
  fox: `<path d="M30 146 56 128 78 152 100 126 122 152 144 128 170 146V210H30Z" fill="#f4772e"/>
    <path d="M30 182 66 166 100 188 134 166 170 182V210H30Z" fill="#fff6ec"/><path d="M86 96 100 82 114 96 100 114Z" fill="#f4772e"/>`,
  penguin: `<path d="M30 40H170V116Q150 134 132 116 116 136 100 118 84 136 68 116 50 134 30 116Z" fill="#4a5d92"/>
    <g stroke="#8fc9f0" stroke-width="3" stroke-linecap="round">${[[74, 154], [126, 148], [100, 178]].map(([x, y]) =>
    `<path transform="translate(${x} ${y})" d="M0-10v20M-9-5 9 5M-9 5 9-5" fill="none"/>`).join('')}</g>`,
  panda: `<g fill="#4a4655"><ellipse cx="66" cy="112" rx="15" ry="19" transform="rotate(35 66 112)"/><ellipse cx="134" cy="112" rx="15" ry="19" transform="rotate(-35 134 112)"/>
    <ellipse cx="100" cy="140" rx="9" ry="7"/></g><path d="M62 210V166M136 210V158" stroke="#5fb84e" stroke-width="9"/>
    <path d="M62 180h1M136 174h1" stroke="#3f8a36" stroke-width="9"/><path d="M62 168q18-20 30-6-16 12-30 6ZM136 160q-18-20-30-6 16 12 30 6Z" fill="#6fd06a"/>`,
};

function egg(petId, crack, id) {
  const l = LOOKS[petId];
  const shell = 'M100 50C142 50 163 112 163 148 163 184 135 204 100 204S37 184 37 148C37 112 58 50 100 50Z';
  const cracks = [
    'M100 52l-8 16 12 10-6 14',
    'M98 92l-18 8-6-9-16 12M104 78l17 10 8-8 15 17',
    'M43 128l17 7 9-13 14 15 16-13 15 15 14-14 12 13 18-9',
  ].slice(0, crack).join('');
  // крапинки с бликом, чтобы скорлупа была объёмной
  const specks = [[58, 140, 3], [82, 178, 2.5], [148, 124, 3], [122, 192, 2], [134, 72, 2.5], [92, 62, 2], [152, 168, 2.5], [112, 112, 1.8]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8a6038" opacity=".35"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff" opacity=".7"/>`).join('');
  return `<defs>${gradient(id, '#fffdf6', '#fbeed6', '#e3c9a0')}<clipPath id="${id}c"><path d="${shell}"/></clipPath>
    <radialGradient id="${id}f"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}l"><stop offset=".5" stop-color="${l.inner}" stop-opacity=".55"/><stop offset="1" stop-color="${l.inner}" stop-opacity="0"/></radialGradient></defs>
    <ellipse class="shadow" cx="100" cy="205" rx="66" ry="10" fill="url(#${id}f)"/>
    ${petId === 'dragon' || crack >= 2 ? `<ellipse class="glow" cx="100" cy="128" rx="96" ry="104" fill="url(#${id}l)"/>` : ''}
    <g class="egg hop${crack === 3 ? ' ready' : ''}">
      <path d="${shell}" fill="url(#${id})"/>
      <g clip-path="url(#${id}c)">${PATTERNS[petId]}${specks}
        <path d="M163 148C163 184 135 204 100 204S37 184 37 148c10 34 36 42 63 42s53-8 63-42Z" fill="#7a4a20" opacity=".16"/>
        <path d="M150 90C162 120 164 160 150 186 170 160 168 116 150 90Z" fill="#7a4a20" opacity=".1"/></g>
      <path d="${shell}" fill="none" stroke="#a9845a" stroke-width="2.5"/>
      <ellipse cx="70" cy="95" rx="9" ry="20" fill="#fff" opacity=".75" transform="rotate(28 70 95)"/><circle cx="62" cy="124" r="4" fill="#fff" opacity=".75"/>
      ${sparkle(84, 70, 8)}
      ${cracks ? `<path d="${cracks}" fill="none" stroke="${l.inner}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" opacity=".55"/>
        <path d="${cracks}" fill="none" stroke="#5b3d24" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
      ${crack === 3 ? `<path d="M70 124l13 13 16-13 15 15 14-14q-28-18-58-1Z" fill="#2a1c2e"/>
        <g class="eyes" fill="${l.inner}"><ellipse cx="90" cy="122" rx="5" ry="6"/><ellipse cx="111" cy="122" rx="5" ry="6"/></g>
        <g class="knock" stroke="#5b3d24" stroke-width="3" stroke-linecap="round"><path d="M150 84l10-9M155 98h13M144 72l3-12"/></g>` : ''}
    </g>`;
}

// stage: 0 яйцо, 1 малыш, 2 подросток, 3 взрослый. crack: 0..3, только для яйца. outfit: { head, face, neck, costume }. coat: id окраса (на яйце не виден).
export function petSvg(petId, stage, { sad = false, crack = 0, outfit = {}, coat } = {}) {
  const id = `p${++uid}`;
  const art = stage ? creature(petId, stage, sad, id, outfit, coat) : egg(petId, crack, id);
  return `<svg class="pet-svg" viewBox="0 0 200 220" aria-hidden="true">${art}</svg>`;
}

// ---------- иконки предметов (цветные) и значки заданий (белые линии) ----------

const INK = '#3b2a4a';
// Тень под предметом и обводка поверх заливки (заливки-тени рисуются без обводки: stroke="none").
const floor = (rx = 14, y = 44.5) => `<ellipse cx="24" cy="${y}" rx="${rx}" ry="2.4" fill="#000" opacity=".13" stroke="none"/>`;
const ITEMS = {
  apple: `${floor(13)}<path d="M24 14c-6-4-17-2-17 11 0 10 7 18 12 18 2 0 3-1.500 5-1.500s3 1.500 5 1.500c5 0 12-8 12-18 0-13-11-15-17-11Z" fill="#ff4d5e"/>
    <path d="M33 15c6 4 8 11 5 18-2 5-6 9-10 9 7-5 10-14 5-27Z" fill="#d92f45" stroke="none"/>
    <path d="M24 14c-6-4-17-2-17 11 0 10 7 18 12 18 2 0 3-1.500 5-1.500s3 1.500 5 1.500c5 0 12-8 12-18 0-13-11-15-17-11Z" fill="none"/>
    <path d="M24 14c0-4 2-8 6-9" fill="none" stroke-width="3"/><path d="M26 10c3-6 10-6 12-4-2 5-8 7-12 4Z" fill="#4cc96b"/>
    <path d="M28 9q4-2 8-3" fill="none" stroke="#2f9a4f" stroke-width="1.300"/>
    <path d="M12 23c1-4 3-6 6-6" fill="none" stroke="#fff" stroke-width="3"/><circle cx="12" cy="28" r="1.300" fill="#fff" stroke="none"/>`,
  soup: `${floor(17)}<path d="M5 23h38c0 13-8 19-19 19S5 36 5 23Z" fill="#ff8a3d"/>
    <path d="M9 30c4 7 9 10 15 10s11-3 15-10c-2 8-7 12-15 12S11 38 9 30Z" fill="#e5671f" stroke="none"/>
    <path d="M5 23h38c0 13-8 19-19 19S5 36 5 23Z" fill="none"/>
    <g fill="#fff" stroke="none" opacity=".75"><circle cx="13" cy="31" r="1.600"/><circle cx="24" cy="34" r="1.600"/><circle cx="35" cy="31" r="1.600"/></g>
    <ellipse cx="24" cy="23" rx="19" ry="6" fill="#ffd36b"/><ellipse cx="17" cy="21.500" rx="6" ry="1.400" fill="#fff" opacity=".6" stroke="none"/>
    <circle cx="18" cy="24" r="3" fill="#ff6b4a" stroke-width="1.600"/><circle cx="30" cy="23" r="3" fill="#6fd06a" stroke-width="1.600"/>
    <path d="M24 21.500l2-2 2 2-2 2Z" fill="#ff9f1c" stroke-width="1.200"/>
    <g class="steam" fill="none" stroke="#c7b8e0" stroke-width="2.600"><path d="M17 15c-3-4 3-5 0-10"/><path d="M24 14c-3-4 3-5 0-9"/><path d="M31 15c-3-4 3-5 0-10"/></g>`,
  water: `${floor(11)}<path d="M11 8h26l-3 34H14Z" fill="#e8f7ff"/>
    <path d="M13 18c6-4 14 4 22 0l-2 22H15Z" fill="#39b5ff" stroke="none"/><path d="M27 20c3 0 5-1 8-2l-2 22h-6c2-6 2-13 0-20Z" fill="#1f97e0" stroke="none"/>
    <rect x="20" y="17" width="8" height="7" rx="2" fill="#fff" opacity=".6" stroke="none" transform="rotate(14 24 20)"/>
    <path d="M13 18c6-4 14 4 22 0" fill="none" stroke="#fff" stroke-width="1.600"/>
    <g fill="#fff" stroke="none"><circle class="bubble" cx="19" cy="34" r="1.800"/><circle class="bubble b2" cx="25" cy="30" r="1.300"/><circle class="bubble b3" cx="29" cy="36" r="1.500"/></g>
    <path d="M11 8h26l-3 34H14Z" fill="none"/><path d="M15.500 12l2 26" stroke="#fff" stroke-width="2.600" opacity=".85"/>`,
  juice: `${floor(14)}<path d="M11 14h26v30H11Z" fill="#ffb02e"/><path d="M30 14h7v30h-7Z" fill="#f2950f" stroke="none"/><path d="M11 14h26v30H11Z" fill="none"/>
    <path d="m11 14 6-7h14l6 7Z" fill="#ffd36b"/><path d="M14 16v25" stroke="#fff" stroke-width="2.400" opacity=".6"/>
    <path d="m28 9 4-7h8" fill="none" stroke-width="4.200"/><path d="m28 9 4-7h8" fill="none" stroke="#ff5470" stroke-width="1.800"/>
    <circle cx="24" cy="29" r="9" fill="#ff7a1a"/><path d="M24 21v16m-8-8h16m-14-6 12 12m0-12L18 35" fill="none" stroke="#ffe3a8" stroke-width="1.500"/>
    <circle cx="24" cy="29" r="2.200" fill="#ffe3a8" stroke="none"/><path d="M19 24a7 7 0 0 1 4-2" fill="none" stroke="#fff" stroke-width="1.800"/>
    <path d="M26 20c1-3 4-4 6-3-1 3-4 4-6 3Z" fill="#4cc96b" stroke-width="1.400"/>`,
  ball: `${floor(13)}<circle cx="24" cy="24" r="19" fill="#ff5470"/><path d="M40 14A19 19 0 0 1 14 40 21 21 0 0 0 40 14Z" fill="#d83a58" stroke="none"/>
    <path d="M8 14c10 2 14 12 12 28M40 14C30 16 26 26 28 42" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M7 27c8-3 26-3 34 0" fill="none" stroke="#ffd23f" stroke-width="3"/>
    <circle cx="24" cy="24" r="19" fill="none"/><ellipse cx="16" cy="14" rx="5" ry="2.600" fill="#fff" opacity=".7" stroke="none" transform="rotate(-35 16 14)"/>`,
  park: `<path d="M3 41q21-5 42 0v4H3Z" fill="#8fd36b"/><path d="M21 30h6v13h-6Z" fill="#a8683a"/><path d="M25 32v9" stroke="#7a4a2a" stroke-width="1.400"/>
    <circle cx="24" cy="15" r="11" fill="#43c66b"/><circle cx="15" cy="24" r="10" fill="#43c66b"/><circle cx="33" cy="24" r="10" fill="#2fa95a"/>
    <circle cx="24" cy="26" r="8" fill="#43c66b" stroke="none"/><circle cx="34" cy="27" r="5" fill="#25904b" stroke="none"/>
    <circle cx="20" cy="11" r="4" fill="#79dd8c" stroke="none"/><circle cx="12" cy="21" r="2.600" fill="#79dd8c" stroke="none"/>
    <g fill="#ff4d5e" stroke-width="1.200"><circle cx="17" cy="27" r="2"/><circle cx="29" cy="15" r="2"/><circle cx="32" cy="27" r="2"/></g>
    <g stroke="none"><circle cx="8" cy="41" r="1.800" fill="#fff"/><circle cx="40" cy="40" r="1.800" fill="#ffd23f"/></g>`,
  forest: `<path d="M2 42q22-5 44 0v3H2Z" fill="#8fd36b"/><path d="M14 36h5v8h-5ZM31 38h5v6h-5Z" fill="#a8683a"/>
    <path d="m16 5 11 16h-5l9 15H2l9-15H6Z" fill="#2fa95a"/><path d="m16 5 11 16h-5l9 15H16Z" fill="#23874a" stroke="none"/>
    <path d="m16 5 11 16h-5l9 15H2l9-15H6Z" fill="none"/>
    <path d="m34 14 8 12h-4l7 12H22l7-12h-3Z" fill="#43c66b"/><path d="m34 14 8 12h-4l7 12H34Z" fill="#2fa95a" stroke="none"/>
    <path d="m34 14 8 12h-4l7 12H22l7-12h-3Z" fill="none"/>
    <path d="M41 44v-4" stroke-width="2"/><path d="M37 40q4-6 8 0Z" fill="#ff4d5e" stroke-width="1.600"/><circle cx="40" cy="38.500" r=".9" fill="#fff" stroke="none"/>`,
  beach: `<path d="M2 36q22-4 44 0v4H2Z" fill="#6cc7ff"/><path d="M6 37q4-2 8 0M30 36q4-2 8 0" fill="none" stroke="#fff" stroke-width="1.600"/>
    <path d="M2 40q22-6 44 0v5H2Z" fill="#ffd36b"/><g fill="#e8b23f" stroke="none"><circle cx="10" cy="42" r="1"/><circle cx="34" cy="41" r="1"/><circle cx="40" cy="43" r="1"/></g>
    <path d="M26 18l-5 23" fill="none" stroke-width="3"/>
    <path d="M7 19C9 2 39-1 45 22c-7-4-12-3-13 1-4-5-9-6-13-2-3-5-8-5-12-2Z" fill="#ff5470"/>
    <path d="M19 21C19 10 24 4 27 4 25 10 25 16 32 23 28 18 23 17 19 21Z" fill="#fff" stroke="none"/>
    <path d="M7 19C9 2 39-1 45 22c-7-4-12-3-13 1-4-5-9-6-13-2-3-5-8-5-12-2Z" fill="none"/>
    <path d="M10 41q3-5 6 0Z" fill="#ff9fb3" stroke-width="1.400"/>`,
  snow: `<path d="M2 42 22 12l8 12 5-7 11 25Z" fill="#8fb2dd"/><path d="M22 12 30 24 35 17 46 42H25Z" fill="#6d93c4" stroke="none"/>
    <path d="M2 42 22 12l8 12 5-7 11 25Z" fill="none"/>
    <path d="m22 12 7 11-5-2-3 4-3-4-4 3Z" fill="#fff"/><path d="m35 17 4 9-3-1-2 2Z" fill="#fff" stroke-width="1.400"/>
    <path d="M2 43q22-5 44 0v2H2Z" fill="#fff"/>
    <g fill="#2fa95a" stroke-width="1.400"><path d="m9 42 3-7 3 7Z"/><path d="m38 43 2.500-6 2.500 6Z"/></g>
    <circle cx="35" cy="8" r="5" fill="#fff"/><path d="M12 8v4m-2-2h4" stroke="#fff" stroke-width="1.600"/>`,
  kite: `<path d="M28 34c-6 6-4 8-12 8s-9 2-11 3" fill="none"/>
    <path d="M30 4 44 18 28 34 15 18Z" fill="#8b6bff"/><path d="M30 4v30L15 18Z" fill="#ff7ab6" stroke="none"/><path d="M30 4 44 18H15Z" fill="#fff" opacity=".18" stroke="none"/>
    <path d="M30 4 44 18 28 34 15 18Z" fill="none"/><path d="M30 4 28 34M15 18h29" fill="none" stroke-width="1.600"/>
    <path d="m17 38 7 8v-8l-7 8Z" fill="#ffd23f"/><path d="m6 41 5 5v-5l-5 5Z" fill="#43c66b" stroke-width="1.600"/>`,
  cartoons: `${floor(16, 45)}<path d="m16 5 8 9 8-9" fill="none"/><circle cx="16" cy="5" r="2" fill="#ffd23f" stroke-width="1.600"/><circle cx="32" cy="5" r="2" fill="#ffd23f" stroke-width="1.600"/>
    <path d="M11 42l-2 3M37 42l2 3"/><rect x="5" y="13" width="38" height="29" rx="6" fill="#8b6bff"/>
    <path d="M5 33h38v3a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6Z" fill="#6f4fe0" stroke="none"/><rect x="5" y="13" width="38" height="29" rx="6" fill="none"/>
    <rect x="10" y="18" width="23" height="19" rx="3" fill="#8fe3ff"/><path d="M12 35 31 20v15Z" fill="#6fd0f0" stroke="none"/>
    <path d="m18 22 9 5.500-9 5.500Z" fill="#ff5470"/><path d="M12 22l3-3" stroke="#fff" stroke-width="2"/>
    <circle cx="38" cy="22" r="2" fill="#ffd23f"/><circle cx="38" cy="30" r="2" fill="#ffd23f"/>`,
  blocks: `${floor(19)}<rect x="5" y="27" width="18" height="17" rx="2" fill="#ff5470"/><rect x="5" y="27" width="18" height="4" rx="2" fill="#ff8ca0" stroke="none"/>
    <rect x="25" y="27" width="18" height="17" rx="2" fill="#39b5ff"/><rect x="25" y="27" width="18" height="4" rx="2" fill="#86d4ff" stroke="none"/>
    <rect x="15" y="9" width="18" height="17" rx="2" fill="#ffc533"/><rect x="15" y="9" width="18" height="4" rx="2" fill="#ffe08a" stroke="none"/>
    <g fill="none"><rect x="5" y="27" width="18" height="17" rx="2"/><rect x="25" y="27" width="18" height="17" rx="2"/><rect x="15" y="9" width="18" height="17" rx="2"/></g>
    <path d="M10 41l4-9 4 9m-6.500-3h5" fill="none" stroke="#fff" stroke-width="2"/><path d="M31 32h4a2.500 2.500 0 0 1 0 5h-4Zm0 5h5a2.500 2.500 0 0 1 0 5h-5Z" fill="none" stroke="#fff" stroke-width="1.800"/>
    <path d="M24 14l1.500 3 3.500.500-2.500 2.500.500 3.500-3-1.600-3 1.600.500-3.500-2.500-2.500 3.500-.500Z" fill="#fff" stroke="none"/>`,
  hunger: `<path d="M30 6c10 0 15 11 8 19-5 6-12 4-16 8l-7-7c4-4 2-9 6-14 3-4 6-6 9-6Z" fill="#ff9b3d"/>
    <path d="M38 25c-5 6-12 4-16 8l-3-3c5-3 11-1 17-8 3-4 3-8 3-11 3 5 2 10-1 14Z" fill="#e0741f" stroke="none"/>
    <path d="M30 6c10 0 15 11 8 19-5 6-12 4-16 8l-7-7c4-4 2-9 6-14 3-4 6-6 9-6Z" fill="none"/>
    <path d="M25 11c2-2 4-3 6-3" fill="none" stroke="#fff" stroke-width="2.400" opacity=".8"/>
    <path d="m18 30-6 6a5 5 0 1 0-1 6 5 5 0 1 0 7-1l5-6Z" fill="#fff"/>`,
  thirst: `<path d="M24 4s15 17 15 26a15 15 0 0 1-30 0C9 21 24 4 24 4Z" fill="#39b5ff"/>
    <path d="M31 19c4 5 8 12 7 15-2 7-9 10-14 10 8-3 12-12 7-25Z" fill="#1f97e0" stroke="none"/>
    <path d="M24 4s15 17 15 26a15 15 0 0 1-30 0C9 21 24 4 24 4Z" fill="none"/>
    <path d="M15 30c0 5 3 8 6 9" fill="none" stroke="#fff" stroke-width="3"/><circle cx="18" cy="22" r="1.800" fill="#fff" stroke="none"/>`,
  happiness: `<path d="M24 42C12 34 5 27 5 18c0-6 4-10 10-10 4 0 7 2 9 6 2-4 5-6 9-6 6 0 10 4 10 10 0 9-7 16-19 24Z" fill="#ff5c93"/>
    <path d="M38 11c4 3 5 9 2 14-3 6-9 11-16 15 6-5 15-13 14-29Z" fill="#e23c78" stroke="none"/>
    <path d="M24 42C12 34 5 27 5 18c0-6 4-10 10-10 4 0 7 2 9 6 2-4 5-6 9-6 6 0 10 4 10 10 0 9-7 16-19 24Z" fill="none"/>
    <path d="M11 19c0-4 2-6 5-6" fill="none" stroke="#fff" stroke-width="3"/><circle cx="11" cy="24" r="1.500" fill="#fff" stroke="none"/>`,
  coin: `<circle cx="24" cy="24" r="19" fill="#ffc533"/><path d="M40 14A19 19 0 0 1 14 40 20 20 0 0 0 40 14Z" fill="#e8a20c" stroke="none"/>
    <circle cx="24" cy="24" r="19" fill="none"/><circle cx="24" cy="24" r="13" fill="#ffdf70" stroke-width="1.800"/>
    <path d="m24 16 2.500 5.500 6 .500-4.500 4 1.500 6-5.500-3.500-5.500 3.500 1.500-6-4.500-4 6-.500Z" fill="#e89b0c" stroke="none"/>
    <path class="shine" d="M13 13 18 8M10 19 21 8" stroke="#fff" stroke-width="2.600" opacity=".85"/>`,
  star: `<path d="m24 4 6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2Z" fill="#8b6bff"/>
    <path d="m24 4v32l13 7-3-14 10-10-14-2Z" fill="#6f4fe0" stroke="none"/><path d="m24 4 6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2Z" fill="none"/>
    <path d="M18 19l-6 1" stroke="#fff" stroke-width="2.600" opacity=".8"/>`,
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

const scene = (content) => `<svg viewBox="0 -40 400 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${content}</svg>`;
const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="cloud" fill="#fff">
  <ellipse rx="30" ry="14"/><circle cx="-8" cy="-8" r="14"/><circle cx="12" cy="-5" r="11"/></g></g>`;

const pine = (x, y, s, color, snow) => `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-6" y="38" width="12" height="20" fill="#8a5a34"/><path d="M0-60 26-22H15L36 12H22L44 42H-44L-22 12H-36L-15-22H-26Z" fill="${color}"/><path d="M0-60 26-22H15L36 12H22L44 42H0Z" fill="#000" opacity=".1"/>
  ${snow ? '<path d="M0-60 20-30Q10-36 4-28-6-38-20-30Z" fill="#fff"/><path d="M-36 12q12-8 22 0M14 12q10-8 22 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' : ''}</g>`;
const fish = (x, y, s, color) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="cloud">
  <path d="M14 0 30-11v22Z" fill="${color}"/><ellipse rx="19" ry="12" fill="${color}"/><circle cx="-9" cy="-3" r="3" fill="#1b2a44"/></g></g>`;

const fireflies = (pts) => `<g class="night-only" fill="#fff59a">${pts.map(([x, y], i) =>
  `<g class="firefly" style="animation-delay:${-i * 0.9}s"><circle cx="${x}" cy="${y}" r="7" opacity=".3"/><circle cx="${x}" cy="${y}" r="3"/></g>`).join('')}</g>`;
const fern = (x, y, flip, d) => `<g transform="translate(${x} ${y}) scale(${flip} 1)"><g class="sway-b" style="animation-delay:${d}s">
  <path d="M0 0q-2-30 12-54" stroke="#2f8a4a" stroke-width="3" fill="none"/><path d="${[1, 2, 3, 4, 5, 6].map((k) => { const px = (k * 1.2 + k * k * 0.15).toFixed(1), l = 16 - k * 1.8;
    return `M${px} ${-k * 8.5}q-${l} -2 -${l} -8M${px} ${-k * 8.5}q${l} -6 ${l} -12`; }).join('')}" stroke="#3fa35a" stroke-width="4" stroke-linecap="round" fill="none"/></g></g>`;

// Ночное небо по часам телефона: видно только с классом night на сцене.
const STARS = [[30, -10], [70, 30], [120, -20], [160, 40], [210, 0], [250, -24], [282, 26], [362, 8], [384, -22], [100, 74], [200, 62], [344, 96]];
const nightSky = (h) => `<g class="night-only"><rect y="-40" width="400" height="${h}" fill="#25306a"/>
  ${STARS.map(([x, y], i) => `<circle class="twinkle" style="animation-delay:${((i * 0.37) % 2.4).toFixed(2)}s" cx="${x}" cy="${y}" r="${1.5 + (i % 3) * 0.6}" fill="#fff"/>`).join('')}
  <circle cx="318" cy="58" r="22" fill="#fff4c2"/><circle cx="330" cy="50" r="19" fill="#25306a"/></g>`;
const birds = `<g class="day-only">${[[0, 40, 1], [34, 58, 0.7], [-28, 68, 0.8]].map(([dx, y, k], i) => `<g transform="translate(${dx} ${y}) scale(${k})">
  <g class="bird" style="animation-delay:${i * 0.5}s"><path class="wings" d="M-10 0q5-6 10 0 5-6 10 0" fill="none" stroke="#3b2a4a" stroke-width="2.500" stroke-linecap="round"/></g></g>`).join('')}</g>`;

export const SCENES = {
  room: scene(`<rect y="-40" width="400" height="340" fill="#ffd9b8"/>
    <g fill="#ffcda3">${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 44}" y="-40" width="20" height="270"/>`).join('')}</g>
    <g fill="#ffb98a" opacity=".5">${Array.from({ length: 45 }, (_, k) => { const i = k % 9, row = Math.floor(k / 9);
      return `<circle cx="${i * 44 + 32}" cy="${-22 + row * 48 + (i % 2) * 24}" r="2.600"/>`; }).join('')}</g>
    <rect y="204" width="400" height="18" fill="#f6c596"/><path d="M0 204h400" stroke="#e8ac7a" stroke-width="3"/>
    <g transform="translate(92 12)"><circle r="17" fill="#fff7e8" stroke="#b9774a" stroke-width="4"/>
      <path d="M0-12v3M12 0H9M0 12V9M-12 0h3" stroke="#b9774a" stroke-width="2"/>
      <path d="M0 0V-8M0 0l6 3" stroke="#3b2a4a" stroke-width="2.500" stroke-linecap="round"/>
      <path class="tick" d="M0 2V-12" stroke="#ff5470" stroke-width="1.400" stroke-linecap="round"/><circle r="2" fill="#3b2a4a"/></g>
    <g transform="translate(46 52)"><rect width="92" height="96" rx="10" fill="#8fd6ff" stroke="#fff" stroke-width="8"/>
      <g class="night-only"><rect x="4" y="4" width="84" height="88" fill="#25306a"/><circle cx="64" cy="26" r="11" fill="#fff4c2"/><circle cx="70" cy="22" r="10" fill="#25306a"/>
        ${[[16, 18], [34, 34], [24, 52], [78, 50], [50, 14]].map(([x, y], i) => `<circle class="twinkle" style="animation-delay:${i * 0.5}s" cx="${x}" cy="${y}" r="1.800" fill="#fff"/>`).join('')}</g>
      <g class="day-only"><circle cx="66" cy="28" r="13" fill="#ffd23f"/><g class="cloud" fill="#fff"><ellipse cx="26" cy="34" rx="12" ry="5"/><circle cx="22" cy="31" r="5"/></g></g>
      <path d="M4 92q22-34 44-12 20-26 40 2v10H4Z" fill="#6fd06a"/><path d="M4 92q22-20 44-6 20-14 40 2v4H4Z" fill="#4fb85a"/>
      <path d="M46 0v96M0 48h92" stroke="#fff" stroke-width="5"/>
      <rect x="-10" y="96" width="112" height="10" rx="3" fill="#fff3e2"/><rect x="-6" y="106" width="104" height="4" fill="#e8ac7a" opacity=".6"/>
      <g transform="translate(74 96)"><path d="M-9 0-11-16H11L9 0Z" fill="#e07a4a"/><rect x="-12" y="-19" width="24" height="5" rx="2" fill="#c8623a"/>
        <g class="sway"><path d="M0-19v-22" stroke="#3f9a55" stroke-width="2.500"/><path d="M0-28q-12-2-12-10 10 0 12 10Zm0-6q10-2 11-9-10 0-11 9Z" fill="#43a85c"/>
          <g fill="#ff7ab6"><circle cy="-46" r="4"/><circle cx="-4" cy="-41" r="4"/><circle cx="4" cy="-41" r="4"/></g><circle cy="-42" r="2.500" fill="#ffd23f"/></g></g>
      ${[0, 1].map((m) => `<g transform="${m ? 'translate(92 0) scale(-1 1)' : ''}"><path d="M-12-6H22Q12 30 2 58Q14 80 8 104H-12Z" fill="#ff7a8a"/>
        <path d="M-2-6Q-4 28-6 58M9-6Q4 30-1 56M-6 62q2 20-1 42" fill="none" stroke="#e85f72" stroke-width="2"/><rect x="-11" y="53" width="18" height="8" rx="3" fill="#ffd23f"/></g>`).join('')}
      <path d="M-14-8h120" stroke="#b9774a" stroke-width="5" stroke-linecap="round"/><circle cx="-16" cy="-8" r="5" fill="#b9774a"/><circle cx="108" cy="-8" r="5" fill="#b9774a"/></g>
    <g transform="translate(288 50)"><path d="M31-10 14 0M31-10l17 10" stroke="#b9774a" stroke-width="1.500"/><circle cx="31" cy="-10" r="2.500" fill="#b9774a"/>
      <rect width="62" height="48" rx="3" fill="#fff7e8" stroke="#c98a55" stroke-width="6"/><rect x="5" y="5" width="52" height="38" fill="#bfe9ff"/>
      <circle cx="44" cy="16" r="6" fill="#ffd23f"/><path d="M5 43l16-18 10 10 12-14 14 22Z" fill="#6fd06a"/><path d="M21 25l4 5h-8Zm22-9 4 5h-8Z" fill="#fff"/></g>
    <g transform="translate(282 106)"><rect x="4" y="2" width="9" height="24" rx="2" fill="#8b6bff"/><rect x="14" y="6" width="8" height="20" rx="2" fill="#43c66b"/>
      <rect x="23" width="10" height="26" rx="2" fill="#ff7a8a"/><path d="m35 26 6-22 8 2-6 22Z" fill="#ffd23f"/>
      <path d="M4 8h9m1 4h8M23 6h10M4 20h9m1 0h8m1 0h10" stroke="#fff" stroke-width="1.500" opacity=".6"/>
      <circle cx="60" cy="18" r="8" fill="#39d0ff"/><path d="M52 18h16M60 10q-5 8 0 16" stroke="#fff" stroke-width="2" fill="none"/>
      <rect x="-2" y="26" width="76" height="6" rx="2" fill="#b9774a"/><path d="m6 32 4 8m52-8-4 8" stroke="#9a5f36" stroke-width="3"/></g>
    <g transform="translate(320 0)"><g class="night-only"><circle class="glow-soft" cy="162" r="50" fill="#ffe27a" opacity=".55"/><circle cy="162" r="28" fill="#fff3b0" opacity=".6"/>
      <path d="M-18 172-50 222H50L18 172Z" fill="#fff3b0" opacity=".45"/></g>
      <path d="M0 172v46" stroke="#8a5a34" stroke-width="4"/><ellipse cy="220" rx="13" ry="4" fill="#8a5a34"/>
      <path d="m-19 172 6-26h26l6 26Z" fill="#fff0c2" stroke="#e8ac7a" stroke-width="3" stroke-linejoin="round"/><path class="night-only" d="m-16 170 5-22h22l5 22Z" fill="#fffbe0"/><path d="M-9 150-12 168" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
    <rect y="222" width="400" height="78" fill="#c98a55"/><path d="M0 222h400" stroke="#fff3e2" stroke-width="9"/>
    <path d="M0 250h400M0 278h400M70 228v22m90 0v28m90-56v28m80 0v28" stroke="#ab6d3e" stroke-width="2" fill="none"/>
    <g fill="#ab6d3e"><ellipse cx="40" cy="238" rx="4" ry="2"/><ellipse cx="210" cy="292" rx="5" ry="2"/><ellipse cx="370" cy="264" rx="4" ry="2"/></g>
    <ellipse cx="200" cy="266" rx="130" ry="24" fill="#6f52e0"/><ellipse cx="200" cy="262" rx="130" ry="26" fill="#8b6bff"/>
    <ellipse cx="200" cy="262" rx="100" ry="18" fill="none" stroke="#c9b8ff" stroke-width="4"/>
    <g fill="#ffd23f">${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2;
      return `<circle cx="${(200 + 116 * Math.cos(a)).toFixed(1)}" cy="${(262 + 22.5 * Math.sin(a)).toFixed(1)}" r="2.600"/>`; }).join('')}</g>
    <path d="M70 256h-9m9 6h-10m10 6h-9M330 256h9m-9 6h10m-10 6h9" stroke="#c9b8ff" stroke-width="2.500" stroke-linecap="round"/>
    <g transform="translate(78 284)"><circle cx="-6" cy="-14" r="10" fill="#ff7ab6"/><path d="M-14-18q8 2 14 10m-12-2q6-6 14-4" stroke="#e85a9a" stroke-width="1.500" fill="none"/>
      <circle cx="9" cy="-12" r="7" fill="#8fe3ff"/><path d="M4-15q5 1 9 6" stroke="#5cc2e6" stroke-width="1.500" fill="none"/>
      <path d="M-22-8h44l-5 22h-34Z" fill="#c98a55"/><path d="M-20-2h40M-18 6h36M-10-8l-2 22M0-8v22M10-8l2 22" stroke="#a06a3e" stroke-width="2"/>
      <path d="M22-4q16 6 10 20" stroke="#ff7ab6" stroke-width="2" fill="none"/></g>`),
  park: scene(`<rect y="-40" width="400" height="340" fill="#8fd6ff"/><rect y="-40" width="400" height="70" fill="#7ccbf7"/><rect y="140" width="400" height="80" fill="#b4e5ff"/>${nightSky(250)}
    <g class="day-only"><circle class="sun" cx="330" cy="62" r="40" fill="#ffe680" opacity=".5"/><circle class="sun" cx="330" cy="62" r="28" fill="#ffd23f"/></g>${cloud(80, 66, 1)}${cloud(236, 100, 0.7)}${birds}
    <path d="M0 200q90-70 190-12 100-70 210-6v118H0Z" fill="#8fdc7a"/>
    <g fill="#74c96e">${[[150, 172, 12], [168, 168, 10], [252, 154, 13], [272, 158, 10], [296, 156, 12]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <path d="M0 232q120-34 220-6t180-8v82H0Z" fill="#5fc664"/>
    <path d="M168 300q50-40 24-72h24q50 34 20 72Z" fill="#f4d9a0"/>
    <g fill="#dcbc84">${[[190, 286, 4], [206, 262, 3], [222, 280, 3.5], [200, 244, 2.5], [214, 236, 2]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}"/>`).join('')}</g>
    <path d="${[[70, 246], [240, 252], [292, 250], [356, 258], [150, 292], [250, 294], [46, 266]].map(([x, y]) => `M${x} ${y}l-3-7m3 7 1-9m-1 9 4-6`).join('')}" stroke="#3fae55" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[[58, 176, 1.1, 0], [344, 180, 0.95, 1.2]].map(([x, y, s, d]) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-7 66V20h14v46Z" fill="#a8683a"/><path d="M-2 62V28m5 26V36" stroke="#8a5230" stroke-width="2"/><path d="M0 34-14 18m14 22 12-14" stroke="#a8683a" stroke-width="5" stroke-linecap="round"/>
      <g class="sway-b" style="animation-delay:${d}s"><circle cx="-20" cy="18" r="22" fill="#2c9a4c"/><circle cx="20" cy="18" r="22" fill="#2c9a4c"/><circle r="32" fill="#35ad57"/>
        <circle cx="-14" cy="-10" r="12" fill="#4fc26c"/><circle cx="6" cy="-18" r="9" fill="#4fc26c"/><circle cx="-22" cy="16" r="9" fill="#35ad57"/>
        <g fill="#ff5c5c"><circle cx="12" cy="4" r="3.500"/><circle cx="-8" cy="14" r="3.500"/><circle cx="22" cy="20" r="3.500"/></g></g></g>`).join('')}
    <g transform="translate(116 0)"><g class="night-only"><circle class="glow-soft" cy="128" r="36" fill="#ffe27a" opacity=".5"/><path d="M-8 136-30 232h60L8 136Z" fill="#fff3b0" opacity=".3"/></g>
      <path d="M0 228V136" stroke="#3b4a5a" stroke-width="5"/><path d="M-8 230h16" stroke="#3b4a5a" stroke-width="6" stroke-linecap="round"/>
      <path d="M-10 136h20l-4-18h-12Z" fill="#fff3c2" stroke="#3b4a5a" stroke-width="3" stroke-linejoin="round"/><path d="M-8 118h16l-8-8Z" fill="#3b4a5a"/></g>
    <g transform="translate(296 224)"><path d="M-26 0v-9M26 0v-9M-22-14v-14M22-14v-14" stroke="#6e4526" stroke-width="4"/><rect x="-30" y="-16" width="60" height="7" rx="2" fill="#c98a55"/>
      <rect x="-28" y="-30" width="56" height="5" rx="2" fill="#c98a55"/><rect x="-28" y="-23" width="56" height="5" rx="2" fill="#b9774a"/></g>
    <g transform="translate(84 282)"><ellipse rx="40" ry="11" fill="#3fa9d8"/><ellipse rx="40" ry="11" fill="none" stroke="#8fdc7a" stroke-width="3"/>
      <path d="M-26-2h12M-4 5h14" stroke="#bfe9ff" stroke-width="2" stroke-linecap="round"/><ellipse cx="12" cy="-2" rx="14" ry="3" fill="#2f95c4"/>
      <g transform="translate(12 -2)"><g class="float"><ellipse cy="-4" rx="11" ry="7" fill="#fff"/><path d="M-10-6-15-11-8-8Z" fill="#fff"/><circle cx="8" cy="-13" r="6" fill="#fff"/>
        <path d="M13-14h7l-7 3Z" fill="#ff9b3d"/><circle cx="9" cy="-15" r="1.300" fill="#2d2438"/><path d="M-5-5q5 4 10 0" stroke="#dcdcea" stroke-width="2" fill="none"/></g></g></g>
    ${[[132, 250, '#ff5c93'], [148, 268, '#fff'], [262, 262, '#ffd23f'], [340, 268, '#ff5c93'], [316, 288, '#fff'], [104, 254, '#ffd23f']].map(([x, y, c]) => `<g transform="translate(${x} ${y})">
      <path d="M0 0v12" stroke="#2c9a4c" stroke-width="2"/><path d="M0 8q-7-2-7-7 6 0 7 7Z" fill="#35ad57"/>
      <g fill="${c}"><circle cy="-5" r="4"/><circle cx="5" r="4"/><circle cy="5" r="4"/><circle cx="-5" r="4"/></g><circle r="3" fill="#ff8a3d"/></g>`).join('')}
    ${fireflies([[90, 210], [150, 190], [260, 200], [320, 170], [60, 236], [350, 232]])}`),
  forest: scene(`<rect y="-40" width="400" height="340" fill="#c6efd9"/><rect y="-40" width="400" height="80" fill="#b5e8cf"/>${nightSky(250)}${cloud(120, 40, 0.8)}
    ${[40, 100, 160, 220, 280, 340].map((x, i) => pine(x, 128 + (i % 2) * 8, 0.7, '#acdcc2')).join('')}
    ${[20, 78, 132, 190, 250, 308, 368].map((x, i) => pine(x, 150 + (i % 2) * 14, 1.1, '#7cc79a')).join('')}
    <rect y="178" width="400" height="34" fill="#fff" opacity=".3"/>
    <g class="day-only rays"><path d="M150-40h30L250 222h-40ZM236-40h18l70 262h-24Z" fill="#fffbe0" opacity=".35"/></g>
    <path d="M0 208q100-26 200 0t200-6v98H0Z" fill="#5fae5c"/><path d="M0 244q120-14 220 2t180-6v60H0Z" fill="#56a453"/>
    ${pine(62, 160, 1.5, '#2a7a4e')}${pine(344, 168, 1.35, '#23704a')}
    <g class="night-only" transform="translate(330 140)"><ellipse rx="11" ry="14" fill="#8a6a4a"/><ellipse cy="4" rx="7" ry="9" fill="#c9a882"/><path d="M-10-10-8-18-3-12ZM10-10l-2-8-5 6Z" fill="#8a6a4a"/>
      <g class="owl"><circle cx="-4.500" cy="-6" r="4.500" fill="#fff4c2"/><circle cx="4.500" cy="-6" r="4.500" fill="#fff4c2"/><circle cx="-4.500" cy="-6" r="2" fill="#2d2438"/><circle cx="4.500" cy="-6" r="2" fill="#2d2438"/></g>
      <path d="m-2-2 2 3 2-3Z" fill="#ff9b3d"/><path d="M-6 14h4m4 0h4" stroke="#ff9b3d" stroke-width="2" stroke-linecap="round"/><path d="M-16 15h32" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/></g>
    <g transform="translate(62 216)"><circle cx="-10" r="13" fill="#2f8a4a"/><circle cx="8" cy="-2" r="14" fill="#3a9a55"/><circle cx="0" cy="-10" r="10" fill="#3a9a55"/>
      <g fill="#e8394f">${[[-12, -4], [-4, 4], [6, -8], [12, 2], [-2, -14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600"/>`).join('')}</g></g>
    <g transform="translate(86 244)"><rect x="-34" y="-10" width="60" height="20" rx="10" fill="#9a6538"/><path d="M-26-4h40m-34 8h30" stroke="#7a4a2a" stroke-width="2"/>
      <ellipse cx="26" rx="8" ry="10" fill="#d9a56c"/><ellipse cx="26" rx="4" ry="5" fill="none" stroke="#a87444" stroke-width="1.500"/><path d="M-30-8q10-8 22-1Z" fill="#7cb36a"/></g>
    <path d="M166 300q46-40 22-78h28q48 36 22 78Z" fill="#d9b985"/><g fill="#c4a06a"><ellipse cx="196" cy="282" rx="4" ry="2.500"/><ellipse cx="212" cy="252" rx="3" ry="2"/></g>
    <g transform="translate(326 236)"><path d="M-20 12q4-6 6-2m26 2q-4-6-6-2" stroke="#9a6538" stroke-width="5" stroke-linecap="round"/><path d="M-16 10V-8h32v18Z" fill="#9a6538"/>
      <ellipse cy="-8" rx="16" ry="6" fill="#e0b47a"/><ellipse cy="-8" rx="10" ry="3.500" fill="none" stroke="#b9874e" stroke-width="1.500"/><ellipse cy="-8" rx="4" ry="1.500" fill="none" stroke="#b9874e" stroke-width="1.500"/>
      <path d="M-8 0v8m14-10v10" stroke="#7a4a2a" stroke-width="2"/></g>
    ${[[132, 272, 1], [148, 284, 0.7], [272, 262, 0.9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-5" width="10" height="16" rx="4" fill="#fff3d6"/><path d="M-17 3Q-14-17 0-17T17 3Z" fill="#e8394f"/><g fill="#fff"><circle cx="-7" cy="-4" r="3"/><circle cx="5" cy="-9" r="2.500"/><circle cx="9" cy="-2" r="2"/></g></g>`).join('')}
    <g transform="translate(300 280)"><path d="M-16 4q-2-18 14-18 14 0 16 14Z" fill="#7a5a3a"/><path d="M-14-4-18-8m8-2-3-6m9 3v-6m6 6 3-6m3 9 4-5m0 10 5-3" stroke="#5a3e26" stroke-width="2.500" stroke-linecap="round"/>
      <path d="M10-4q8 0 12 5-4 4-12 3Z" fill="#e8c9a0"/><circle cx="22" cy="1" r="2" fill="#2d2438"/><circle cx="14" cy="-1" r="1.300" fill="#2d2438"/><path d="M-10 4v3m14-3v3" stroke="#5a3e26" stroke-width="3" stroke-linecap="round"/></g>
    ${fern(66, 300, 1, 0)}${fern(346, 300, -1, 0.9)}
    ${fireflies([[84, 196], [140, 170], [270, 190], [318, 212], [200, 150], [356, 184]])}`),
  beach: scene(`<rect y="-40" width="400" height="340" fill="#a6e2ff"/><rect y="-40" width="400" height="80" fill="#90d6fb"/><rect y="118" width="400" height="34" fill="#c4ecff"/>${nightSky(200)}
    <g class="day-only"><circle class="sun" cx="316" cy="56" r="42" fill="#ffe680" opacity=".5"/><circle class="sun" cx="316" cy="56" r="30" fill="#ffd23f"/></g>${cloud(110, 54, 1)}${cloud(240, 104, 0.6)}${birds}
    <rect y="150" width="400" height="90" fill="#2fb4e6"/><rect y="150" width="400" height="16" fill="#2aa0d4"/><rect y="200" width="400" height="22" fill="#4cc3ef"/>
    <g transform="translate(352 150)"><path d="M-22 2q22-10 44 0Z" fill="#7a8a6a"/><path d="M-6 0-4-48h8L6 0Z" fill="#fff"/><path d="M-5.500-12h11M-5-28h10" stroke="#e8394f" stroke-width="7"/>
      <rect x="-7" y="-56" width="14" height="9" rx="2" fill="#ffd23f"/><path d="M-9-56h18l-9-8Z" fill="#e8394f"/>
      <g class="night-only"><path class="holo" d="M-4-52-70-66v26Z" fill="#fff3b0" opacity=".45"/><circle class="glow-soft" cy="-52" r="14" fill="#ffe27a" opacity=".6"/></g></g>
    <g transform="translate(112 150)"><g class="sail"><path d="M-14 0h28l-5 7h-18Z" fill="#c96a2a"/><path d="M0-2v-26" stroke="#5a3a22" stroke-width="2"/>
      <path d="M2-26 16-4H2Z" fill="#fff"/><path d="M-2-22-12-4h10Z" fill="#ff7a8a"/></g></g>
    <g class="day-only" fill="#fff">${[[60, 186], [180, 176], [270, 196], [340, 182], [120, 210]].map(([x, y], i) =>
      `<path class="twinkle" style="animation-delay:${i * 0.45}s" d="m${x} ${y - 4} 1.500 3 3 1-3 1-1.500 3-1.500-3-3-1 3-1Z"/>`).join('')}</g>
    <g class="night-only" stroke="#fff4c2" stroke-width="3" stroke-linecap="round">${[[310, 160, 20], [318, 172, 30], [306, 186, 24], [320, 200, 36], [312, 214, 28]].map(([x, y, w], i) =>
      `<path class="twinkle" style="animation-delay:${i * 0.4}s" d="M${x - w / 2} ${y}h${w}"/>`).join('')}</g>
    <g class="cloud" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M50 172q10-8 20 0t20 0M250 164q10-8 20 0t20 0M150 190q10-8 20 0t20 0M300 196q10-8 20 0t20 0"/></g>
    <path d="M0 220q100-18 200 0t200-4v84H0Z" fill="#ffe3a3"/><path d="M0 226q100-18 200 0t200-4v10q-100 4-200-2T0 236Z" fill="#f2cf86"/>
    <path d="M0 220q100-18 200 0t200-4" fill="none" stroke="#fff" stroke-width="6"/>
    <g fill="#fff">${Array.from({ length: 14 }, (_, i) => { const x = 14 + i * 29, y = 220 - 18 * Math.sin((x / 400) * Math.PI) + (i % 2) * 2; return `<circle cx="${x}" cy="${y.toFixed(1)}" r="${3 + (i % 3)}"/>`; }).join('')}</g>
    <g fill="#e8c27a">${[[40, 270], [150, 290], [250, 284], [360, 292], [210, 262]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.600"/>`).join('')}</g>
    <path d="M70 252Q60 180 84 108" fill="none" stroke="#b9774a" stroke-width="13" stroke-linecap="round"/>
    <path d="M70 252Q60 180 84 108" fill="none" stroke="#8a5a34" stroke-width="13" stroke-dasharray="2 9"/>
    <g fill="#7a4a2a"><circle cx="80" cy="114" r="6"/><circle cx="90" cy="116" r="6"/><circle cx="85" cy="122" r="5.500"/></g><g fill="#a8683a"><circle cx="78" cy="112" r="2"/><circle cx="88" cy="114" r="2"/></g>
    <g class="sway-b" style="animation-duration:4.4s"><g fill="#2fa95a"><path d="M84 108Q50 78 30 112 60 100 84 108Z"/><path d="M84 108Q66 62 36 66 66 78 84 108Z"/><path d="M84 108Q98 62 134 74 104 82 84 108Z"/><path d="M84 108Q122 92 136 130 112 106 84 108Z"/></g>
      <path d="M84 108Q56 90 34 110M84 108Q66 72 40 68M84 108Q100 72 130 74M84 108Q116 98 132 126" stroke="#46c06e" stroke-width="2" fill="none"/></g>
    <g transform="translate(76 274)"><path d="M-24 8h48l-4-18h-40Z" fill="#f2cf86"/><path d="M-18-10v-14h10v14M8-10v-14h10v14M-6-10v-22h12v22Z" fill="#f2cf86"/>
      <path d="M-18-24h3v-3h4v3h3M8-24h3v-3h4v3h3M-6-32h3v-3h6v3h3" fill="none" stroke="#e0b46a" stroke-width="2"/><path d="M-2 8v-8h4v8Z" fill="#d9a85a"/>
      <path d="M0-35v-12" stroke="#8a5a34" stroke-width="1.500"/><path d="M0-47 10-43 0-39Z" fill="#e8394f"/></g>
    <g transform="translate(300 0)"><path d="M0 178v80" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/>
      <path d="M-46 188Q-38 142 0 142t46 46q-23-12-46 0-23-12-46 0Z" fill="#ff5470"/><path d="M0 142q-22 14-24 40 12-4 24 6 12-10 24-6-2-26-24-40Z" fill="#fff"/><circle cy="140" r="4" fill="#8a5a34"/></g>
    <g transform="translate(322 268) skewX(-20)"><rect x="-26" y="-7" width="52" height="16" rx="2" fill="#39d0ff"/><path d="M-16-7v16M-6-7v16M4-7v16M14-7v16" stroke="#fff" stroke-width="4"/></g>
    <path transform="translate(126 280)" d="m0-13 4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1Z" fill="#ff8a3d"/><circle cx="126" cy="279" r="2" fill="#ffb066"/>
    <g transform="translate(262 286)"><path d="M-14 6Q-12-12 0-12T14 6Z" fill="#ffb3c6"/><path d="M0-12V6M-7-9-4 6M7-9 4 6" stroke="#e8798f" stroke-width="1.500"/></g>
    <g transform="translate(350 292) rotate(-30)"><path d="M0 0q-4-10 4-14 10 2 8 10Z" fill="#c9a8ff"/><path d="M4-14q-2 6 0 14" stroke="#a07ce0" stroke-width="1.500" fill="none"/></g>`),
  snow: scene(`<rect y="-40" width="400" height="340" fill="#bcd9f7"/><rect y="-40" width="400" height="80" fill="#a9cdf3"/>${nightSky(260)}
    <g class="night-only" transform="translate(0 46)"><g class="aurora"><path d="M-20 40q60-50 120-10t120-20 120 0 80-10v24q-60-8-110 10t-120 4T0 64Z" fill="#6dffb0" opacity=".6"/>
      <path d="M0 20q80-40 160 0t140-10 120 10v14q-60-10-120 2T140 30 0 36Z" fill="#b48cff" opacity=".5"/></g></g>
    ${cloud(96, 52, 0.9)}${cloud(282, 40, 0.7)}
    <path d="M-10 190 40 120l40 40 50-60 60 70 50-50 60 60 50-40 60 50Z" fill="#c9dcf3"/>
    <path d="M-10 214 92 88l72 90 60-74 100 100 40-34 46 60Z" fill="#8fb2dd"/><path d="M92 88 164 178H92ZM224 104 324 204H224ZM364 170 410 230H364Z" fill="#7a9fd0"/>
    <path d="m92 88 28 35-16-6-12 12-12-12-14 8ZM224 104l24 24-16-4-10 10-12-10-8 6Z" fill="#fff"/>
    <path d="M0 206q110-34 220 0t180-14v108H0Z" fill="#e8f2ff"/>
    <g transform="translate(292 128) scale(.9)"><path d="M-18 0v-20h32V0Z" fill="#a8683a"/><path d="M-18-6h32M-18-13h32" stroke="#8a5230" stroke-width="1.500"/>
      <path d="M-24-18-2-36 20-18Z" fill="#fff" stroke="#c9dcf3" stroke-width="2"/><rect x="6" y="-38" width="6" height="12" fill="#8a5230"/>
      <rect x="-12" y="-14" width="9" height="8" fill="#5a3a22"/><rect class="night-only" x="-12" y="-14" width="9" height="8" fill="#ffe27a"/>
      <path d="M-20-18v5l2-5m6 0v6l2-6m6 0v4l2-4m6 0v6l2-6" fill="#dff4ff" stroke="#bfe0ff" stroke-width="1"/>
      ${[0, 1.4, 2.8].map((d) => `<circle class="puff" style="animation-delay:${d}s" cx="9" cy="-42" r="4" fill="#fff"/>`).join('')}</g>
    <path d="M0 240q140-30 260 0t140-6v66H0Z" fill="#fff"/><path d="M0 240q140-30 260 0t140-6" fill="none" stroke="#dbe9fb" stroke-width="3"/>
    ${pine(62, 172, 1.2, '#2f7d6a', true)}${pine(108, 192, 0.7, '#3a8d77', true)}
    <g fill="#9ec4ee">${[[150, 276], [240, 290], [60, 288], [370, 262]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="2.500"/>`).join('')}</g>
    <g fill="#bfe0ff">${[[40, 262], [130, 250], [276, 256], [200, 292], [350, 284]].map(([x, y], i) =>
      `<path class="twinkle" style="animation-delay:${i * 0.5}s" d="M${x} ${y - 4}l1.500 3 3 1-3 1-1.500 3-1.500-3-3-1 3-1Z"/>`).join('')}</g>
    <g transform="translate(322 222)"><path d="M-12-14-34-30m4 4-6 0m4-4v-6M12-14l22-18m-4 4 7 0m-3-4v-7" stroke="#7a4a2a" stroke-width="3" stroke-linecap="round" fill="none"/>
      <g fill="#fff" stroke="#a9c3e6" stroke-width="2.500"><circle cy="24" r="26"/><circle cy="-12" r="18"/><circle cy="-40" r="13"/></g>
      <path d="M10 40q14-16 6-34M8-2q10-8 4-20" stroke="#dbe9fb" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M0-39 17-36 0-34Z" fill="#ff8a2a"/><g fill="#2d2438"><circle cx="-5" cy="-44" r="2"/><circle cx="5" cy="-44" r="2"/><circle cy="-14" r="2.500"/><circle cy="-4" r="2.500"/><circle cy="18" r="3"/></g>
      <path d="M-5-33q5 3 10 0" stroke="#2d2438" stroke-width="1.500" fill="none" stroke-linecap="round"/>
      <path d="M-14-29q14 8 28 0" fill="none" stroke="#e8394f" stroke-width="6" stroke-linecap="round"/><path d="M8-26l4 16" stroke="#e8394f" stroke-width="6" stroke-linecap="round"/><path d="M8-18h6" stroke="#fff" stroke-width="2"/>
      <rect x="-12" y="-56" width="24" height="5" rx="2" fill="#2d2438"/><rect x="-8" y="-72" width="16" height="17" rx="2" fill="#2d2438"/><rect x="-8" y="-60" width="16" height="4" fill="#e8394f"/></g>
    <g fill="#fff">${[[30, 0], [80, 2.4], [130, 1.1], [170, 3.6], [220, 0.6], [260, 2.9], [300, 1.7], [350, 4.2], [380, 0.3], [110, 5], [240, 4.6], [60, 3.2]].map(([x, d], i) =>
      `<circle class="snowfall" style="animation-delay:-${d}s;animation-duration:${6 + (i % 4)}s" cx="${x}" cy="-44" r="${2 + (i % 3) * 0.8}"/>`).join('')}</g>`),
  treehouse: scene(`<rect y="-40" width="400" height="340" fill="#c08a55"/>
    <g fill="#b77f4b">${[1, 3, 5, 7, 9].map((i) => `<rect x="${i * 40}" y="-40" width="40" height="262"/>`).join('')}</g>
    <path d="${Array.from({ length: 11 }, (_, i) => `M${i * 40} -40V222`).join('')}" stroke="#a06f40" stroke-width="3"/>
    <path d="M58 168q6-30-2-60M218 40q-4 40 4 90M304 160q-6 30 2 52" stroke="#a87444" stroke-width="1.500" fill="none"/>
    <g fill="#9a6538">${[[66, 186, 5, 3], [228, 70, 4, 6], [306, 196, 5, 3], [148, 140, 3, 5], [380, 90, 4, 6]].map(([x, y, rx, ry]) =>
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/><ellipse cx="${x}" cy="${y}" rx="${rx + 4}" ry="${ry + 4}" fill="none" stroke="#a06f40" stroke-width="1.500"/>`).join('')}</g>
    <g fill="#6e4526">${Array.from({ length: 10 }, (_, i) => `<circle cx="${i * 40 + 6}" cy="60" r="1.800"/><circle cx="${i * 40 + 34}" cy="200" r="1.800"/>`).join('')}</g>
    <circle cx="92" cy="106" r="46" fill="#9fe0ff"/><g class="day-only cloud" fill="#fff"><ellipse cx="78" cy="84" rx="13" ry="5"/><circle cx="74" cy="81" r="5"/></g>
    <g fill="#43a85c"><circle cx="62" cy="130" r="18"/><circle cx="88" cy="140" r="20"/><circle cx="120" cy="126" r="16"/></g><g fill="#5cc26e"><circle cx="58" cy="124" r="7"/><circle cx="86" cy="132" r="8"/></g>
    <g class="night-only"><circle cx="92" cy="106" r="46" fill="#25306a"/><circle cx="114" cy="82" r="11" fill="#fff4c2"/><circle cx="120" cy="78" r="10" fill="#25306a"/>
      ${[[66, 84], [78, 128], [118, 126], [100, 70]].map(([x, y], i) => `<circle class="twinkle" style="animation-delay:${i * 0.5}s" cx="${x}" cy="${y}" r="1.800" fill="#fff"/>`).join('')}</g>
    <g class="sway-r"><path d="M136 118q-26-8-58 4" stroke="#7a4a2a" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M100 116q-8-12 4-16 4 10-4 16Zm16 2q2-14 14-12-2 12-14 12Zm-30 4q-12-4-8-14 10 4 8 14Z" fill="#3f9a55"/>
      <g transform="translate(96 112)"><g class="day-only peek"><path d="M10 0q16-4 12-20-4-12-14-6 8 2 6 10t-8 10Z" fill="#a8582a"/>
        <ellipse cx="2" cy="-4" rx="8" ry="7" fill="#c96a2a"/><circle cx="-4" cy="-12" r="6" fill="#c96a2a"/><path d="m-7-17 1-6 4 4Z" fill="#c96a2a"/>
        <circle cx="-6" cy="-13" r="1.300" fill="#2d2438"/><circle cx="-9" cy="-10" r="1.200" fill="#6e3a1a"/><ellipse cx="0" cy="-3" rx="4" ry="4" fill="#f2c08a"/></g></g></g>
    <path d="M92 60v92M46 106h92" stroke="#7a4a2a" stroke-width="5"/><circle cx="92" cy="106" r="46" fill="none" stroke="#7a4a2a" stroke-width="9"/>
    <path d="M58 76a46 46 0 0 1 30-15" stroke="#a8744a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g transform="translate(54 166) rotate(-4)"><rect width="52" height="36" rx="2" fill="#f4e3bd"/><path d="M0 0h52v36H0" fill="none" stroke="#d9bf8a" stroke-width="2"/>
      <path d="M8 28q10-14 20-6t16-14" stroke="#c63a52" stroke-width="1.800" stroke-dasharray="3 3" fill="none"/><path d="m40 4 6 6m0-6-6 6" stroke="#c63a52" stroke-width="2.500"/>
      <path d="M6 10q6-4 10 2-4 4-10-2Z" fill="#7cc79a"/><circle cx="4" cy="3" r="2.500" fill="#ff5470"/><circle cx="48" cy="33" r="2.500" fill="#39d0ff"/></g>
    <g class="sway"><path d="M262-40v158" stroke="#c9a46a" stroke-width="3"/><path d="M284-40v158" stroke="#c9a46a" stroke-width="3"/>
      <path d="${[-14, 12, 38, 64, 90, 114].map((y) => `M262 ${y}h22`).join('')}" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/></g>
    <path d="M0 20q100 44 200 8t200 6" fill="none" stroke="#5a3a22" stroke-width="2"/>
    ${[[52, 38, '#ffd23f'], [104, 45, '#ff7ab6'], [156, 38, '#8fe3ff'], [250, 28, '#ffd23f'], [302, 39, '#ff7ab6'], [352, 41, '#8fe3ff']].map(([x, y, c]) => `<circle class="bulb" style="animation-delay:${(x % 3) * 0.4}s" cx="${x}" cy="${y}" r="6" fill="${c}"/>`).join('')}
    <g transform="translate(326 52)"><path d="M0-12v12" stroke="#5a3a22" stroke-width="1.500"/><rect x="-15" y="2" width="30" height="30" rx="3" fill="#ff9b5a"/>
      <path d="M-15 10h30M-15 20h30" stroke="#e8804a" stroke-width="1.500"/><path d="M-21 4 0-12 21 4Z" fill="#c63a52"/><circle cy="15" r="5.500" fill="#3b2a1a"/>
      <path d="M-6 25h12" stroke="#7a4a2a" stroke-width="3" stroke-linecap="round"/></g>
    <rect x="286" y="132" width="76" height="9" rx="3" fill="#7a4a2a"/><path d="m294 141 4 10m56-10-4 10" stroke="#6e4526" stroke-width="3"/>
    <rect x="296" y="106" width="20" height="26" rx="6" fill="#d8f3ff"/><g fill="#a8582a"><ellipse cx="302" cy="126" rx="4" ry="5"/><ellipse cx="310" cy="124" rx="4" ry="5"/><ellipse cx="305" cy="117" rx="4" ry="5"/></g>
    <g fill="#6e4526"><path d="M298 122q4-4 8 0M306 120q4-4 8 0M301 113q4-4 8 0"/></g><rect x="296" y="106" width="6" height="22" rx="3" fill="#fff" opacity=".5"/><rect x="298" y="101" width="16" height="7" fill="#ff7a8a"/>
    <path d="M326 132h24l-4-20h-16Z" fill="#e07a4a"/><path d="M338 112q-20-8-12-26 14 6 12 26 0-24 16-24 2 18-16 24Z" fill="#43a85c"/>
    <g fill="#3f9a55">${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 37}" cy="${-34 + (i % 3) * 7}" r="30"/>`).join('')}</g>
    <g fill="#55b866">${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 37 - 8}" cy="${-46 + (i % 3) * 7}" r="12"/>`).join('')}</g>
    ${[[140, 0], [206, 1.2], [356, 0.6]].map(([x, d]) => `<g class="sway" style="animation-delay:${d}s"><path d="M${x}-8q4 20-2 40" stroke="#2f8a4a" stroke-width="2" fill="none"/>
      <path d="M${x + 1} 6q10-2 10 6-8 2-10-6Zm-1 14q-10 0-10 6 8 2 10-6Z" fill="#43a85c"/></g>`).join('')}
    <rect y="222" width="400" height="78" fill="#8a5a34"/><path d="M0 222h400" stroke="#d9a56c" stroke-width="9"/>
    <path d="M0 250h400M0 278h400M70 228v22m90 0v28m90-56v28m80 0v28" stroke="#6e4526" stroke-width="2" fill="none"/>
    <g transform="translate(70 226)"><g class="night-only"><circle class="glow-soft" cy="-8" r="40" fill="#ffe27a" opacity=".5"/><circle cy="-10" r="20" fill="#fff3b0" opacity=".6"/></g>
      <path d="M0-30v-6m-6 0h12" stroke="#5a3a22" stroke-width="2.500" stroke-linecap="round"/><path d="M-11-22h22l-4-8h-14Z" fill="#5a3a22"/>
      <rect x="-9" y="-22" width="18" height="24" fill="#fff3c2" opacity=".85"/><path d="M-9-22v24M9-22v24" stroke="#5a3a22" stroke-width="3"/>
      <rect x="-3" y="-8" width="6" height="9" fill="#fff"/><g class="flame"><path d="M0-8q-5-4 0-10 5 6 0 10Z" fill="#ff9b3d"/></g>
      <rect x="-12" y="2" width="24" height="5" rx="2" fill="#5a3a22"/></g>
    <ellipse cx="200" cy="266" rx="130" ry="24" fill="#47a854"/><ellipse cx="200" cy="262" rx="130" ry="26" fill="#5fc664"/>
    <path d="M76 262h248M130 262l30-16M200 262l30-18M150 262l30 18M230 262l30 16" stroke="#3f9a55" stroke-width="3" fill="none"/>
    <g fill="#8a5a34">${[[96, 282], [118, 290], [304, 286]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="6"/><path d="M${x - 6} ${y - 3}q6-6 12 0Z" fill="#5a3a22"/>`).join('')}</g>`),
  underwater: scene(`<rect y="-40" width="400" height="340" fill="#1d79b4"/><rect y="-40" width="400" height="90" fill="#2a8ccb"/><rect y="-40" width="400" height="36" fill="#3a9fdc"/>
    <rect y="150" width="400" height="80" fill="#1a6ea6"/>
    <g class="rays"><path d="M40-40h50L60 222H0ZM170-40h40l30 262h-70ZM300-40h40l60 220v42h-40Z" fill="#fff" opacity=".1"/></g>
    <path d="M0 196q30-34 64-20 20-30 56-10 30-16 52 10 40-28 84-4 30-22 66 0 40-18 78 10v48H0Z" fill="#1a6596"/>
    <g class="swim" style="animation-delay:-6s"><g transform="translate(0 30) scale(-1 1)">${[[0, 0], [16, -8], [16, 8], [32, 0]].map(([x, y]) =>
      `<g transform="translate(${x} ${y})"><path d="M7 0 13-4v8Z" fill="#9fe0ff"/><ellipse rx="8" ry="4" fill="#9fe0ff"/><circle cx="-4" cy="-1" r="1.200" fill="#1b2a44"/></g>`).join('')}</g></g>
    ${fish(82, 92, 1, '#ff8a3d')}${fish(318, 66, 0.8, '#ffd23f')}${fish(296, 150, 0.6, '#ff7ab6')}    <g transform="translate(352 34)"><g class="jelly"><path d="M-14 0q0-18 14-18T14 0q-4 3-7 0-3 3-7 0-3 3-7 0-3 3-7 0Z" fill="#ffb3e6" opacity=".85"/>
      <path d="M-8 0q-3 10 1 20M0 2q3 10-1 22M8 0q3 10-1 18" stroke="#ffb3e6" stroke-width="2" fill="none" opacity=".8"/><ellipse cx="-5" cy="-10" rx="4" ry="2.500" fill="#fff" opacity=".7"/></g></g>
    <g fill="none" stroke="#bfe9ff" stroke-width="2.500">${[[56, 150, 7], [66, 126, 4], [340, 112, 6], [330, 140, 3], [122, 42, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <g fill="none" stroke="#bfe9ff" stroke-width="2">${[[40, 0, 5], [130, 1.6, 4], [252, 0.8, 6], [372, 2.4, 4], [306, 3.4, 5], [180, 4.2, 3]].map(([x, d, r]) =>
      `<circle class="bubble-up" style="animation-delay:${d}s" cx="${x}" cy="232" r="${r}"/>`).join('')}</g>
    <g class="night-only" fill="#8ffcff">${[[60, 40], [140, 90], [250, 20], [350, 160], [90, 180], [290, 110], [40, 120], [200, 60]].map(([x, y], i) =>
      `<circle class="twinkle" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="2.200"/>`).join('')}</g>
    <path d="M0 224q100-20 200 0t200-2v78H0Z" fill="#f1d79a"/><path d="M0 224q100-20 200 0t200-2" fill="none" stroke="#fff0c4" stroke-width="4"/>
    <path d="M20 250q14-6 28 0t28 0M300 292q14-6 28 0t28 0M30 286q12-5 24 0M330 240q12-5 24 0" stroke="#dcbc78" stroke-width="2.500" fill="none" stroke-linecap="round"/>
    <g fill="none" stroke-linecap="round">${[[56, 244, '#35ad6a', 'M0 0q-22-24 0-48t-4-52', 0], [80, 252, '#2e9a5e', 'M0 0q18-22 0-40t6-34', 0.8], [346, 246, '#35ad6a', 'M0 0q22-26 0-52t6-48', 1.6], [364, 250, '#2e9a5e', 'M0 0q-14-20 0-38', 0.4]].map(([x, y, c, d, delay]) =>
      `<g transform="translate(${x} ${y})"><g class="sway-b" style="animation-delay:${delay}s"><path d="${d}" stroke="${c}" stroke-width="10"/><path d="${d}" stroke="#5fd08a" stroke-width="3" opacity=".6"/></g></g>`).join('')}</g>
    <g transform="translate(110 232)"><path d="M-22 0q0-22 22-22T22 0Z" fill="#ffb066"/><path d="M-16-4q4-10 8-2t8-8 8 4 8-4M-12-12q6-6 10 0t10-4" stroke="#e8894a" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>
    <g transform="translate(286 236)"><path d="M0 0V-14" stroke="#b05ad0" stroke-width="4"/><path d="M0-14Q-26-24-22-46Q0-56 22-46 26-24 0-14Z" fill="#c77dff" opacity=".9"/>
      <path d="M0-14-14-44M0-14V-50M0-14l14-30M0-14-22-36M0-14l22-22" stroke="#9a4fd0" stroke-width="1.800" fill="none"/></g>
    <path d="M312 256v-40m0 20q-20 0-20-22m20 12q22 0 22-24" fill="none" stroke="#ff6b8a" stroke-width="11" stroke-linecap="round"/><g fill="#ff9db5"><circle cx="292" cy="214" r="5"/><circle cx="334" cy="212" r="5"/><circle cx="312" cy="216" r="5"/></g>
    <ellipse cx="200" cy="266" rx="126" ry="22" fill="#e87a98"/><ellipse cx="200" cy="262" rx="126" ry="24" fill="#ff9db5"/>
    <path d="M200 284 90 256M200 284l-60-40M200 284v-46M200 284l60-40M200 284l110-28" stroke="#e8798f" stroke-width="3" fill="none"/><circle cx="200" cy="276" r="5" fill="#fff" opacity=".9"/>
    <g transform="translate(70 284)"><ellipse cy="4" rx="12" ry="5" fill="#d1495b"/><g stroke="#ff7a8a" stroke-width="4" stroke-linecap="round" fill="none">
      <g class="sway-b"><path d="M-8 2q-6-10-2-18M-3 0q-2-12 2-20M3 0q4-12 0-20M8 2q6-10 2-18"/></g></g></g>
    <g transform="translate(314 278)"><path d="M-22 14v-20h44v20Z" fill="#a8582a"/><path d="M-22-6q0-16 22-16T22-6Z" fill="#c96a2a" transform="rotate(-24 -22 -6)"/>
      <path d="M-22 4h44M-4-6v20" stroke="#ffc533" stroke-width="4"/><g fill="#ffd23f"><circle cx="-12" cy="-8" r="5"/><circle cx="-2" cy="-10" r="5"/><circle cx="8" cy="-8" r="5"/></g>
      <path class="twinkle" d="m-2-20 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff"/></g>
    <path transform="translate(96 292) rotate(12)" d="m0-11 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#ff8a3d"/>
    <g transform="translate(276 294)"><path d="M-10 4Q-9-8 0-8T10 4Z" fill="#fff0e6"/><path d="M0-8V4M-5-6-3 4M5-6 3 4" stroke="#e8c4b0" stroke-width="1.500"/></g>
`),
  spaceroom: scene(`<rect y="-40" width="400" height="340" fill="#2d2660"/>
    <g fill="#332b6c"><rect x="162" y="30" width="84" height="140"/><rect y="-40" width="162" height="70"/><rect x="246" y="170" width="154" height="52"/></g>
    <rect y="178" width="400" height="16" fill="#3e3684"/><path d="M0 181h400" stroke="#5a52a0" stroke-width="2"/><path d="M96 178v16m110-16v16m110-16v16" stroke="#2a2458" stroke-width="5"/>
    <path d="M0 30h400M0 170h400M162-40v262M246-40v262" stroke="#3b3378" stroke-width="3" fill="none"/>
    <g fill="#5a52a0">${[162, 246].flatMap((x) => [30, 170].flatMap((y) => [[x - 8, y - 8], [x + 8, y - 8], [x - 8, y + 8], [x + 8, y + 8]]))
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200"/>`).join('')}</g>
    <g fill="#8fe3ff">${[20, 60, 210, 290, 330, 370].map((x, i) => `<rect class="blink" style="animation-delay:${i * 0.7}s;animation-duration:4s" x="${x - 8}" y="27" width="16" height="6" rx="3"/>`).join('')}</g>
    <circle cx="96" cy="104" r="52" fill="#0d0b26"/><g fill="#fff">${[[70, 80, 2], [118, 74, 1.5], [128, 124, 2], [74, 134, 1.5], [98, 66, 1.2], [60, 108, 1.2], [136, 98, 1.4]].map(([x, y, r], i) =>
      `<circle class="twinkle" style="animation-delay:${i * 0.35}s" cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
    <path class="shooting" d="M126 70l-16 9" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>
    <circle cx="96" cy="108" r="19" fill="#ff9b3d"/><path d="M80 100q16 4 32 0M78 110q18 5 36 0M82 120q14 3 28 0" stroke="#e07a2a" stroke-width="3" fill="none"/>
    <circle cx="90" cy="101" r="5" fill="#ffc07a"/><ellipse cx="96" cy="108" rx="34" ry="8" fill="none" stroke="#ffd36b" stroke-width="3" transform="rotate(-16 96 108)"/>
    <g transform="translate(96 84)"><g class="orbit"><circle r="5" fill="#d8dcf0"/><circle cx="-1.500" cy="1" r="1.300" fill="#aab4d8"/></g></g>
    <path d="M60 80a46 46 0 0 1 30-20" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".25"/>
    <circle cx="96" cy="104" r="52" fill="none" stroke="#aab4d8" stroke-width="9"/><circle cx="96" cy="104" r="57" fill="none" stroke="#7d86b8" stroke-width="2"/>
    <g fill="#7d86b8">${Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2;
      return `<circle cx="${(96 + 52 * Math.cos(a)).toFixed(1)}" cy="${(104 + 52 * Math.sin(a)).toFixed(1)}" r="2.200"/>`; }).join('')}</g>
    <rect x="282" y="76" width="74" height="86" rx="10" fill="#464a80" stroke="#aab4d8" stroke-width="4"/><rect x="292" y="86" width="54" height="32" rx="4" fill="#123a5c"/>
    <path d="M292 102h54M319 86v32" stroke="#39d0ff" stroke-width="1" opacity=".5"/><circle cx="319" cy="102" r="13" fill="none" stroke="#39d0ff" stroke-width="1.500"/><circle cx="319" cy="102" r="6" fill="none" stroke="#39d0ff" stroke-width="1"/>
    <g class="radar"><circle cx="319" cy="102" r="13" fill="none"/><path d="M319 102V89a13 13 0 0 1 11 6Z" fill="#39d0ff" opacity=".6"/></g>
    <circle class="blink" cx="326" cy="96" r="2" fill="#8ffcff"/><circle class="blink" style="animation-delay:.6s" cx="311" cy="108" r="1.800" fill="#8ffcff"/>
    <circle class="blink" cx="300" cy="136" r="6" fill="#ff5470"/><circle class="blink" style="animation-delay:.4s" cx="319" cy="136" r="6" fill="#ffd23f"/><circle class="blink" style="animation-delay:.8s" cx="338" cy="136" r="6" fill="#43c66b"/>
    <g fill="#2d2660"><circle cx="300" cy="152" r="4"/><circle cx="314" cy="152" r="4"/></g><path d="M300 152v-3M314 152l2-3" stroke="#aab4d8" stroke-width="2"/>
    <path d="M336 156l8-10" stroke="#aab4d8" stroke-width="3" stroke-linecap="round"/><circle cx="345" cy="145" r="3.500" fill="#ff5470"/>
    <g transform="translate(66 196)"><g class="float" style="animation-delay:-1.500s"><circle r="10" fill="#43c66b"/><path d="M-9-3q9 4 18 0M-8 5q8 3 16 0" stroke="#2e9a5e" stroke-width="2" fill="none"/><ellipse rx="16" ry="4" fill="none" stroke="#ffd23f" stroke-width="2" transform="rotate(20)"/></g></g>
    <g transform="translate(322 198) rotate(32)"><g class="float"><path d="M0-20q10 10 8 26H-8q-2-16 8-26Z" fill="#f4f4ff"/><path d="M0-20q6 6 7 12H-7q1-6 7-12Z" fill="#ff5470"/>
      <circle cy="-2" r="3.500" fill="#39d0ff" stroke="#aab4d8" stroke-width="1.500"/><path d="M-8 2-14 10h6ZM8 2l6 8H8Z" fill="#ff5470"/><path d="M-4 6q4 12 4 6 0 6 4-6Z" fill="#ffb03d"/></g></g>
    <rect y="222" width="400" height="78" fill="#585d86"/><path d="M0 222h400" stroke="#aab4d8" stroke-width="9"/>
    <path d="M0 262h400M60 228 30 300M150 228l-14 72M250 228l14 72M340 228l30 72" stroke="#464a70" stroke-width="2.500" fill="none"/>
    <g fill="#464a70">${[[45, 244], [120, 290], [290, 244], [360, 288]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.200"/>`).join('')}</g>
    <ellipse cx="200" cy="266" rx="130" ry="24" fill="#2a8ab8"/><ellipse class="holo" cx="200" cy="262" rx="130" ry="26" fill="#39d0ff" opacity=".85"/>
    <ellipse cx="200" cy="262" rx="100" ry="18" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="200" cy="262" rx="64" ry="11" fill="none" stroke="#bff4ff" stroke-width="2" stroke-dasharray="6 6"/>`),
  castle: scene(`<rect y="-40" width="400" height="340" fill="#bdb7d0"/>
    ${Array.from({ length: 26 }, (_, k) => { const row = k % 9, col = (k * 5 + row) % 8;
      return `<rect x="${col * 56 + (row % 2) * 28}" y="${-40 + row * 28}" width="56" height="28" fill="${k % 2 ? '#c8c2da' : '#b2abc7'}"/>`; }).join('')}
    <path d="${Array.from({ length: 9 }, (_, row) => `M0 ${-12 + row * 28}h400` + Array.from({ length: 8 }, (_, i) => `M${i * 56 + (row % 2) * 28} ${-40 + row * 28}v28`).join('')).join('')}" stroke="#a29bba" stroke-width="2.500" fill="none"/>
    <path d="M232 44l6 8-4 6 6 10M178 150l-5 7 3 5M360 100l-6 6 2 8" stroke="#8f88aa" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M30 4q170 60 340 0" stroke="#6e668c" stroke-width="2" fill="none"/>
    ${Array.from({ length: 10 }, (_, i) => { const t = (i + 0.5) / 10, x = 30 + 340 * t, y = 4 + 60 * t * (1 - t);
      return `<path d="M${(x - 9).toFixed(1)} ${y.toFixed(1)}h18l-9 15Z" fill="${['#c63a52', '#ffc533', '#4a7bd0'][i % 3]}"/>`; }).join('')}
    <g transform="translate(14 0)"><path d="M56 168V96q0-38 38-38t38 38v72Z" fill="#9fe0ff"/><path d="M62 164v-22l14-14 14 14v22Z" fill="#8892c4"/><path d="M98 164v-14l10-10 10 10v14Z" fill="#a0aad4"/>
      <g class="night-only"><path d="M56 168V96q0-38 38-38t38 38v72Z" fill="#25306a"/><circle cx="112" cy="88" r="10" fill="#fff4c2"/><circle cx="117" cy="84" r="9" fill="#25306a"/>
        ${[[72, 84], [80, 130], [116, 124], [96, 72]].map(([x, y], i) => `<circle class="twinkle" style="animation-delay:${i * 0.5}s" cx="${x}" cy="${y}" r="1.800" fill="#fff"/>`).join('')}</g>
      <path d="M62 168V96q0-32 32-32t32 32v72" fill="none" stroke="#ffc533" stroke-width="7" stroke-dasharray="12 12" opacity=".85"/>
      <path d="M62 168V96q0-32 32-32t32 32v72" fill="none" stroke="#c63a52" stroke-width="7" stroke-dasharray="12 12" stroke-dashoffset="12" opacity=".85"/>
      <path d="M56 168V96q0-38 38-38t38 38v72Z" fill="none" stroke="#6e668c" stroke-width="9"/><path d="M94 60v108M58 118h72" stroke="#6e668c" stroke-width="4"/>
      <rect x="48" y="168" width="92" height="8" rx="2" fill="#a29bba"/></g>
    <g transform="translate(108 198)"><path d="M-22-22 22 22M22-22-22 22" stroke="#c9cde0" stroke-width="4" stroke-linecap="round"/>
      <path d="M-26-26-20-20M26-26l-6 6M-26 26l6-6M26 26l-6-6" stroke="#ffc533" stroke-width="5" stroke-linecap="round"/>
      <path d="M-15-16h30v12q0 14-15 22-15-8-15-22Z" fill="#4a7bd0" stroke="#ffc533" stroke-width="3"/><path d="M0-16v34M-15-3h30" stroke="#ffc533" stroke-width="2.500"/></g>
    <path d="M286 58h60v92l-30-20-30 20Z" fill="#c63a52"/><path d="M286 58h8v84l-8 8Z" fill="#a82e44"/><path d="M290 66v76" stroke="#ffc533" stroke-width="2" stroke-dasharray="4 4"/>
    <path d="M280 58h72" stroke="#ffc533" stroke-width="7" stroke-linecap="round"/><circle cx="280" cy="58" r="5" fill="#e0a820"/><circle cx="352" cy="58" r="5" fill="#e0a820"/>
    <path d="m300 104-4-24 10 10 10-16 10 16 10-10-4 24Z" fill="#ffc533"/><g fill="#c63a52"><circle cx="306" cy="98" r="2"/><circle cx="316" cy="96" r="2"/><circle cx="326" cy="98" r="2"/></g>
    ${[[344, 0], [52, 0.3]].map(([x, d]) => `<g transform="translate(${x} 0)"><path d="M8 182H-8l3 24H5Z" fill="#6e4526"/><path d="M-10 182h20" stroke="#4a2e1a" stroke-width="3" stroke-linecap="round"/>
      <circle class="glow-soft" style="animation-delay:${d}s" cy="168" r="30" fill="#ffd23f" opacity=".18"/><circle class="night-only glow-soft" cy="168" r="44" fill="#ffd36b" opacity=".4"/>
      <g class="flame" style="animation-delay:${d}s"><path d="M0 182q-16-12 0-34 16 22 0 34Z" fill="#ff9b3d"/><path d="M0 180q-7-8 0-18 7 10 0 18Z" fill="#ffd23f"/></g></g>`).join('')}
    <g fill="#7cb36a">${[[40, 220, 16], [186, 221, 10], [312, 220, 14]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="5"/>`).join('')}</g>
    <rect y="222" width="400" height="78" fill="#8d87a6"/><path d="M0 222h400" stroke="#6e668c" stroke-width="9"/>
    <path d="M0 262h400M80 228v34m80 0v38m90-72v34m70 4v34" stroke="#76708f" stroke-width="2.500" fill="none"/>
    <ellipse cx="200" cy="266" rx="130" ry="24" fill="#962a3e"/><ellipse cx="200" cy="262" rx="130" ry="26" fill="#c63a52"/><ellipse cx="200" cy="262" rx="108" ry="19" fill="none" stroke="#ffc533" stroke-width="4"/>
    <g fill="#ffc533">${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, x = 200 + 90 * Math.cos(a), y = 262 + 15.5 * Math.sin(a);
      return `<path d="M${x.toFixed(1)} ${(y - 4).toFixed(1)}l4 4-4 4-4-4Z"/>`; }).join('')}</g>
    <path d="M70 256h-9m9 6h-10m10 6h-9M330 256h9m-9 6h10m-10 6h9" stroke="#ffc533" stroke-width="2.500" stroke-linecap="round"/>
    <g transform="translate(66 296)"><g class="night-only"><circle class="glow-soft" cy="-52" r="34" fill="#ffd36b" opacity=".4"/></g>
      <ellipse cy="0" rx="14" ry="4" fill="#c99a20"/><path d="M0 0v-36M-16-36q0 10 16 10t16-10" stroke="#ffc533" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${[-16, 0, 16].map((x) => `<rect x="${x - 3}" y="${x ? -48 : -52}" width="6" height="${x ? 12 : 16}" fill="#fff7e8"/><g class="flame"><path d="M${x} ${x ? -48 : -52}q-5-4 0-11 5 7 0 11Z" fill="#ff9b3d"/></g>`).join('')}</g>`),
};

// ---------- предметы для анимаций (те же координаты, что у питомца) ----------

const item = (id, x, y, size, cls) => `<g transform="translate(${x} ${y})"><g class="${cls}">
  <g transform="translate(${-size / 2} ${-size / 2})">${icon(id, size)}</g></g></g>`;
const dots = (cls, color, x, y) => [-16, -6, 7, 17].map((dx, i) =>
  `<circle class="${cls}" style="animation-delay:${i * 0.22}s" cx="${x + dx}" cy="${y}" r="${3 + (i % 2)}" fill="${color}"/>`).join('');

// Разовые анимации еды и питья (2.8 с): питомец держит еду лапками, откусывает, крошки, «Ах!» после питья.
const APPLE = 'M24 14c-6-4-17-2-17 11 0 10 7 18 12 18 2 0 3-1.500 5-1.500s3 1.500 5 1.500c5 0 12-8 12-18 0-13-11-15-17-11Z';
const GLASS = 'M-14-22h28l-3 40h-22Z';
const ah = (y) => `<text class="fx-ah" x="150" y="${y - 26}" text-anchor="middle" font-size="18" font-weight="800" fill="#3b2a4a" stroke="#fff" stroke-width="5" paint-order="stroke">Ах!</text>`;
export function eatFx(id, stage) {
  const y = mouthY(stage);
  const drip = `<path class="fx-dribble" d="M107 ${y + 6}q-3 5 0 7t0-7Z" fill="#39b5ff" stroke="#1f6fa8" stroke-width="1"/>`;
  return {
    // следы укусов появляются по очереди, они обрезаны по форме яблока
    apple: () => `<g transform="translate(100 ${y + 18})"><g class="fx-hold"><g transform="translate(-26 -26) scale(1.083)">
      <clipPath id="fx-apple"><path d="${APPLE}"/></clipPath>${icon('apple', 48)}
      <g clip-path="url(#fx-apple)" fill="#fff3d6" stroke="#3b2a4a" stroke-width="1.400">
        ${[[41, 21, 0.8], [42, 31, 1.4], [7, 26, 2]].map(([cx, cy, t]) => `<g class="fx-bitemark" style="--t:${t}s"><circle cx="${cx}" cy="${cy}" r="6.500"/>
          <circle cx="${cx + (cx > 24 ? -4 : 4)}" cy="${cy - 4}" r="2" fill="#f3e2b8" stroke="none"/></g>`).join('')}</g></g></g></g>`
      + dots('fx-crumb', '#ff8a8a', 100, y + 22),
    soup: () => `${item('soup', 100, 186, 76, 'fx-bowl')}<g transform="translate(100 ${y})"><g class="fx-spoon" style="--drop:${186 - y}px">
      <path d="M8 4 36 26" stroke="#aab4c4" stroke-width="6" stroke-linecap="round"/><ellipse cx="5" cy="2" rx="9" ry="7" fill="#ffd36b" stroke="#8892a6" stroke-width="2.500"/></g></g>`
      + dots('fx-crumb', '#ffd36b', 100, y + 16),
    // вода в стакане убывает тремя глотками
    water: () => `<g transform="translate(124 ${y + 14})"><g class="fx-sip">
      <clipPath id="fx-glass"><path d="${GLASS}"/></clipPath><path d="${GLASS}" fill="#e8f7ff"/>
      <g clip-path="url(#fx-glass)"><g class="fx-level"><rect x="-16" y="-12" width="32" height="32" fill="#39b5ff"/><rect x="2" y="-12" width="14" height="32" fill="#1f97e0"/>
        <path d="M-16-12h32" stroke="#fff" stroke-width="2"/></g></g>
      <path d="${GLASS}" fill="none" stroke="#3b2a4a" stroke-width="2.500" stroke-linejoin="round"/><path d="M-9-18l2 32" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".85"/></g></g>`
      + drip + ah(y),
    juice: () => `<path class="fx-straw" d="M146 ${y + 34}Q132 ${y - 6} 104 ${y + 6}" fill="none" stroke="#ff5470" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 5"/>`
      + item('juice', 150, y + 50, 58, 'fx-squeeze') + drip + ah(y),
  }[id]();
}

// Анимации, которые идут, пока длится развлечение.
export const PLAY_FX = {
  ball: item('ball', 196, 182, 42, 'fx-ball'),
  park: `<g transform="translate(44 70)"><g class="fx-butterfly"><g class="fx-flap" stroke="#3b2a4a" stroke-width="2">
    <ellipse cx="-9" cy="-4" rx="9" ry="11" fill="#ff7ab6"/><ellipse cx="9" cy="-4" rx="9" ry="11" fill="#ff7ab6"/>
    <ellipse cx="-6" cy="8" rx="6" ry="6" fill="#ffd23f"/><ellipse cx="6" cy="8" rx="6" ry="6" fill="#ffd23f"/></g>
    <path d="M0-8v18" stroke="#3b2a4a" stroke-width="4" stroke-linecap="round"/></g></g>`,
  forest: [[-24, 0, '#ff9b3d'], [24, 1.4, '#e8c33a'], [172, 0.7, '#43a85c'], [218, 2.2, '#ff7a3d']].map(([x, delay, color]) =>
    `<g transform="translate(${x} 0)"><g class="fx-leaf" style="animation-delay:${delay}s">
      <path d="M0-10C11-6 11 6 0 10-11 6-11-6 0-10Z" fill="${color}" stroke="#3b2a4a" stroke-width="1.500"/></g></g>`).join(''),
  beach: `<g transform="translate(6 196)"><g class="fx-crab" stroke="#3b2a4a" stroke-width="2" stroke-linejoin="round" fill="#ff5c4a">
    <path d="M-13 4-22 12M-9 8l-6 9M13 4l9 8M9 8l6 9M-12-5l-8-7M12-5l8-7" fill="none"/>
    <circle cx="-22" cy="-15" r="7"/><circle cx="22" cy="-15" r="7"/><ellipse rx="17" ry="11"/>
    <circle cx="-6" cy="-12" r="4" fill="#fff"/><circle cx="6" cy="-12" r="4" fill="#fff"/></g></g>
    <g class="fx-wave"><path d="M-60 206${'q8-7 16 0t16 0'.repeat(10)}V226H-60Z" fill="#6cc7ff" opacity=".8"/>
      <path d="M-60 206${'q8-7 16 0t16 0'.repeat(10)}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
    ${[[58, 0], [142, 0.6], [80, 1.2], [124, 1.8]].map(([x, d]) => `<g class="fx-splash" style="animation-delay:${d}s" fill="#bfe9ff" stroke="#fff" stroke-width="1">
      <circle cx="${x}" cy="204" r="3.500"/><circle cx="${x + 6}" cy="200" r="2.500"/><circle cx="${x - 5}" cy="199" r="2"/></g>`).join('')}`,
  snow: [-34, -4, 22, 52, 96, 140, 172, 198, 228].map((x, i) =>
    `<g transform="translate(${x} 0)"><g class="fx-leaf" style="animation-delay:${(i * 7 % 9) * 0.45}s">
      <circle r="${3 + (i % 3)}" fill="#fff" stroke="#8fb2dd" stroke-width="1"/></g></g>`).join('')
    + `<path d="M20 214h160M24 218h152" stroke="#a9c3e6" stroke-width="2" stroke-dasharray="6 5" opacity=".8"/>
    <g class="fx-sled" stroke="#3b2a4a" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round">
      <path d="M58 212h84q10 0 12-8" fill="none"/><path d="M64 212v-8M136 212v-8" fill="none"/>
      <rect x="56" y="196" width="88" height="9" rx="4" fill="#e8394f"/><path d="M62 199h76" stroke="#ff8ca0" stroke-width="2"/></g>`,
  kite: `<g class="fx-kite"><path d="M52 172Q0 130-6 78" fill="none" stroke="#3b2a4a" stroke-width="1.500"/>${item('kite', 0, 62, 60, '')}</g>`,
  cartoons: `<g transform="translate(176 150)"><path d="M6 46h50l6 12H0Z" fill="#a8683a"/><rect x="-6" y="-8" width="74" height="54" rx="8" fill="#3b2a4a"/>
    <rect class="fx-screen" width="62" height="38" rx="4" fill="#8fe3ff"/><circle class="fx-toon" cx="18" cy="24" r="9" fill="#ffd23f"/></g>
    <g class="fx-note" fill="#8b6bff"><circle cx="182" cy="124" r="5"/><path d="M185 124v-18l12 4v5l-9-3v12Z"/></g>`,
  blocks: `<g class="fx-tower">${[['#ff5470', -30, 180], ['#39b5ff', -6, 180], ['#ffc533', -18, 156], ['#43c66b', -18, 132]].map(([c, x, y], i) =>
    `<g class="fx-b${i}"><rect x="${x}" y="${y}" width="24" height="24" rx="4" fill="${c}" stroke="#3b2a4a" stroke-width="2.500"/>
      <rect x="${x + 3}" y="${y + 3}" width="18" height="5" rx="2" fill="#fff" opacity=".4"/></g>`).join('')}</g>`,
};

export const fxSvg = (content) => `<svg viewBox="0 0 200 220" aria-hidden="true">${content}</svg>`;
