---
name: getwise-design
description: Make carousels for social media, presentation decks and designs of websites and apps (landing pages, app screens, emails, posts, stories, banners) with the GETWISE.ME design studio. The studio's own AI makes them in variants, paid with the person's GETWISE.ME tokens or plan, then the result opens in the browser, ready to edit, present or download as PPTX, PDF or PNG. Use whenever the person asks for a carousel, slides, a deck, a pitch, a presentation, a website or landing page design, an app screen, a mockup, a UI, an email template, a post, a story, a banner or a cover, mentions GETWISE, or wants to change one they made there.
license: MIT
---

# GETWISE.ME design

The GETWISE.ME studio's own AI does the design work. Your job is to turn what the person wants into a precise request, start the work, follow it, and hand back the links. The work is paid with the person's GETWISE.ME tokens or plan, the same as in the studio on the site. No subscription is needed: tokens on the balance are enough.

## 1. Pick the route

1. **Terminal available** (Claude Code, Cursor, Codex or any agent that can run shell commands): use the `getwise` command line in `scripts/getwise.mjs`. It needs Node.js 18+. See [references/cli.md](references/cli.md).
2. **No terminal, but the GETWISE.ME connector is connected** (Claude or ChatGPT in the browser or app): use the connector's `generate` and `get_job` tools. See [references/connector.md](references/connector.md).
3. **Neither:** tell the person in two lines how to connect GETWISE.ME, using the `#connect` section of https://github.com/inTheFox/getwise-skills. Draw slides yourself only if the person explicitly asks for local HTML files without GETWISE; then follow [references/files.md](references/files.md).

Run the CLI as `node "<this skill's folder>/scripts/getwise.mjs" …`. Call it `getwise` below.

## 2. Make the request precise

The studio's AI reads your prompt, not the conversation, so put everything that matters into it. Ask at most one short round of questions, and only when the answer changes the result. Otherwise infer and start.

| Kind | Command | Put in the prompt |
|---|---|---|
| Carousel | `getwise create carousel "<prompt>" --count 7` | topic and angle, audience, platform, the action wanted at the end, facts and numbers to use, author name or @handle for the footer |
| Deck | `getwise create deck "<prompt>" --count 10` | topic, who listens and what they should decide, the story or sections, facts, presenter name and date |
| Site or app design | `getwise create design "<prompt>" --device desktop --variants 2` | what the product is and for whom, which screen (home, pricing, sign-in, dashboard…), sections and content, brand feel, references |

Options:
- `--format portrait|square` for carousels.
- `--device desktop|laptop|tablet|mobile|email|post|story|banner` for designs.
- `--tone business|inspiring|simple|academic|selling` for carousels and decks.
- `--style <id>` to use a saved style (`getwise styles` lists them).
- `--source <file>` to build from a text file such as an article, notes or a document.
- `--language ru|en`.
- `--title "…"`.
- `--project <id>` to add screens to an existing design.

Several screens of one product (home, catalogue, cart): make the first with `create design`, then add each next screen to the same project with `--project <id>` and a prompt that names the screen and says "in the same style as the existing screens".

## 3. Start, follow, hand over

1. Run the command.
   - On the first use the CLI opens the browser for the person to sign in to GETWISE.ME (email, Google, Yandex, VK, Telegram and others) and press **Allow**. Tell them that is what is happening.
   - The CLI opens the project in the browser right away, so the person sees the pages appear, and waits until the job is done. It prints progress, then `Ready: <link>`.
   - A carousel takes about 1–2 minutes, a deck 2–4 minutes, a design 1–2 minutes. Use a long command timeout (10 minutes) or `--no-wait`, then `getwise status <job_id>`.
2. When it is ready, give the person the link with a two-line summary of what was made. Mention that in the studio they can:
   - edit by hand or ask the studio's AI for changes;
   - draw the pictures with the **Дорисовать картинки** button ("Draw the pictures" in English; paid with tokens or the plan's picture limit);
   - present the deck;
   - download PPTX, PDF or PNG.
3. For changes, run `getwise edit <project_id> <number> "<what to change>"` for one card, slide or screen. For a new direction, run a new `create`.

## 4. When it stops

| Code | What to tell the person |
|---|---|
| `plan-required` (exit code 3) | The GETWISE.ME balance is empty and there is no plan. Tokens are enough, no subscription is needed: top up at https://getwise.me/plans. Do not try to make the design another way. |
| `limit-reached` (exit code 3) | There are not enough tokens for this job (or today's plan limits are used up). Top up tokens at https://getwise.me/plans, then run the same command again. |
| `busy` | Two jobs already run; wait for one. |
| Sign-in problems | `getwise login` again. `getwise logout` forgets this computer. |
| `failed` | Say so plainly. Pages that were ready are already in the project. Offer to try again. |

Never retry in a loop, and never print or ask for the person's password: the sign-in happens only on getwise.me in their browser.
