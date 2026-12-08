"use strict";
const translations = {
  "ru": {
    "galleryTitle": "Игра на компьютере",
    "galleryNote": "Скриншоты версии для Windows. Интерфейс на английском языке.",
    "galleryRole": "карусель",
    "galleryChoices": "Выбрать скриншот",
    "galleryPrevious": "Назад",
    "galleryNext": "Далее",
    "galleryStatus": "Скриншот {current} из {total}",
    "galleryOpen": "Открыть скриншот в полном размере",
    "shotTactics": "Подсказки и зеркала",
    "shotForest": "Большое поле",
    "shotLevels": "Выбор уровней",
    "shotMenu": "Главное меню",
    "altTactics": "Версия для Windows: игровое поле с числовыми подсказками, лучами и зеркалами; справа — управление.",
    "altForest": "Версия для Windows: большое игровое поле с числовыми подсказками и найденными лисами.",
    "altLevels": "Версия для Windows: выбор уровней в разделах Starter, Advanced и Expert.",
    "altMenu": "Главное меню версии для Windows с лисой, выбором уровней и быстрой игрой.",
    "authorName": "Юлия Логинова",
    "navHome": "Визитка автора",
    "navGame": "Охота на лис",
    "navSign": "Простор без дыма",
    "skip": "К содержимому",
    "allProjects": "Все проекты автора",
    "eyebrow": "ЛОГИЧЕСКАЯ ГОЛОВОЛОМКА",
    "title": "Каждый желает знать,<br>где сидит <em>лиса</em>",
    "lead": "У каждой клетки есть подсказка.<br>У каждой лисы — своё укрытие.<br>Соедините факты и найдите их всех.",
    "play": "Играть в браузере",
    "load": "Бесплатно · без установки<br>Первая загрузка — около 31 МБ",
    "caption": "Охота на лис / Fox Hunting",
    "howLabel": "КАК ИГРАТЬ",
    "howTitle": "Смотрите дальше<br> соседних клеток.",
    "rule1": "Откройте клетку: число покажет, сколько ещё не найденных лис видно по строке, столбцу и диагоналям — в восьми направлениях.",
    "rule2": "Сопоставляйте подсказки, ставьте пометки и используйте прожекторы. Когда вы находите лису, числа на поле меняются.",
    "rule3": "Начните с быстрой игры или проходите задания. Правила, настройки и выбор языка доступны внутри игры.",
    "insideLabel": "ОТ ПРОСТОГО К НЕОЖИДАННОМУ",
    "insideTitle": "Логика с характером.",
    "inside1": "Зеркала меняют направление лучей, а камни и лес влияют на обзор. Лисы бывают цветными и прячутся целыми семьями.",
    "inside2": "Попробуйте разные условия и найдите свой способ читать поле.",
    "start": "Начать игру",
    "inputNote": "<strong>Мышь или касание.</strong> Интерфейс подстраивается под размер экрана. На небольшом экране попробуйте горизонтальное положение.",
    "saveNote": "<strong>Прогресс в этом браузере.</strong> Продолжайте игру на том же устройстве. Очистка данных сайта или приватный режим могут удалить сохранения.",
    "privacy": "Конфиденциальность",
    "font": "Лицензия шрифта",
    "pageTitle": "Охота на лис — играть в браузере",
    "description": "Логическая головоломка «Охота на лис»: ищите спрятавшихся лис по числовым подсказкам. Играйте бесплатно прямо в браузере.",
    "coverAlt": "Иконка «Охоты на лис»: лиса с цифрой 2 на поле из цветных клеток",
    "screenshotAlt": "Игровой экран «Охоты на лис» с числовыми подсказками и панелью управления",
    "before": "Перед началом"
  },
  "sr": {
    "galleryTitle": "Игра на рачунару",
    "galleryNote": "Снимци екрана верзије за Windows. Интерфејс је на енглеском језику.",
    "galleryRole": "карусел",
    "galleryChoices": "Изаберите снимак екрана",
    "galleryPrevious": "Претходно",
    "galleryNext": "Следеће",
    "galleryStatus": "Снимак {current} од {total}",
    "galleryOpen": "Отвори снимак екрана у пуној величини",
    "shotTactics": "Трагови и огледала",
    "shotForest": "Велика табла",
    "shotLevels": "Избор нивоа",
    "shotMenu": "Главни мени",
    "altTactics": "Верзија за Windows: табла са бројчаним траговима, зрацима и огледалима; контроле су десно.",
    "altForest": "Верзија за Windows: велика табла са бројчаним траговима и пронађеним лисицама.",
    "altLevels": "Верзија за Windows: избор нивоа у одељцима Starter, Advanced и Expert.",
    "altMenu": "Главни мени верзије за Windows са лисицом, избором нивоа и брзом игром.",
    "authorName": "Јулија Логинова",
    "navHome": "О ауторки",
    "navGame": "Лов на лисице",
    "navSign": "Простор без дима",
    "skip": "Пређи на садржај",
    "allProjects": "Сви пројекти ауторке",
    "eyebrow": "ЛОГИЧКА СЛАГАЛИЦА",
    "title": "Свако жели да зна<br>где се крије <em>лисица</em>",
    "lead": "Свако поље крије траг.<br>Свака лисица има своје скровиште.<br>Повежите чињенице и пронађите их све.",
    "play": "Играј у прегледачу",
    "load": "Бесплатно · без инсталације<br>Прво учитавање — око 31 MB",
    "caption": "Лов на лисице / Fox Hunting",
    "howLabel": "КАКО СЕ ИГРА",
    "howTitle": "Гледајте даље<br> од суседних поља.",
    "rule1": "Отворите поље: број показује колико још непронађених лисица видите дуж реда, колоне и дијагонала — у осам праваца.",
    "rule2": "Упоређујте трагове, правите белешке и користите рефлекторе. Када пронађете лисицу, бројеви на табли се мењају.",
    "rule3": "Почните брзом игром или решавајте задатке. Правила, подешавања и избор језика налазе се у игри.",
    "insideLabel": "ОД ЈЕДНОСТАВНОГ ДО НЕОЧЕКИВАНОГ",
    "insideTitle": "Логика са карактером.",
    "inside1": "Огледала мењају смер зрака, а камење и шума утичу на видљивост. Лисице долазе у разним бојама и крију се у читавим породицама.",
    "inside2": "Испробајте различите услове и пронађите свој начин да читате таблу.",
    "start": "Започни игру",
    "inputNote": "<strong>Миш или додир.</strong> Интерфејс се прилагођава величини екрана. На мањем екрану испробајте водоравни положај.",
    "saveNote": "<strong>Напредак у овом прегледачу.</strong> Наставите игру на истом уређају. Брисање података сајта или приватни режим могу обрисати сачувану игру.",
    "privacy": "Приватност",
    "font": "Лиценца фонта",
    "pageTitle": "Лов на лисице — играј у прегледачу",
    "description": "Логичка слагалица „Лов на лисице”: пронађите скривене лисице уз помоћ бројчаних трагова. Играјте бесплатно у прегледачу.",
    "coverAlt": "Икона игре „Лов на лисице”: лисица са бројем 2 на табли са обојеним пољима",
    "screenshotAlt": "Екран игре „Лов на лисице” са бројчаним траговима и контролама",
    "before": "Пре почетка"
  },
  "en": {
    "galleryTitle": "On your computer",
    "galleryNote": "Screenshots from the Windows version. The interface is in English.",
    "galleryRole": "carousel",
    "galleryChoices": "Choose a screenshot",
    "galleryPrevious": "Previous",
    "galleryNext": "Next",
    "galleryStatus": "Screenshot {current} of {total}",
    "galleryOpen": "Open screenshot at full size",
    "shotTactics": "Clues and mirrors",
    "shotForest": "A larger board",
    "shotLevels": "Level selection",
    "shotMenu": "Main menu",
    "altTactics": "Windows version: a board with number clues, rays and mirrors, with game controls on the right.",
    "altForest": "Windows version: a large board with number clues and foxes already found.",
    "altLevels": "Windows version: level selection in the Starter, Advanced and Expert sections.",
    "altMenu": "Windows main menu with the fox, level selection and quick play.",
    "authorName": "Yuliya Loginova",
    "navHome": "Creator’s website",
    "navGame": "Fox Hunting",
    "navSign": "Smoke-Free Space",
    "skip": "Skip to content",
    "allProjects": "All projects by the creator",
    "eyebrow": "A LOGIC PUZZLE",
    "title": "Everyone wants to know<br>where the <em>fox</em> is hiding",
    "lead": "Every cell holds a clue.<br>Every fox has a hiding place.<br>Connect the facts and find them all.",
    "play": "Play in your browser",
    "load": "Free · no installation<br>First load — about 31 MB",
    "caption": "Fox Hunting",
    "howLabel": "HOW TO PLAY",
    "howTitle": "Look beyond<br> the next cell.",
    "rule1": "Reveal a cell: its number tells you how many undiscovered foxes are visible along the row, column and diagonals — in eight directions.",
    "rule2": "Compare clues, place marks and use spotlights. When you find a fox, the numbers on the board change.",
    "rule3": "Start a quick game or work through challenges. Rules, settings and language selection are available inside the game.",
    "insideLabel": "FROM SIMPLE TO SURPRISING",
    "insideTitle": "Logic with character.",
    "inside1": "Mirrors redirect rays, while rocks and forests affect visibility. Foxes come in different colours and hide in whole families.",
    "inside2": "Explore different conditions and find your own way to read the board.",
    "start": "Start playing",
    "inputNote": "<strong>Mouse or touch.</strong> The interface adapts to your screen. On a small screen, try landscape orientation.",
    "saveNote": "<strong>Progress stays in this browser.</strong> Continue on the same device. Clearing site data or using private browsing may remove saved progress.",
    "privacy": "Privacy",
    "font": "Font licence",
    "pageTitle": "Fox Hunting — play in your browser",
    "description": "Fox Hunting: a logic puzzle about finding hidden foxes using number clues. Play free in your browser.",
    "coverAlt": "Fox Hunting icon: a fox holding the number 2 on a grid of colourful cells",
    "screenshotAlt": "Fox Hunting gameplay with number clues and controls",
    "before": "Before you play"
  }
};


