// Правила игры без интерфейса. На этапе 2 этот же файл будет работать на сервере.

export const DECAY_PER_HOUR = { hunger: 4, thirst: 5, happiness: 3 };

export const TASKS = [
  { id: 'squats', name: '10 приседаний', reward: 10, xp: 2 },
  { id: 'pushups', name: '10 отжиманий', reward: 15, xp: 3 },
  { id: 'steps', name: '5000 шагов', reward: 30, xp: 5 },
  { id: 'plank', name: 'Планка 30 секунд', reward: 10, xp: 2 },
  { id: 'warmup', name: 'Зарядка 5 минут', reward: 15, xp: 3 },
  // ask: задание засчитывается только с записью, это вопрос во всплывающем окне.
  { id: 'hard', name: 'Сложное дело', reward: 20, xp: 4, ask: 'Какое сложное дело ты сделал?' },
  { id: 'read', name: 'Почитать 10 страниц', reward: 15, xp: 3, ask: 'Что читал и что запомнил?' },
  { id: 'learn', name: 'Узнать что-то новое', reward: 15, xp: 3, ask: 'Что нового ты узнал?' },
];

// Задача, которую записывают заранее и выполняют на следующий день.
export const PLAN_REWARD = 25;
export const PLAN_XP = 5;
export const MIN_NOTE = 3;

// Еда и напитки действуют сразу. Развлечения идут настоящее время (minutes),
// счастье начисляется в конце. Занятия из одного места (place) можно совмещать.
// walk: это место, куда идут гулять; за одну прогулку оно только одно.
export const SHOP = [
  { id: 'apple', name: 'Яблоко', price: 3, add: { hunger: 20 } },
  { id: 'soup', name: 'Суп', price: 8, add: { hunger: 50 } },
  { id: 'water', name: 'Вода', price: 3, add: { thirst: 35 } },
  { id: 'juice', name: 'Сок', price: 6, add: { thirst: 45, happiness: 5 } },
  { id: 'park', name: 'Парк', price: 12, add: { happiness: 40 }, place: 'out', minutes: 60, walk: true },
  { id: 'forest', name: 'Лес', price: 15, add: { happiness: 45 }, place: 'out', minutes: 75, walk: true },
  { id: 'beach', name: 'Пляж', price: 18, add: { happiness: 50 }, place: 'out', minutes: 90, walk: true },
  { id: 'snow', name: 'Снежная горка', price: 20, add: { happiness: 55 }, place: 'out', minutes: 60, walk: true },
  { id: 'ball', name: 'Мяч', price: 8, add: { happiness: 20 }, place: 'out', minutes: 30 },
  { id: 'kite', name: 'Воздушный змей', price: 10, add: { happiness: 30 }, place: 'out', minutes: 45 },
  { id: 'cartoons', name: 'Мультики', price: 6, add: { happiness: 20 }, place: 'home', minutes: 30 },
  { id: 'blocks', name: 'Конструктор', price: 9, add: { happiness: 30 }, place: 'home', minutes: 45 },
];
export const COMBO_BONUS = 5; // парк, мяч и змей вместе дают ровно 100

export const itemOf = (id) => SHOP.find((i) => i.id === id);

// Сколько счастья даст занятие из этих развлечений.
export const activityReward = (ids) =>
  ids.reduce((sum, id) => sum + itemOf(id).add.happiness, 0) + COMBO_BONUS * (ids.length - 1);

// Комнаты: покупаются один раз, комната общая для всех питомцев.
export const ROOMS = [
  { id: 'room', name: 'Уютная комната', price: 0 },
  { id: 'treehouse', name: 'Домик на дереве', price: 150 },
  { id: 'underwater', name: 'Подводный мир', price: 300 },
  { id: 'spaceroom', name: 'Космическая комната', price: 400 },
  { id: 'castle', name: 'Замок', price: 600 },
];

// Одежда: покупается один раз, гардероб общий, наряд у каждого питомца свой.
// slot: куда надевается; на каждое место одна вещь.
export const CLOTHES = [
  { id: 'cap', slot: 'head', name: 'Кепка', price: 60 },
  { id: 'beanie', slot: 'head', name: 'Зимняя шапка', price: 90 },
  { id: 'wreath', slot: 'head', name: 'Венок', price: 120 },
  { id: 'crown', slot: 'head', name: 'Корона', price: 500 },
  { id: 'glasses', slot: 'face', name: 'Круглые очки', price: 70 },
  { id: 'shades', slot: 'face', name: 'Тёмные очки', price: 120 },
  { id: 'bowtie', slot: 'neck', name: 'Бабочка', price: 60 },
  { id: 'scarf', slot: 'neck', name: 'Шарф', price: 80 },
  { id: 'medal', slot: 'neck', name: 'Медаль', price: 150 },
  { id: 'pirate', slot: 'costume', name: 'Пират', price: 200 },
  { id: 'hero', slot: 'costume', name: 'Супергерой', price: 300 },
  { id: 'astronaut', slot: 'costume', name: 'Космонавт', price: 450 },
];

