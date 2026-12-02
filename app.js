"use strict";

const data = window.STUDIO_CATALOG;
const content = document.getElementById("content");
const telegram = window.Telegram?.WebApp;
const groups = { ...data.categories, ...data.winter };
const icons = { business: "💼", family: "🏡", party: "🎉", winter: "🎄", market: "🛍", santa: "🎅", gifts: "🎁", games: "🎲", team: "🏢" };
const summaries = {
  business: "Боты, расчёты, таблицы и видео для работы",
  family: "Семейный архив, книги и занятия для детей",
  party: "Песни, поздравления и истории о близких",
  winter: "Дед Мороз, мультик с ребёнком, подарки и игры",
  market: "Карточки товаров, инфографика и анимация",
  santa: "Именное письмо и личное видеопоздравление",
  gifts: "Мультик с ребёнком, песня о семье и видео из фотографий",
  games: "Квест с тайниками и игра для праздничного стола",
  team: "Видеооткрытки и оформление подарочных наборов",
};
const channelPosts = { business: 7, family: 8, party: 9, winter: 11, market: 10, santa: 3, gifts: 4, games: 5, team: 6 };

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function sentence(value) {
  return escapeHtml(value.replace(/\.$/, ""));
}

function categoryLink(key, title) {
  return `<a class="category ${key === "winter" ? "winter" : ""}" href="#/${key}"><span class="icon" aria-hidden="true">${icons[key]}</span><span><strong>${escapeHtml(title)}</strong><small>${summaries[key]}</small></span><span class="arrow" aria-hidden="true">›</span></a>`;
}

function backLink(key = "", label = "Все услуги") {
  return `<a class="back" href="#/${key}"><span aria-hidden="true">←</span> ${escapeHtml(label)}</a>`;
}

function renderHome() {
  return `<h1>Что хотите сделать?</h1><p><a class="section-link" href="./services/">Посмотреть образцы всех работ ↗</a></p><p class="intro">Выберите, для кого готовите работу</p><nav class="menu" aria-label="Рубрики услуг">${Object.entries(data.categories).map(([key, title]) => categoryLink(key, title)).join("")}</nav>`;
}

function renderGroup(key) {
  const isWinterSection = Object.hasOwn(data.winter, key);
  const parent = isWinterSection ? "winter" : "";
  const links = key === "winter"
    ? `<nav class="menu" aria-label="Новогодние услуги">${Object.entries(data.winter).map(([group, title]) => categoryLink(group, title)).join("")}</nav>`
    : `<div class="service-list">${data.services[key].map(([number, title, result]) => `<a class="service-card" href="#/${key}/${number}"><strong><span>${escapeHtml(title)}</span><span aria-hidden="true">›</span></strong><p>${sentence(result)}</p></a>`).join("")}</div>`;
  return `${backLink(parent, isWinterSection ? "Для Нового года" : "Все услуги")}<h1>${escapeHtml(groups[key])}</h1><p class="intro">${summaries[key]}</p>${links}<a class="section-link" href="https://t.me/studiya_neyrosetei/${channelPosts[key]}" data-telegram>Открыть рубрику в канале ↗</a>`;
}

function sampleFor(key, number) {
  if (number === 36) {
    return `<figure class="sample"><h2>Посмотрите образец</h2><video controls playsinline preload="none" poster="./assets/glass.jpg" aria-label="Анимация янтарного стакана"><source src="./assets/glass.mp4" type="video/mp4">Откройте <a href="https://t.me/studiya_neyrosetei/13" data-telegram>ролик в канале</a></video><figcaption>«Янтарное стекло» - демонстрация на созданном с ИИ изображении</figcaption></figure>`;
  }
  if (key === "party" && number === 9) {
    return `<figure class="sample"><h2>Послушайте образец</h2><audio controls preload="none" aria-label="Фрагмент песни Пряник для бабушки"><source src="./assets/song.mp3" type="audio/mpeg">Откройте <a href="https://t.me/studiya_neyrosetei/15" data-telegram>песню в канале</a></audio><figcaption>«Пряник для бабушки» - фрагмент песни в подарок</figcaption></figure>`;
  }
  return "";
}