let galleryIndex = 0;
const gallery = document.querySelector('.game-gallery');
const gallerySlides = [...document.querySelectorAll('[data-gallery-slide]')];
const galleryChoices = [...document.querySelectorAll('[data-gallery-index]')];
function updateGalleryStatus() {
  if (!gallery) return;
  const key = document.documentElement.lang === 'sr-Cyrl' ? 'sr' : document.documentElement.lang;
  gallery.querySelector('.gallery-status').textContent = translations[key].galleryStatus
    .replace('{current}', String(galleryIndex + 1)).replace('{total}', String(gallerySlides.length));
}
function showGallery(index) {
  galleryIndex = (index + gallerySlides.length) % gallerySlides.length;
  gallerySlides.forEach((slide, i) => { slide.hidden = i !== galleryIndex; });
  galleryChoices.forEach((button, i) => { button.setAttribute('aria-pressed', String(i === galleryIndex)); });
  updateGalleryStatus();
}
if (gallery) {
  galleryChoices.forEach(button => button.addEventListener('click', () => showGallery(Number(button.dataset.galleryIndex))));
  document.getElementById('gallery-previous').addEventListener('click', () => showGallery(galleryIndex - 1));
  document.getElementById('gallery-next').addEventListener('click', () => showGallery(galleryIndex + 1));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showGallery(galleryIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  document.querySelectorAll('.gallery-controls').forEach(control => { control.hidden = false; });
  showGallery(0);
}

const htmlKeys = new Set(["title", "lead", "load", "howTitle", "inputNote", "saveNote"]);
const supported = language => Object.hasOwn(translations, language);
function setLanguage(language, updateUrl = true) {
  const key = supported(language) ? language : "ru";
  const text = translations[key];
  document.documentElement.lang = key === "sr" ? "sr-Cyrl" : key;
  document.title = text.pageTitle;
  document.querySelector('meta[name="description"]').content = text.description;
  document.querySelector('meta[property="og:title"]').content = text.pageTitle;
  document.querySelector('meta[property="og:description"]').content = text.description;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const name = element.dataset.i18n;
    if (htmlKeys.has(name)) element.innerHTML = text[name];
    else element.textContent = text[name];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(element => { element.alt = text[element.dataset.i18nAlt]; });
  document.querySelectorAll('[data-i18n-label]').forEach(element => { element.setAttribute('aria-label', text[element.dataset.i18nLabel]); });
  document.querySelectorAll('[data-lang]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.lang === key)); });
  document.querySelectorAll('[data-i18n-roledescription]').forEach(element => { element.setAttribute('aria-roledescription', text[element.dataset.i18nRoledescription]); });
  updateGalleryStatus();
  document.querySelectorAll('[data-project-link]').forEach(link => {
    const url = new URL(link.href); url.searchParams.set('lang', key); link.href = url.href;
  });
  try { localStorage.setItem('loginyul-language', key); } catch (_) { /* Private browsing may disable storage. */ }
  if (updateUrl) {
    const url = new URL(location.href); url.searchParams.set('lang', key); history.replaceState(null, '', url);
  }
}
function initialLanguage() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (supported(requested)) return requested;
  try { const saved = localStorage.getItem('loginyul-language'); if (supported(saved)) return saved; } catch (_) {}
  return 'ru';
}
document.querySelectorAll('[data-lang]').forEach(button => { button.addEventListener('click', () => setLanguage(button.dataset.lang)); });
window.addEventListener('pageshow', () => setLanguage(initialLanguage(), false));
setLanguage(initialLanguage(), false);

const authorProjects = document.querySelector('.author-projects');
if (authorProjects) {
document.addEventListener('click', event => {
  if (!authorProjects.contains(event.target)) authorProjects.open = false;
});
authorProjects.addEventListener('keydown', event => {
  if (event.key === 'Escape' && authorProjects.open) {
    authorProjects.open = false;
    authorProjects.querySelector('summary').focus();
  }
});
authorProjects.addEventListener('focusout', event => {
  if (event.relatedTarget && !authorProjects.contains(event.relatedTarget)) authorProjects.open = false;
});

}
