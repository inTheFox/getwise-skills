# GETWISE.ME Design — скилл для Claude и ChatGPT

Карусели для соцсетей, презентации и дизайны можно делать прямо в чате. Опишите задачу своими словами, и ассистент соберёт план, нарисует слайды и сохранит их в студию [GETWISE.ME](https://getwise.me). Там их можно поправить руками, показать со сцены или скачать в PPTX, PDF и PNG.

```
Сделай карусель для Instagram: «5 ошибок при запуске онлайн-курса».
Аудитория — эксперты, которые запускаются впервые. Стиль — мой бренд.
```

## Что умеет

| | Формат | Размер |
|---|---|---|
| **Карусели** | Instagram, VK, Telegram, LinkedIn: цепляющая первая карточка, по одной мысли на карточку, призыв в конце, текст поста с хэштегами | 1080×1350 (4:5) или 1080×1080 |
| **Презентации** | Титульный слайд, история, графики, сравнения, таймлайны; текст для выступающего к каждому слайду | 1920×1080 (16:9) |
| **Одиночные макеты** | Пост, сторис, баннер, обложка | 1080×1080, 1080×1920, 1200×628 |

- **Ваш стиль.** Скилл берёт сохранённый стиль или бренд-кит из студии либо снимает цвета и шрифты с вашего сайта по ссылке.
- **Сначала план.** Перед рисованием ассистент показывает план по слайдам. Его легко поправить, пока ничего не нарисовано.
- **Сам проверяет результат.** Ассистент смотрит превью каждого слайда и чинит то, что вылезло за край или плохо читается.
- **Слайды можно править.** Каждый слайд — HTML с переменными стиля. В студии одна правка цвета или шрифта меняет весь набор.
- **История версий.** Каждое изменение сохраняется новой версией, к старой всегда можно вернуться.

## Установка

### Claude (claude.ai и приложение)

1. Скачайте `getwise-design.zip` из [последнего релиза](https://github.com/inTheFox/getwise-skills/releases/latest).
2. Откройте **Settings → Capabilities**, включите **Code execution**, в разделе **Skills** нажмите **Upload skill** и выберите архив.
3. Подключите коннектор GETWISE.ME, см. [ниже](#connect).

### Claude Code

```
/plugin marketplace add inTheFox/getwise-skills
/plugin install getwise-design@getwise
```

Плагин ставит скилл и сразу подключает коннектор GETWISE.ME.

### ChatGPT

1. Если в вашем рабочем пространстве есть **Skills**, загрузите тот же `getwise-design.zip`. Формат скилла открытый (Agent Skills), его понимают и ChatGPT, и Codex.
2. Подключите GETWISE.ME как приложение или коннектор, см. [ниже](#connect).

<a id="connect"></a>
## Подключить GETWISE.ME

Коннектор — это MCP-сервер по адресу:

```
https://getwise.me/api/mcp
```

| Где | Как |
|---|---|
| Claude | **Settings → Connectors → Add custom connector**, вставьте адрес, назовите «GETWISE.ME» |
| Claude Code | `claude mcp add --transport http getwise https://getwise.me/api/mcp` |
| ChatGPT | **Settings → Apps** (режим разработчика) → новый коннектор с тем же адресом |

При первом обращении откроется вход в аккаунт GETWISE.ME, через почту или Google. Пароль вводить не нужно, ассистент получает доступ только к вашим проектам студии. Отключить доступ можно в любой момент в настройках коннектора.

Без коннектора скилл тоже работает. Ассистент отдаст слайды одним HTML-файлом, который листается в любом браузере, а при наличии Chromium добавит PNG. Сохранение в студию, правки руками и экспорт в PPTX появляются после подключения.

## Примеры запросов

- «Презентация на 10 слайдов для инвесторов по этому описанию проекта, тон деловой»
- «Карусель из этой статьи, квадрат, в стиле сайта example.com»
- «Сделай обложку для YouTube-ролика про сон, яркую, с крупным заголовком»
- «Открой мою последнюю карусель и перепиши третью карточку короче»
- «Добавь в презентацию слайд со сравнением тарифов после пятого»

## Что внутри

```
skills/getwise-design/
├── SKILL.md                 порядок работы ассистента
├── references/
│   ├── carousel.md          как устроена сильная карусель
│   ├── deck.md              структура презентации и заметки выступающего
│   ├── html-rules.md        правила вёрстки слайда
│   └── connector.md         инструменты коннектора GETWISE.ME
└── scripts/
    ├── bundle.py            слайды → один HTML-файл с перелистыванием
    └── render.py            слайды → PNG и PDF (Playwright, по желанию)
```

## Лимиты и стоимость

Тексты и вёрстку пишет ваш ассистент в рамках вашей подписки. На стороне GETWISE.ME расходуются только превью, подбор фото и экспорт. Они считаются в дневных лимитах вашего тарифа, подробнее на [getwise.me/plans](https://getwise.me/plans).

---

### English

**GETWISE.ME Design** is an Agent Skill for Claude and ChatGPT. It makes social media carousels, presentation decks and single designs (posts, stories, banners) as polished HTML slides.

With the [GETWISE.ME](https://getwise.me) connector (`https://getwise.me/api/mcp`), the work is saved straight into your studio, where you can edit it by hand, present it and export PPTX, PDF or PNG. Without the connector, you get a self-contained HTML player.

To install, download `getwise-design.zip` from the [latest release](https://github.com/inTheFox/getwise-skills/releases/latest) and upload it under **Settings → Capabilities → Skills**. In Claude Code, run `/plugin marketplace add inTheFox/getwise-skills`.

Released under the MIT License.