// За день можно набрать не больше 30 опыта, поэтому яйцо (70) не вылупится раньше 3-го дня.
export const STAGES = [
  { xp: 0, name: 'Яйцо' },
  { xp: 70, name: 'Малыш' },
  { xp: 250, name: 'Подросток' },
  { xp: 700, name: 'Взрослый' },
];

// Опыт у каждого питомца свой, шкалы пока общие.
export const PETS = [
  { id: 'cat', name: 'Кот', price: 150,
    about: 'Мурлыка, который любит тепло и порядок. Кошки спят по 12–16 часов в сутки и постоянно умываются.' },
  { id: 'dog', name: 'Пёс', price: 150,
    about: 'Верный друг, всегда рад прогулке. Нюх у собак в тысячи раз острее человеческого.' },
  { id: 'bunny', name: 'Заяц', price: 150,
    about: 'Прыгучий и осторожный. Длинные уши помогают зайцу слышать опасность и остывать в жару.' },
  { id: 'hamster', name: 'Хомяк', price: 150,
    about: 'Маленький запасливый грызун. Переносит еду в защёчных мешках и бодрствует в основном ночью.' },
  { id: 'fox', name: 'Лис', price: 300,
    about: 'Хитрый и ловкий. Лиса слышит мышь даже под снегом, а пушистым хвостом укрывается в холод.' },
  { id: 'penguin', name: 'Пингвин', price: 400,
    about: 'Птица, которая не летает, зато отлично плавает и ныряет. Пингвины держатся большими стаями.' },
  { id: 'panda', name: 'Панда', price: 500,
    about: 'Спокойный чёрно-белый медведь. Ест почти один бамбук и тратит на еду большую часть дня.' },
  { id: 'dragon', name: 'Дракон', price: 600,
    about: 'Сказочное существо: в природе его нет. Говорят, дракон растёт у того, кто не бросает начатое.' },
];
// Из этих игрок берёт первого питомца бесплатно.
export const STARTERS = ['cat', 'dog', 'bunny', 'hamster'];

const clamp = (n) => Math.max(0, Math.min(100, n));

// ponytail: день считается по часам устройства; на сервере нужен часовой пояс игрока.
export const day = (now) => new Date(now).toLocaleDateString('sv');

export const newState = (now) => ({
  coins: 20, pet: 'cat', pets: { cat: 0 }, hunger: 80, thirst: 80, happiness: 80, updatedAt: now, done: {}, notes: {}, plans: {}, activity: null, wardrobe: [], outfits: {}, rooms: ['room'], room: 'room', names: {}, coats: {}, started: false, guided: false, remind: false, shared: null,
});

// Что уходит на сервер для напоминаний: без записей к заданиям и планов, их видит только игрок.
export const forServer = ({ pet, names, hunger, thirst, happiness, updatedAt, activity, done, started, remind }) =>
  ({ pet, names, hunger, thirst, happiness, updatedAt, activity, done, started, remind });

// Старое сохранение: опыт тогда считался вместе с монетами, поэтому рост начинается заново.
export function restore(saved, now) {
  const { xp, ...rest } = saved;
  // у кого уже есть сохранение, тот первого питомца не выбирает
  return { ...newState(now), started: true, ...rest };
}

// Из двух сохранений (телефон и облако Telegram) берётся более позднее.
export function newer(a, b) {
  const time = (s) => s?.savedAt ?? s?.updatedAt ?? 0;
  return time(b) > time(a) ? b : a;
}

export const xpOf = (state) => state.pets[state.pet];

function decay(state, now) {
  const hours = Math.max(0, now - state.updatedAt) / 3_600_000;
  const next = { ...state, updatedAt: Math.max(now, state.updatedAt) };
  for (const [stat, rate] of Object.entries(DECAY_PER_HOUR)) next[stat] = clamp(state[stat] - rate * hours);
  return next;
}

export function tick(state, now) {
  const { activity } = state;
  if (!activity || now < activity.endsAt) return decay(state, now);
  const s = decay(state, activity.endsAt);
  s.happiness = clamp(s.happiness + activityReward(activity.ids));
  s.activity = null;
  return decay(s, now);
}

export const isDone = (state, taskId, now) => state.done[taskId] === day(now);

const earn = (state, id, coins, xp, now) => {
  const s = tick(state, now);
  return {
    ...s,
    coins: s.coins + coins,
    pets: { ...s.pets, [s.pet]: xpOf(s) + xp },
    done: { ...s.done, [id]: day(now) },
  };
};

const clean = (text) => String(text ?? '').trim().slice(0, 200);