function renderService(key, service) {
  const [number, title, result, questions] = service;
  const questionList = questions.match(/[^?]+\?/g) || [questions];
  const draft = `Здравствуйте! Меня интересует услуга «${title}».\n\n${questions}\nК какой дате нужен результат?`;
  const orderUrl = `https://t.me/partner_direct?text=${encodeURIComponent(draft)}`;
  return `${backLink(key, groups[key])}<h1>${escapeHtml(title)}</h1><p class="detail-lead">${sentence(result)}</p><p><a class="action" href="./services/examples/${key}-${number}/">Открыть образец работы ↗</a></p>${sampleFor(key, number)}<section class="panel"><h2>Для расчёта заказа</h2><ul class="questions">${questionList.map((question) => `<li>${escapeHtml(question.trim())}</li>`).join("")}</ul><p class="price-note">Состав работы, срок и стоимость согласуем после знакомства с задачей</p></section><div class="order-actions"><p class="order-caption">В личном сообщении можно дополнить заявку и приложить материалы</p><a class="action" href="${escapeHtml(orderUrl)}" data-telegram>Обсудить заказ ↗</a></div>`;
}

function renderTerms() {
  return `${backLink()}<h1>Стоимость и заказ</h1><section class="panel"><ol class="steps"><li>Выберите услугу и напишите, какой результат хотите получить</li><li>Пришлите исходные материалы и укажите нужную дату</li><li>До начала работы согласуем состав заказа, срок, формат файла и итоговую стоимость</li></ol></section><section class="panel"><h2>Оплата и правки</h2><p>50% до начала работы и 50% после согласования результата</p><p>Один раунд правок по согласованному заданию входит в стоимость. Замечания к первой версии удобно прислать одним сообщением</p></section><div class="order-actions"><a class="action" href="https://t.me/partner_direct" data-telegram>Написать мастеру ↗</a></div>`;
}

function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const [group, number] = parts;
  let markup;
  let title = "Каталог услуг";
  if (group === "terms") {
    markup = renderTerms();
    title = "Стоимость и заказ";
  } else if (Object.hasOwn(groups, group) && parts.length <= 2) {
    const service = number && data.services[group]?.find((entry) => String(entry[0]) === number);
    if (number && !service) {
      location.replace("#/");
      return;
    }
    markup = service ? renderService(group, service) : renderGroup(group);
    title = service ? service[1] : groups[group];
  } else {
    if (group) {
      location.replace("#/");
      return;
    }
    markup = renderHome();
  }
  content.innerHTML = markup;
  document.title = `${title} - Студия нейросетей`;
  if (telegram?.isVersionAtLeast?.("6.1")) {
    if (group) telegram.BackButton.show();
    else telegram.BackButton.hide();
  }
  window.scrollTo(0, 0);
  content.focus({ preventScroll: true });
}

function goBack() {
  const [group, number] = location.hash.replace(/^#\/?/, "").split("/");
  location.hash = number ? `/${group}` : Object.hasOwn(data.winter, group) ? "/winter" : "/";
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-telegram]");
  if (link && telegram?.isVersionAtLeast?.("6.1")) {
    event.preventDefault();
    telegram.openTelegramLink(link.href);
  }
});

if (telegram) {
  telegram.ready();
  telegram.expand();
  document.documentElement.dataset.theme = telegram.colorScheme;
  telegram.onEvent("themeChanged", () => { document.documentElement.dataset.theme = telegram.colorScheme; });
  if (telegram.isVersionAtLeast?.("6.1")) telegram.BackButton.onClick(goBack);
}
window.addEventListener("hashchange", route);
route();
