# Screens of websites and apps

Rules for a screen written by hand, and a checklist for the prompt you give the studio.

## What to put in a prompt for the studio

| What | Example |
|---|---|
| The product, the audience and the one job of this screen | A coffee-to-go app for office workers: order ahead and skip the queue |
| The screen and its sections, in order | Home: greeting, nearest café, popular drinks, current order, bottom tab bar |
| Real content | Names, prices, numbers, the brand name; the studio writes believable copy if none is given |
| Brand feel | Calm and premium; warm neutrals; rounded; or a reference site |
| The device | `desktop` for a landing page, `mobile` for an app screen, `email` for a newsletter |

## Writing a screen by hand

- **Page:** a full document. A desktop page is 1440 wide and a phone screen 390 wide, as tall as the content needs. Use real navigation, buttons and states. These are product screens, not slides.
- **Style variables:** a `:root` palette (`--bg`, `--surface`, `--text`, `--muted`, `--accent`…) with AA contrast, used through `var()`.
- **Fonts:** one or two Google Fonts families, with a clear type scale.
- **Spacing:** a 4 px spacing scale.
- **Layout:** CSS grid and flex, with media queries so the page also holds below its width.
- **Content:** real, specific copy in the person's language. No lorem ipsum and no `[Name]` placeholders.
- **Icons and charts:** inline SVG.
- **Photos:** only with `find_photo` (connector) or the person's own images.
- **Scripts:** small vanilla JS for tabs, menus and sliders. The page must look complete in its first frame. No external scripts except Google Fonts.
