// Живой слой движения питомца поверх CSS-анимаций.
// Плавный шум: ничего не повторяется. Пружины: голова, хвост и уши тянутся к цели с инерцией.
// Числа уходят в CSS-переменные на #pet; style.css применяет их через rotate/translate/scale,
// а эти свойства складываются с transform из анимаций (прыжок, еда, привычки работают как раньше).

// сумма синусов с несоизмеримыми частотами: плавно, в пределах [-1, 1], на практике без повторов
export const noise = (t, seed) =>
  0.5 * Math.sin(t + seed) + 0.3 * Math.sin(2.17 * t + 1.7 * seed) + 0.2 * Math.sin(3.73 * t + 2.3 * seed);

// пружина с затуханием: тянется к цели, чуть перелетает и успокаивается; push это внешний толчок (инерция)
export function spring(s, target, dt, k = 90, d = 12, push = 0) {
  s.v += (k * (target - s.x) - d * s.v + push) * dt;
  s.x += s.v * dt;
  return s.x;
}

export function animate(pet, scene, box) {
  const sp = () => ({ x: 0, v: 0 });
  const hr = sp(), hx = sp(), hy = sp(), tail = sp(), earL = sp(), earR = sp();
  const ears = { l: 0, r: 0, next: 0 };
  let t = 0, last = 0, phase = 0, deepAt = 15, prev = null;
  const num = (name) => parseFloat(pet.style.getPropertyValue(name)) || 0;
  const set = (name, v, unit) => pet.style.setProperty(name, v.toFixed(3) + unit);

  requestAnimationFrame(function frame(now) {
    requestAnimationFrame(frame);
    // после паузы (вкладка скрыта) не прыгаем: шаг не больше 1/20 с
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (dt <= 0) return;
    const has = (c) => scene.classList.contains(c);
    const sleep = has('dozing'), calm = sleep || has('lying'), thirsty = has('need-water'), sad = has('need-fun');
    const amp = calm ? 0.5 : 1;
    t += dt * (sleep ? 0.35 : 1);

    // дыхание: ритм и глубина плавают, раз в 20–40 с глубокий вдох; вдох чуть дольше выдоха
    const rate = (thirsty ? 1.3 : sleep ? 0.2 : has('night') ? 0.24 : 0.3) * (1 + 0.2 * noise(t * 0.13, 1));
    phase += dt * rate * Math.PI * 2;
    const u = (t - deepAt) / 3.5;
    if (u >= 1) deepAt = t + 20 + Math.random() * 20;
    const deep = u > 0 && u < 1 ? 1 + 1.6 * Math.sin(Math.PI * u) : 1;
    const b = (0.5 - 0.5 * Math.cos(phase + 0.35 * Math.sin(phase))) * (0.016 + 0.006 * noise(t * 0.21, 2)) * deep * (thirsty ? 0.6 : 1);

    // как двигают тело анимации (прыжок, ходьба): по этому считаем инерцию хвоста и ушей
    const hop = pet.querySelector('.hop');
    const y = hop ? new DOMMatrix(getComputedStyle(hop).transform).m42 : 0;
    const x = (new DOMMatrix(getComputedStyle(box).transform).m41) * (parseFloat(scene.style.getPropertyValue('--dir')) || 1);
    const vy = prev ? (y - prev.y) / dt : 0, vx = prev ? (x - prev.x) / dt : 0;
    prev = { x, y };

    // перенос веса; голова компенсирует наклон, следует за взглядом и приподнимается на вдохе
    const lean = noise(t * 0.23, 3) * 1.6 * amp;
    const lx = num('--lx'), ly = num('--ly');
    spring(hr, -lean * 0.85 + lx * 1.8 + noise(t * 0.37, 4) * 1.8 * amp, dt, 60, 10);
    spring(hx, lx * 1.3, dt, 60, 10);
    spring(hy, ly * 0.8 - b * 70 + (sleep ? 3 : sad ? 2 : 0), dt, 60, 10);

    // хвост мягкий: блуждает и отстаёт от тела
    spring(tail, noise(t * 0.31, 5) * 9 * amp + (sad ? 8 : 0), dt, 40, 5, -vy * 6 - vx * 4);

    // уши сами поворачиваются «на звук» и пружинят при прыжке
    if (t > ears.next) {
      const pick = () => (Math.random() < 0.4 ? 0 : Math.random() * 14 - 8);
      if (Math.random() < 0.6) ears.l = pick(); else ears.r = pick();
      ears.next = t + 1.5 + Math.random() * 4;
    }
    spring(earL, ears.l * amp, dt, 150, 14, vy * 5);
    spring(earR, ears.r * amp, dt, 150, 14, vy * 5);

    set('--lean', lean, 'deg');
    set('--shift', noise(t * 0.19, 7) * 2 * amp, 'px');
    set('--bsx', 1 + b * 0.7, '');
    set('--bsy', 1 + b * 0.5, '');
    set('--hrot', hr.x, 'deg');
    set('--hx', hx.x, 'px');
    set('--hy', hy.x, 'px');
    set('--trot', tail.x, 'deg');
    set('--earl', earL.x, 'deg');
    set('--earr', earR.x, 'deg');
  });
}
