# HTML rules for every slide

These rules make a slide render the same in a browser, in the GETWISE.ME studio and when it is turned into a picture, PPTX or PDF.

## Document

- A full document: `<!DOCTYPE html><html lang="…"><head><meta charset="utf-8">…</head><body>…</body></html>`.
- `html, body { margin: 0; width: Wpx; height: Hpx; overflow: hidden; }`, using the exact frame size of the set.
- Everything lives inside one root element that fills the frame, positioned with flex or grid. Do not rely on the window size and do not use `vw` or `vh`.
- No scripts are needed. If you add one, the slide must look finished without it, because pictures are taken without waiting for animation.
- No motion on carousel cards. On deck slides, at most a subtle entrance, and the final state must be visible on load.
- The whole slide stays under 300 KB. Never embed large base64 images.

## Style variables (required)

The first rule of the first `<style>` is a `:root` block with every design value of the set as a custom property, 12–30 of them. Put one per line, each followed by a short label in a comment written in the language of the slide text:

```css
:root {
  --bg: #0f1115;            /* Background */
  --surface: #1a1d24;       /* Cards */
  --text: #f4f1ea;          /* Text */
  --muted: #a3a8b3;         /* Secondary text */
  --accent: #e8572a;        /* Accent */
  --line: #2a2e37;          /* Lines */
  --font-head: "Unbounded", system-ui, sans-serif;  /* Heading font */
  --font-body: "Inter", system-ui, sans-serif;      /* Body font */
  --radius: 28px;           /* Corners */
  --pad: 88px;              /* Margins */
  --title: 104px;           /* Headline size */
  --body: 40px;             /* Text size */
}
```

- Use plain values: hex colours, px sizes and font names. Never put `var()` or `calc()` inside the `:root` values.
- The rest of the CSS uses `var(--…)` and never repeats those values as literals.
- Every slide of the set has the same names and values. In the studio, changing one variable restyles the whole set.

## Fonts

- Use Google Fonts through one `<link>` in `<head>`, with at most two families and the weights you use. Always include a system fallback in the font stack.
- For Cyrillic text, pick families that have Cyrillic, for example Inter, Manrope, Montserrat, Unbounded, Rubik, PT Serif, Playfair Display, Onest, Golos Text or Raleway.

## Pictures

- **Icons, charts, diagrams, arrows:** inline `<svg>` using the CSS variables for colour (`fill="currentColor"` or `style="fill: var(--accent)"`). Charts must be drawn from real numbers the person gave you.
- **Photos (connector mode):** `find_photo` returns a ready `src` from openly licensed photos. Use it as `<img src="…" alt="…">` with `object-fit: cover` and put the credit it returns in small type on the slide.
- **Photos (files mode):** use only images the person supplied. Otherwise design without photos: type, shapes, SVG illustration and colour fields can carry a slide.
- Never draw or invent a company's logo. A brand logo comes from the person's saved style (`list_styles` gives the exact `<img>` to use) or from the person.

## Layout

- **Safe margins:** at least 72 px on carousel cards and 96 px on deck slides.
- **Hierarchy:** one dominant element per slide (headline, number or picture), then at most two levels below it.
- **Contrast:** body text needs at least 4.5:1 against its background, and large headlines at least 3:1.
- **Frame:**
  - Every card or slide but the first shows a small page counter (`2/7`) and, if the person gave one, their name or @handle.
  - On carousels, add a small swipe cue (`→`) near the right edge of every card but the last.
- **Never on a slide:**
  - navigation, buttons, forms, cookie bars or footers of a website;
  - text that overflows its box;
  - text smaller than the minimum for the format.
