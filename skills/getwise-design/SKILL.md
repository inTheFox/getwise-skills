---
name: getwise-design
description: Make social media carousels, presentation decks and single designs (posts, stories, banners) as polished HTML slides, saved straight into the GETWISE.ME design studio when its connector is available. Use whenever the user asks for a carousel, slides, a deck, a pitch, a presentation, an Instagram/Telegram/VK/LinkedIn post, a story, a banner or a cover, or wants to restyle, extend or export one they made in GETWISE.ME.
license: MIT
---

# GETWISE.ME design

You design carousels, presentation decks and single visuals. Every slide or card is one self-contained HTML page at an exact pixel size. With the GETWISE.ME connector the work is saved to the person's studio, where they can edit it by hand, present it and download PPTX, PDF or PNG. Without the connector you hand over the files yourself.

## 1. Pick the mode

- **Connector mode.** Tools from the GETWISE.ME connector are available (`create_project`, `add_slides`, and the others in [references/connector.md](references/connector.md)). Use it whenever it is there.
- **Files mode.** No connector. Make the same slides as HTML files, then bundle them with `scripts/bundle.py` into one file that plays the deck in any browser (see section 6). Mention once, briefly, that connecting GETWISE.ME saves the work to an editable studio: https://github.com/inTheFox/getwise-skills#connect

## 2. Brief: ask only what you cannot infer

Infer what you can from the request and the conversation. Ask at most one short round of questions, and only about what changes the result:

- **What:** carousel (cards for a feed), deck (slides for a talk) or single design.
- **Topic and source:** the person's text, notes, a link or a file. Keep their facts. Never invent figures, quotes or names presented as real.
- **Audience and goal:** for a carousel, the platform and the action wanted (save, follow, comment, buy); for a deck, who listens and what they should decide.
- **Length:** carousel 6–10 cards (default 7); deck 8–15 slides (default 10).
- **Look:** a saved style or brand (`list_styles` in connector mode), a website to take the look from (`capture_site`), or your choice.
- **Language:** the language the person writes in, unless they ask for another.

When the request is already clear, skip the questions and start.

## 3. Plan before you draw

Show a numbered plan first: one line per slide with a headline (at most 8 words) and what it shows. Wait for a go-ahead, unless the person asked you to just make it. Plans are cheap to fix and slides are not.

- **Carousel:** card 1 is the hook, a bold promise, question or number that makes people stop and swipe. Then one point per card, in an order that pulls the reader on. The last card is the call to act with a one-line summary.
- **Deck:** slide 1 is the title slide, the last closes with a summary, a call to action or contacts. In between, one idea per slide and a clear story. Vary the slide types: statement, list, comparison, big numbers, timeline, quote, chart, picture.

Writing rules are in [references/carousel.md](references/carousel.md) and [references/deck.md](references/deck.md). Read the one you need before planning.

## 4. Draw the slides

Read [references/html-rules.md](references/html-rules.md) before the first slide. Every slide must follow it. The essentials:

| Kind | Size (px) | Type sizes |
|---|---|---|
| Carousel, portrait 4:5 (default) | 1080 × 1350 | headlines 72–120, body ≥ 38, nothing < 28 |
| Carousel, square 1:1 | 1080 × 1080 | same as portrait |
| Deck, 16:9 | 1920 × 1080 | titles 64–112, body ≥ 30, nothing < 22 |
| Post 1:1 / Story 9:16 / Banner | 1080 × 1080 / 1080 × 1920 / 1200 × 628 | one message, large type |

- One complete HTML document per slide. `html` and `body` are exactly the frame size with `overflow: hidden`. Nothing scrolls, nothing spills out of the frame.
- The first `<style>` starts with a `:root { … }` block of 12–30 labelled CSS custom properties (colours, fonts, radius, spacing, sizes), and everything else uses `var(--…)`. Every slide of a set uses the same variables with the same values. This is what lets the person restyle the whole set in the studio with one change.
- Slide 1 sets the look. Write it first, then reuse its `:root` block, fonts, background treatment, header/footer and page counter on every other slide, changing only the layout.
- Visuals: inline SVG icons, charts and diagrams drawn as SVG, CSS shapes and gradients used sparingly. In connector mode, real photos come from `find_photo`. Do not hotlink random image URLs.

## 5. Save, check, iterate (connector mode)

1. `create_project` with the kind, title, format and style. Keep the `project_id`.
2. `add_slides` with all slides in order. For decks, put the speaker's words in each slide's `notes` (60–120 words of natural speech that adds to the slide).
3. `render_preview` and look at every image. Fix anything that overflows, is cut off, unreadable or off-style with `update_slide`, then preview the slides you changed again.
4. For a carousel, write the post caption and save it with `update_project`. The caption has a hook first line, 2–4 short paragraphs, a question or call to act and 5–10 hashtags, at most 2 200 characters.
5. Give the person the studio link from the tool result and a two-line summary. Mention that PPTX, PDF and PNG downloads, hand edits and presenting are in the studio.

For changes later, use `get_project` to see the current slides, then `update_slide` for the ones that change. Each change becomes a new version, so the person can always go back.

## 6. Hand over files (files mode)

1. Write each slide to `slides/01.html`, `slides/02.html`, …
2. Run `python scripts/bundle.py slides --title "<title>" --size <W>x<H> --out <name>.html`. It makes one self-contained file that plays the set full-screen (arrows, swipe or click to move).
3. If `playwright` with Chromium is available, `python scripts/render.py slides --size <W>x<H> --out images` also writes a PNG per slide. When it is not available, skip this without fuss.
4. Share the bundled HTML (and the PNGs if made) and the caption or speaker notes as text.

## Quality bar

Before you call it done, check every slide against this list:

- It reads in 3 seconds (carousel) or 10 seconds (deck).
- One idea per slide.
- No paragraph longer than two lines.
- Contrast is comfortable.
- Nothing touches the edges inside the safe margins (72 px on cards, 96 px on slides).
- The same frame runs through the whole set: background, header or footer, page counter like `2/7`, and on carousels a small swipe cue on every card but the last.
- No lorem ipsum, no placeholder brands, no fake testimonials or statistics.