// Все действия возвращают новое состояние или null, если действие запрещено.
export function doTask(state, taskId, now, note) {
  const task = TASKS.find((t) => t.id === taskId);
  if (!task || isDone(state, taskId, now)) return null;
  const text = clean(note);
  if (task.ask && text.length < MIN_NOTE) return null;
  const s = earn(state, taskId, task.reward, task.xp, now);
  return task.ask ? { ...s, notes: { ...s.notes, [taskId]: text } } : s;
}

export function tomorrow(now) {
  const date = new Date(now);
  date.setDate(date.getDate() + 1);
  return day(date.getTime());
}

// Записать (или переписать) задачу на завтра. Прошедшие планы удаляются.
export function planTask(state, note, now) {
  const text = clean(note);
  if (text.length < MIN_NOTE) return null;
  const today = state.plans[day(now)];
  return { ...state, plans: { ...(today && { [day(now)]: today }), [tomorrow(now)]: text } };
}

export function donePlan(state, now) {
  if (!state.plans[day(now)] || isDone(state, 'plan', now)) return null;
  return earn(state, 'plan', PLAN_REWARD, PLAN_XP, now);
}

// Почему покупка сейчас невозможна: 'coins', 'place', 'walk', 'already' или null (можно).
export function blocked(state, itemId, now) {
  const item = itemOf(itemId);
  const { activity } = tick(state, now);
  if (item.minutes && activity) {
    if (activity.ids.includes(itemId)) return 'already';
    if (activity.place !== item.place) return 'place';
    if (item.walk && activity.ids.some((id) => itemOf(id).walk)) return 'walk';
  }
  return state.coins < item.price ? 'coins' : null;
}

export function buy(state, itemId, now) {
  const item = itemOf(itemId);
  if (!item || blocked(state, itemId, now)) return null;
  const s = tick(state, now);
  s.coins -= item.price;
  if (item.minutes) {
    s.activity = {
      place: item.place,
      ids: [...(s.activity?.ids ?? []), itemId],
      endsAt: Math.max(s.activity?.endsAt ?? 0, now + item.minutes * 60_000),
    };
  } else {
    for (const [stat, value] of Object.entries(item.add)) s[stat] = clamp(s[stat] + value);
  }
  return s;
}

// Какой фон показать: место прогулки, парк для мяча и змея без места, иначе комната.
export function sceneOf(state) {
  const { activity } = state;
  if (activity?.place !== 'out') return state.room;
  return activity.ids.find((id) => itemOf(id).walk) ?? 'park';
}

// Поставить свою комнату или купить новую.
export function chooseRoom(state, roomId) {
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room || state.room === roomId) return null;
  if (state.rooms.includes(roomId)) return { ...state, room: roomId };
  if (state.coins < room.price) return null;
  return { ...state, coins: state.coins - room.price, room: roomId, rooms: [...state.rooms, roomId] };
}

// Окрасы бесплатные. Первый в списке тот, с которым питомец появляется.
const coatList = (...pairs) => pairs.map(([id, name]) => ({ id, name }));
export const COATS = {
  cat: coatList(['ginger', 'Рыжий'], ['gray', 'Серый'], ['black', 'Чёрный']),
  dog: coatList(['brown', 'Коричневый'], ['white', 'Белый'], ['black', 'Чёрный']),
  bunny: coatList(['lilac', 'Сиреневый'], ['white', 'Белый'], ['brown', 'Коричневый']),
  dragon: coatList(['green', 'Зелёный'], ['red', 'Красный'], ['blue', 'Синий']),
  hamster: coatList(['golden', 'Золотистый'], ['white', 'Белый'], ['gray', 'Серый']),
  fox: coatList(['orange', 'Рыжий'], ['white', 'Белый'], ['silver', 'Серебристый']),
  penguin: coatList(['blue', 'Синий'], ['graphite', 'Графитовый'], ['pink', 'Розовый']),
  panda: coatList(['classic', 'Чёрно-белый'], ['red', 'Рыжий'], ['brown', 'Бурый']),
};
export const coatOf = (state, petId = state.pet) => state.coats[petId] ?? COATS[petId][0].id;

export function setCoat(state, coatId) {
  if (!COATS[state.pet].some((c) => c.id === coatId) || coatOf(state) === coatId) return null;
  return { ...state, coats: { ...state.coats, [state.pet]: coatId } };
}

export const NAME_MAX = 12;
export const nameOf = (state, petId = state.pet) => state.names[petId] ?? PETS.find((p) => p.id === petId).name;

// Дать имя текущему питомцу.
export function renamePet(state, name) {
  // [...text] режет по символам, чтобы не разорвать эмодзи пополам
  const text = [...String(name ?? '').trim().replace(/\s+/g, ' ')].slice(0, NAME_MAX).join('').trim();
  return text ? { ...state, names: { ...state.names, [state.pet]: text } } : null;
}

