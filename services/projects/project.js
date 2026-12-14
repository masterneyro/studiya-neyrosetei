const packs = {
  family: {
    title: "Семейный архив к юбилею",
    lead: "Соберите фотографии нескольких поколений в альбом. Для праздничного вечера добавьте короткий фильм, а для семейного архива сохраните восстановленные кадры отдельно",
    brief: "Напишите, сколько снимков уже собрано. Если часть фотографий ещё у родных, укажите примерное количество",
    scale: "Сколько исходных фотографий?", units: "Исходных фотографий", note: "Например, у бабушки есть пожелтевшие снимки и подписи от руки",
    parts: ["Семейный альбом в PDF", "Реставрация выбранных фотографий", "Фильм для показа на юбилее"],
    samples: [
      ["family-104", "Дачный сезон", "Листайте альбом и проверьте, как фотографии и подписи работают на развороте", "Открыть альбом"],
      ["family-103", "Восстановление фотографии", "Сравните исходный кадр и версию после обработки", "Сравнить фотографии"],
      ["family-37", "Август у воды", "Посмотрите фильм и оцените ритм смены кадров", "Смотреть видео"]
    ],
    steps: [["Отбор фотографий", "Вы отмечаете обязательные кадры, уточняете имена и разрешаете нужную степень ретуши"], ["Пробный фрагмент", "На одном развороте или кадре проверяете цвет, подпись и сходство с оригиналом"], ["Финальная проверка", "Сверяете порядок кадров, написание имён и даты перед передачей файлов"]],
  },
  market: {
    title: "Серия карточек товара",
    lead: "Одна линейка, разные модели и характеристики. Начните с карточки одного товара, проверьте её на телефоне и согласуйте, какие элементы повторятся во всей серии",
    brief: "Укажите число товарных позиций. В комментарии можно добавить площадку, число слайдов на товар и ссылку на существующую карточку",
    scale: "Сколько товарных позиций?", units: "Товарных позиций", note: "Например, 4 цвета одной модели, на каждый нужны обложка и 3 слайда",
    parts: ["Обложки и инфографика", "Тексты для карточек", "Короткие товарные видео"],
    samples: [
      ["market-58", "Три слайда для органайзера", "Откройте серию и проверьте, читаются ли размеры и преимущества в уменьшении", "Посмотреть слайды"],
      ["market-47", "Кружка «Песок»", "Оцените заголовок, описание и подачу характеристик одного товара", "Прочитать текст"],
      ["market-36", "Янтарное стекло", "Посмотрите, как предмет показан в движении", "Смотреть видео"]
    ],
    steps: [["Одна товарная позиция", "Вы передаёте фотографии и подтверждённые характеристики. Вместе выбираем, что показать на первом слайде"], ["Образец серии", "Сверяете цвет и размеры товара, читаете подписи с телефона, уточняете формат площадки"], ["Остальной ассортимент", "После согласования образца проверяете соответствие каждого файла модели, цвету и артикулу"]],
  },
  team: {
    title: "Поздравление для всей команды",
    lead: "Видео для общего экрана, открытки для коллег и бирки на подарки можно оформить одной серией. Посмотрите, как выглядят эти материалы на экране и на печатном листе",
    brief: "Укажите количество получателей. Добавьте повод и подскажите, какие надписи будут общими, а какие нужно менять для каждого человека",
    scale: "Сколько получателей?", units: "Получателей", note: "Например, к годовщине компании нужны общий ролик и открытка с именем каждого коллеги",
    parts: ["Корпоративная видеооткрытка", "Макет печатной открытки", "Бирки и наклейки для подарков"],
    samples: [
      ["team-41", "Тепло в деталях", "Откройте видеооткрытку и оцените подачу поздравления на экране", "Смотреть видео"],
      ["team-96", "Северная мануфактура", "Рассмотрите, как выглядит комплект с общей графикой", "Посмотреть комплект"],
      ["team-96", "Лист для печати", "Откройте PDF того же комплекта и увеличьте детали перед печатью", "Открыть PDF", "gift-kit.pdf"]
    ],
    steps: [["Текст и список", "Вы уточняете повод, утверждаете обращение к коллегам и отмечаете, какие материалы нужно персонализировать"], ["Один комплект", "Смотрите пробный кадр или макет открытки с одним именем. Сверяете тон, логотип и написание имени"], ["Проверка тиража", "Проверяете список имён, формат для типографии и версию для экрана до передачи комплекта"]],
  }
};
const el = id => document.getElementById(id);
const create = (tag, text) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
};
const key = new URLSearchParams(location.search).get("set");
const active = Object.hasOwn(packs, key) ? key : "family";
const pack = packs[active];
const exampleURL = sample => "../examples/" + sample[0] + "/" + (sample[4] || "");
const previewURL = sample => {
  if (sample[4]) return "../examples/" + sample[0] + "/print-detail.webp";
  return "../previews/" + sample[0] + ".jpg";
};
document.querySelector('[data-package="' + active + '"]').setAttribute("aria-current", "page");
document.title = pack.title + " | Студия нейросетей";
el("title").textContent = pack.title;
el("lead").textContent = pack.lead;
el("brief-lead").textContent = pack.brief;
el("scale-label").textContent = pack.scale;
el("note").placeholder = pack.note;
const featured = pack.samples[0];
el("featured").href = exampleURL(featured);
el("photo").src = ({
  family: "../examples/family-104/season-2.webp",
  market: "../examples/market-58/organizer.webp",
  team: "../examples/team-41/cover.jpg"
})[active];
el("caption").textContent = featured[1] + " · " + featured[3] + " ↗";
for (const sample of pack.samples) {
  const link = create("a");
  link.className = "sample";
  link.href = exampleURL(sample);
  const image = create("img");
  image.alt = "";
  image.src = previewURL(sample);
  image.loading = "lazy";
  const copy = create("div");
  copy.className = "sample-copy";
  copy.append(create("strong", sample[1]), create("p", sample[2]), create("span", sample[3] + " ↗"));
  const picture = create("span");
  picture.className = "picture";
  picture.append(image);
  link.append(picture, copy);
  el("samples").append(link);
}
for (const [title, body] of pack.steps) {
  const item = create("li");
  item.append(create("strong", title), create("p", body));
  el("steps").append(item);
}
pack.parts.forEach((name, index) => {
  const label = create("label");
  label.className = "component";
  const input = create("input");
  input.type = "checkbox";
  input.value = name;
  input.checked = index < 2;
  label.append(input, document.createTextNode(name));
  el("choices").append(label);
});
const chosen = () => [...el("choices").querySelectorAll(":checked")].map(input => input.value);
function refresh() {
  const parts = chosen();
  el("submit").disabled = parts.length === 0;
  el("summary").textContent = parts.length ? "В запрос войдут " + parts.join(", ").toLocaleLowerCase("ru") : "Выберите хотя бы одну работу для расчёта";
}
el("choices").addEventListener("change", refresh);
el("request").addEventListener("submit", event => {
  event.preventDefault();
  const parts = chosen();
  if (!parts.length) return;
  const lines = ["Здравствуйте! Хочу рассчитать проект «" + pack.title + "».", "Состав заказа: " + parts.join(", ") + "."];
  if (el("scale").value) lines.push(pack.units + ": " + el("scale").value + ".");
  if (el("date").value) lines.push("Нужен к " + el("date").value.split("-").reverse().join(".") + ".");
  if (el("note").value.trim()) lines.push(el("note").value.trim());
  lines.push("Подскажите стоимость по выбранным работам, срок и какой образец смогу согласовать до изготовления всей серии.");
  const keys = pack.samples.filter((_, i) => parts.includes(pack.parts[i])).map(sample => sample[0].replace("-", "_"));
  el("openbot").href = "https://t.me/studiya_neyrosetei_zakaz_bot?start=cart_" + [...new Set(keys)].join("_");
  el("draft").value = lines.join("\n");
  el("handoff").hidden = false;
  el("draft").focus();
});
el("request").addEventListener("input", () => { el("handoff").hidden = true; el("copied").textContent = ""; });
el("copy").addEventListener("click", async () => {
  el("draft").select();
  try {
    await navigator.clipboard.writeText(el("draft").value);
    el("copied").textContent = "Текст скопирован. Откройте бота, нажмите «Старт» и вставьте текст в чат";
  } catch {
    el("copied").textContent = "Текст выделен. Скопируйте его и вставьте в чат бота";
  }
});
refresh();
el("project").hidden = false;
