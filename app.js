"use strict";

const data = window.STUDIO_CATALOG;
const content = document.getElementById("content");
const telegram = window.Telegram?.WebApp;
const groups = { ...data.categories, ...data.winter };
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

const covers = { business: "business-22", family: "family-1", party: "party-63", winter: "gifts-101", market: "market-36", santa: "santa-95", gifts: "gifts-101", games: "games-2", team: "team-96" };

function preview(id, alt = "", hero = false) {
  return `<img src="./services/previews/${id}.jpg" alt="${escapeHtml(alt)}" decoding="async" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
}

function categoryLink(key, title) {
  return `<a class="category" href="#/${key}">${preview(covers[key])}<span><strong>${escapeHtml(title)}</strong><small>${summaries[key]}</small></span><i aria-hidden="true">→</i></a>`;
}

function backLink(key = "", label = "Все услуги") {
  return `<a class="back" href="#/${key}">← ${escapeHtml(label)}</a>`;
}

function renderHome() {
  const projects = [
    ["market", "Карточки для линейки товаров", "Обложка, инфографика и видео", "market-58"],
    ["family", "Семейный архив к юбилею", "Реставрация, альбом и фильм", "family-104"],
    ["team", "Подарки для команды", "Видеооткрытка и комплект для печати", "team-96"],
  ];
  return `<section class="front-exhibition"><div class="exhibit-heading"><div><p class="eyebrow">Портфолио студии</p><h1>Подарки для близких.<br><em>Дизайн для дела.</em></h1></div><p>Послушайте семейную песню, разверните открытку или рассмотрите серию карточек товара. Каждую работу можно заказать по своей истории или задаче</p></div><div class="exhibit-grid">
    <a class="exhibit-main" href="./services/examples/party-40/"><img src="./services/examples/party-40/nina.webp" alt="Портрет Нины на обложке семейной открытки" fetchpriority="high"><span><small>Письмо от внуков</small><strong>Бабуль, сегодня чай наливаем мы</strong><b>Развернуть открытку ↗</b></span></a>
    <a href="./services/examples/party-9/"><img src="./services/examples/party-9/cover.jpg" alt="Обложка песни Оставь на кухне свет"><span><small>Песня в подарок · 0:54</small><strong>Оставь на кухне свет</strong><b>Послушать ↗</b></span></a>
    <a href="./services/examples/market-58/"><img src="./services/examples/market-58/organizer.webp" alt="Образец оформления товара"><span><small>Для магазина</small><strong>Три слайда для органайзера</strong><b>Рассмотреть серию ↗</b></span></a></div>
    <div class="exhibit-footer"><a class="action" href="./services/">Открыть все 34 работы ↗</a><a href="#directions" onclick="event.preventDefault();document.getElementById('directions').scrollIntoView()">Выбрать направление ↓</a></div></section>
  <section class="project-shelf"><h2>Заказать комплект</h2><div class="project-grid">${projects.map(([key,title,desc,picture]) =>
    `<a class="project-tile" href="./services/projects/?set=${key}">${preview(picture)}<span><strong>${title}</strong><small>${desc}</small></span></a>`).join("")}</div></section>
  <section id="directions"><div class="section-head"><h2>Услуги по направлениям</h2></div><nav class="menu" aria-label="Рубрики услуг">${Object.entries(data.categories).map(([key,title]) => categoryLink(key,title)).join("")}</nav></section>`;
}
function renderGroup(key) {
  const parent = Object.hasOwn(data.winter, key) ? "winter" : "";
  const links = key === "winter"
    ? `<nav class="menu" aria-label="Новогодние услуги">${Object.entries(data.winter).map(([group,title]) => categoryLink(group,title)).join("")}</nav>`
    : `<div class="service-list">${data.services[key].map(([number,title,result]) => `<article class="service-card"><a class="thumbnail" href="./services/examples/${key}-${number}/" aria-label="Открыть образец - ${escapeHtml(title)}">${preview(key+"-"+number)}</a><div><h2><a href="#/${key}/${number}">${escapeHtml(title)}</a></h2><p>${sentence(result)}</p><div class="card-actions"><a href="./services/examples/${key}-${number}/">Образец ↗</a><a class="direct-order" href="https://t.me/studiya_neyrosetei_zakaz_bot?start=order_${key}_${number}" data-telegram>Рассчитать заказ</a></div></div></article>`).join("")}</div>`;
  return `${backLink(parent,parent ? groups.winter : "Все услуги")}<h1>${escapeHtml(groups[key])}</h1><p class="intro">${summaries[key]}</p>${links}<a class="section-link" href="https://t.me/studiya_neyrosetei/${channelPosts[key]}" data-telegram>Открыть рубрику в канале ↗</a>`;
}
function sampleFor(key, number) {
  if (number === 36) {
    return `<figure class="sample"><h2>Посмотрите образец</h2><video controls playsinline preload="none" poster="./assets/glass.jpg" aria-label="Анимация янтарного стакана"><source src="./assets/glass.mp4" type="video/mp4">Откройте <a href="https://t.me/studiya_neyrosetei/13" data-telegram>ролик в канале</a></video><figcaption>«Янтарное стекло» - демонстрация на созданном с ИИ изображении</figcaption></figure>`;
  }
  if (key === "party" && number === 9) {
    return `<figure class="sample"><h2>Послушайте образец</h2><audio controls preload="none" aria-label="Песня Оставь на кухне свет"><source src="./assets/song.mp3?v=kitchen-light" type="audio/mpeg">Откройте <a href="./services/examples/party-9/">страницу песни</a></audio><figcaption>«Оставь на кухне свет» - песня от внучки бабушке</figcaption></figure>`;
  }
  return "";
}

function renderService(key, service) {
  const [number, title, result, questions] = service;
  const questionList = questions.match(/[^?]+\?/g) || [questions];
  const orderUrl = `https://t.me/studiya_neyrosetei_zakaz_bot?start=order_${key}_${number}`;
  const sample = `./services/examples/${key}-${number}/`;
  return `${backLink(key,groups[key])}<section class="detail"><div><h1>${escapeHtml(title)}</h1><p class="intro">${sentence(result)}</p><div class="actions"><a class="action" href="${escapeHtml(orderUrl)}" data-telegram>Рассчитать такую работу</a><a class="secondary" href="${sample}">Открыть образец ↗</a></div></div><a class="detail-art" href="${sample}" aria-label="Рассмотреть образец - ${escapeHtml(title)}">${preview(key+"-"+number,title,true)}</a></section>${sampleFor(key,number)}<section class="panel"><h2>Что нужно для расчёта</h2><ul class="questions">${questionList.map(question => `<li>${escapeHtml(question.trim())}</li>`).join("")}</ul><p>Укажите нужную дату. До начала работы мастер согласует с вами состав заказа, формат файлов, срок и стоимость. Предоплата 50%, остаток после согласования результата. Один раунд правок входит в стоимость</p><div class="actions"><a class="action" href="${escapeHtml(orderUrl)}" data-telegram>Оформить заявку в боте ↗</a><a class="secondary" href="#/terms">Оплата и правки →</a></div></section>`;
}
function renderTerms() {
  return `${backLink()}<h1>Стоимость и заказ</h1><section class="panel"><ol class="steps"><li>Выберите услугу и напишите, какой результат хотите получить</li><li>Пришлите исходные материалы и укажите нужную дату</li><li>До начала работы согласуем состав заказа, срок, формат файла и итоговую стоимость</li></ol></section><section class="panel"><h2>Оплата и правки</h2><p>50% до начала работы и 50% после согласования результата</p><p>Один раунд правок по согласованному заданию входит в стоимость. Замечания к первой версии удобно прислать одним сообщением</p></section><div class="order-actions"><a class="action" href="https://t.me/studiya_neyrosetei_zakaz_bot?start=menu" data-telegram>Открыть бот заказов ↗</a></div>`;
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