// Первый питомец: один раз и только из STARTERS.
export function chooseStarter(state, petId, now) {
  if (state.started || !STARTERS.includes(petId)) return null;
  return { ...state, started: true, pet: petId, pets: { [petId]: 0 }, updatedAt: now };
}

// Выбрать своего питомца или открыть нового за монеты.
export function choosePet(state, petId) {
  const pet = PETS.find((p) => p.id === petId);
  if (!pet || state.pet === petId) return null;
  if (petId in state.pets) return { ...state, pet: petId };
  if (state.coins < pet.price) return null;
  return { ...state, coins: state.coins - pet.price, pet: petId, pets: { ...state.pets, [petId]: 0 } };
}

export const outfitOf = (state, petId = state.pet) => state.outfits[petId] ?? {};

// Надеть вещь из гардероба на текущего питомца или снять, если уже надета.
export function toggleWear(state, clothId) {
  const cloth = CLOTHES.find((c) => c.id === clothId);
  if (!cloth || !state.wardrobe.includes(clothId)) return null;
  const outfit = { ...outfitOf(state) };
  if (outfit[cloth.slot] === clothId) delete outfit[cloth.slot];
  else outfit[cloth.slot] = clothId;
  return { ...state, outfits: { ...state.outfits, [state.pet]: outfit } };
}

// Купить вещь и сразу надеть.
export function buyClothing(state, clothId) {
  const cloth = CLOTHES.find((c) => c.id === clothId);
  if (!cloth || state.wardrobe.includes(clothId) || state.coins < cloth.price) return null;
  return toggleWear({ ...state, coins: state.coins - cloth.price, wardrobe: [...state.wardrobe, clothId] }, clothId);
}

export const stageOf = (xp) => STAGES.findLast((s) => xp >= s.xp);

// ---------- совместный питомец ----------
// Живёт на сервере. Монеты у каждого хозяина свои, а опыт и шкалы общие.
// Действия обоих применяются по тем же правилам, что у обычного питомца.
export const SHARED_MAX = 2;
const PET_FIELDS = ['hunger', 'thirst', 'happiness', 'updatedAt', 'activity'];
const petPart = (s) => Object.fromEntries(PET_FIELDS.map((k) => [k, s[k]]));

export const newShared = (id, kind, coat, member, now) => ({
  id, kind, coat, name: null, xp: 0, hunger: 80, thirst: 80, happiness: 80, updatedAt: now, activity: null,
  members: [{ ...member, done: {} }],
});

export function joinShared(sh, member) {
  if (sh.members.some((m) => m.id === member.id)) return sh;
  if (sh.members.length >= SHARED_MAX) return null;
  return { ...sh, members: [...sh.members, { ...member, done: {} }] };
}

// op: { type: 'task', id } | { type: 'buy', id } | { type: 'name', name }. today: день по часам хозяина.
export function applyShared(sh, op, memberId, now, today = day(now)) {
  const me = sh.members.find((m) => m.id === memberId);
  if (!me) return null;
  const s = tick(petPart(sh), now);
  if (op?.type === 'task') {
    const xp = op.id === 'plan' ? PLAN_XP : TASKS.find((t) => t.id === op.id)?.xp;
    if (!xp || me.done[op.id] === today) return null;
    const done = Object.fromEntries(Object.entries(me.done).filter(([, d]) => d === today));
    return { ...sh, ...s, xp: sh.xp + xp,
      members: sh.members.map((m) => (m === me ? { ...m, done: { ...done, [op.id]: today } } : m)) };
  }
  if (op?.type === 'buy') {
    const item = itemOf(op.id);
    const next = item ? buy({ ...s, coins: item.price }, op.id, now) : null;
    return next && { ...sh, ...petPart(next) };
  }
  if (op?.type === 'name') {
    const next = renamePet({ pet: sh.kind, names: {} }, op.name);
    return next && { ...sh, name: next.names[sh.kind] };
  }
  return null;
}

// Сколько заданий каждый хозяин сделал сегодня.
export const todayCount = (member, today) => Object.values(member.done).filter((d) => d === today).length;

// Игра показывает общего питомца как обычного: подставляет его опыт, шкалы, вид, окрас и имя.
export const sharedView = (state, sh) => ({
  ...state, ...petPart(sh), pet: sh.kind,
  pets: { ...state.pets, [sh.kind]: sh.xp },
  names: { ...state.names, [sh.kind]: sh.name ?? PETS.find((p) => p.id === sh.kind).name },
  coats: { ...state.coats, [sh.kind]: sh.coat },
});

// Из результата действия над общим питомцем игроку остаётся только своё: монеты, задания, одежда...
export const personal = (state, next) => ({
  ...next, ...petPart(state), pet: state.pet, pets: state.pets, names: state.names, coats: state.coats,
});

