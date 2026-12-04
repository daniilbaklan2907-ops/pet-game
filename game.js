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
export const SHOP = [
  { id: 'apple', name: 'Яблоко', price: 3, add: { hunger: 20 } },
  { id: 'soup', name: 'Суп', price: 8, add: { hunger: 50 } },
  { id: 'water', name: 'Вода', price: 3, add: { thirst: 35 } },
  { id: 'juice', name: 'Сок', price: 6, add: { thirst: 45, happiness: 5 } },
  { id: 'ball', name: 'Мяч', price: 8, add: { happiness: 20 }, place: 'out', minutes: 30 },
  { id: 'park', name: 'Парк', price: 12, add: { happiness: 40 }, place: 'out', minutes: 60 },
  { id: 'kite', name: 'Воздушный змей', price: 10, add: { happiness: 30 }, place: 'out', minutes: 45 },
  { id: 'cartoons', name: 'Мультики', price: 6, add: { happiness: 20 }, place: 'home', minutes: 30 },
  { id: 'blocks', name: 'Конструктор', price: 9, add: { happiness: 30 }, place: 'home', minutes: 45 },
];
export const COMBO_BONUS = 5; // все три уличных вместе дают ровно 100

export const itemOf = (id) => SHOP.find((i) => i.id === id);

// Сколько счастья даст занятие из этих развлечений.
export const activityReward = (ids) =>
  ids.reduce((sum, id) => sum + itemOf(id).add.happiness, 0) + COMBO_BONUS * (ids.length - 1);

// За день можно набрать не больше 30 опыта, поэтому яйцо (70) не вылупится раньше 3-го дня.
export const STAGES = [
  { xp: 0, name: 'Яйцо' },
  { xp: 70, name: 'Малыш' },
  { xp: 250, name: 'Подросток' },
  { xp: 700, name: 'Взрослый' },
];

// Опыт у каждого питомца свой, шкалы пока общие.
export const PETS = [
  { id: 'cat', name: 'Кот', price: 0 },
  { id: 'dog', name: 'Пёс', price: 150 },
  { id: 'bunny', name: 'Заяц', price: 300 },
  { id: 'dragon', name: 'Дракон', price: 600 },
];

const clamp = (n) => Math.max(0, Math.min(100, n));

// ponytail: день считается по часам устройства; на сервере нужен часовой пояс игрока.
export const day = (now) => new Date(now).toLocaleDateString('sv');

export const newState = (now) => ({
  coins: 20, pet: 'cat', pets: { cat: 0 }, hunger: 80, thirst: 80, happiness: 80, updatedAt: now, done: {}, notes: {}, plans: {}, activity: null,
});

// Старое сохранение: опыт тогда считался вместе с монетами, поэтому рост начинается заново.
export function restore(saved, now) {
  const { xp, ...rest } = saved;
  return { ...newState(now), ...rest };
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

// Почему покупка сейчас невозможна: 'coins', 'place', 'already' или null (можно).
export function blocked(state, itemId, now) {
  const item = itemOf(itemId);
  const { activity } = tick(state, now);
  if (item.minutes && activity) {
    if (activity.ids.includes(itemId)) return 'already';
    if (activity.place !== item.place) return 'place';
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

// Выбрать своего питомца или открыть нового за монеты.
export function choosePet(state, petId) {
  const pet = PETS.find((p) => p.id === petId);
  if (!pet || state.pet === petId) return null;
  if (petId in state.pets) return { ...state, pet: petId };
  if (state.coins < pet.price) return null;
  return { ...state, coins: state.coins - pet.price, pet: petId, pets: { ...state.pets, [petId]: 0 } };
}

export const stageOf = (xp) => STAGES.findLast((s) => xp >= s.xp);
