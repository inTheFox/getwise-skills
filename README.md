# GETWISE.ME Design — скилл для Claude, ChatGPT и кодинг-агентов

Сайты, приложения, карусели и презентации можно заказывать прямо из чата с ассистентом. Вы описываете задачу своими словами, и ИИ-студия [GETWISE.ME](https://getwise.me) делает макеты в нескольких вариантах. Готовый проект сразу открывается в браузере, а ссылку присылает ассистент.

```
Сделай через GETWISE главный экран приложения для заказа кофе с собой — два варианта.
```

```
Сделай через GETWISE карусель для Instagram: «5 ошибок при запуске онлайн-курса», 7 карточек.
```

## Как это работает

1. Вы просите ассистента сделать дизайн через GETWISE.
2. При первом запуске открывается страница входа GETWISE.ME. Вы входите по почте, через Google, Яндекс, VK, Telegram или другим способом и нажимаете **Разрешить**. Пароль ассистенту не передаётся.
3. Ассистент составляет подробное задание, и ИИ-студия GETWISE.ME делает макеты: план, все слайды, заметки докладчика или текст поста, несколько вариантов экрана.
4. Проект открывается в браузере сразу, страницы появляются по мере готовности. Когда всё готово, ассистент присылает ссылку.
5. В студии можно поправить руками или попросить ИИ, нарисовать фото, показать презентацию, скачать PPTX, PDF или PNG.

## Что умеет

| | Что получается | Формат |
|---|---|---|
| **Сайты** | Лендинги, главные страницы, прайсы, каталоги, личные кабинеты в нескольких вариантах | Десктоп 1440, ноутбук 1280, планшет 834 |
| **Приложения** | Экраны мобильных приложений: главная, каталог, корзина, профиль, онбординг | Телефон 390 |
| **Письма** | HTML-рассылки, которые не ломаются в почтовых программах | 640 |
| **Карусели** | Instagram, VK, Telegram, LinkedIn: цепляющая первая карточка, одна мысль на карточку, призыв в конце, текст поста с хэштегами | 1080×1350 или 1080×1080 |
| **Презентации** | Титульный слайд, история, графики, сравнения, таймлайны, текст для выступающего к каждому слайду | 1920×1080 |
| **Посты, сторис, баннеры** | Одиночные макеты для соцсетей и рекламы | 1080×1080, 1080×1920, 1200×628 |

- **Варианты.** Для сайтов и приложений студия делает от 1 до 4 разных визуальных решений рядом на одном холсте.
- **Ваш стиль.** Скилл подхватывает сохранённый стиль или бренд-кит, с цветами, шрифтами, логотипом и голосом бренда.
- **Несколько экранов в одном проекте.** Главная, каталог, корзина добавляются в один проект и выдерживают один стиль.
- **Правки.** «Перепиши третью карточку короче» меняет только нужную страницу, прежние версии остаются в истории.
- **Всё в студии.** Проект открывается в редакторе GETWISE.ME. Там можно двигать, править, рисовать фото, показывать и экспортировать.

## Установка

### Claude Code

```
/plugin marketplace add inTheFox/getwise-skills
/plugin install getwise-design@getwise
```

Нужен Node.js 18 или новее. Вход откроется в браузере при первом запросе.

### Cursor, Codex и другие агенты с терминалом

Скопируйте папку [`skills/getwise-design`](skills/getwise-design) в папку скиллов агента. Можно скачать архив `getwise-design.zip` из [последнего релиза](https://github.com/inTheFox/getwise-skills/releases/latest). Утилиту можно запускать и самому:

```
node skills/getwise-design/scripts/getwise.mjs create design "Лендинг онлайн-школы английского" --variants 3
```

### Claude и ChatGPT в браузере или приложении

1. Загрузите `getwise-design.zip` из [последнего релиза](https://github.com/inTheFox/getwise-skills/releases/latest): в Claude это **Settings → Capabilities → Skills → Upload skill**, в ChatGPT раздел **Skills**, если он есть в вашем пространстве.
2. Подключите коннектор GETWISE.ME, см. [ниже](#connect).

<a id="connect"></a>
## Подключить GETWISE.ME в чате

В чатах без терминала скилл работает через коннектор, MCP-сервер по адресу:

```
https://getwise.me/api/mcp
```

| Где | Как |
|---|---|
| Claude | **Settings → Connectors → Add custom connector**, вставьте адрес и назовите «GETWISE.ME» |
| Claude Code | `claude mcp add --transport http getwise https://getwise.me/api/mcp` (плагин делает это сам) |
| ChatGPT | **Settings → Apps** (режим разработчика) → новый коннектор с тем же адресом |

При первом обращении откроется вход в GETWISE.ME. Ассистент получает доступ только к проектам студии, без чатов и платежей. Отключить доступ можно в любой момент в настройках коннектора.

## Команды утилиты

| Команда | Что делает |
|---|---|
| `getwise create carousel "<тема>" --count 7` | Карусель с текстом поста |
| `getwise create deck "<тема>" --count 10` | Презентация с заметками докладчика |
| `getwise create design "<что за экран>" --device mobile --variants 2` | Экраны сайта или приложения в вариантах |
| `getwise edit <проект> <номер> "<что поменять>"` | Новая версия одной страницы |
| `getwise list` / `getwise styles` / `getwise open <проект>` | Проекты, стили, открыть в браузере |
| `getwise login` / `getwise logout` | Войти или выйти на этом компьютере |

Полный список в [references/cli.md](skills/getwise-design/references/cli.md).

## Стоимость

Дизайн делает ИИ-студия GETWISE.ME, оплата токенами с баланса или по тарифу, так же как в студии в сервисе. Подписка не обязательна: достаточно купить токены. Если токенов не хватает, ассистент скажет об этом и даст ссылку на [getwise.me/plans](https://getwise.me/plans), где их можно пополнить.

## Для разработчиков

Нужен доступ к нейросетям GETWISE.ME из своего кода (чат, картинки, видео, музыка, озвучка)? Для этого есть публичный API с ключами: [getwise.me/developers](https://getwise.me/developers).

## Что внутри

```
skills/getwise-design/
├── SKILL.md                 как ассистент работает со студией
├── scripts/
│   ├── getwise.mjs          утилита: вход через браузер, заказ, ожидание, ссылки
│   ├── bundle.py            локальные HTML-слайды → один файл (по запросу)
│   └── render.py            локальные HTML-слайды → PNG и PDF (по запросу)
└── references/
    ├── cli.md               команды утилиты
    ├── connector.md         инструменты коннектора для чатов
    ├── screens.md           как описать экран сайта или приложения
    ├── carousel.md          как устроена сильная карусель
    ├── deck.md              структура презентации
    ├── html-rules.md        правила вёрстки слайда
    └── files.md             локальные файлы без GETWISE (только по просьбе)
```

---

### English

**GETWISE.ME Design** is an Agent Skill for Claude, ChatGPT and coding agents. Ask for a website, an app screen, a carousel or a presentation "with GETWISE". The [GETWISE.ME](https://getwise.me) studio's AI designs it in variants, paid with your GETWISE.ME tokens or plan (no subscription needed), and the project opens in your browser, ready to edit, present or export as PPTX, PDF or PNG.

**Install:**
- **Claude Code:** `/plugin marketplace add inTheFox/getwise-skills`, then `/plugin install getwise-design@getwise`.
- **Other agents with a terminal:** copy `skills/getwise-design`. The `scripts/getwise.mjs` CLI needs Node.js 18+ and signs you in through the browser.
- **Chat apps without a terminal:** connect `https://getwise.me/api/mcp` as a custom connector.

Released under the MIT License.
