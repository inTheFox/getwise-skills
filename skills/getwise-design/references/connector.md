# The GETWISE.ME connector

The connector is a remote MCP server at `https://getwise.me/api/mcp`. The person signs in with their GETWISE.ME account once, and the work then appears in their studio at https://getwise.me/workshop.

The connector is set up once:

- **Claude:** Settings → Connectors → Add custom connector → URL `https://getwise.me/api/mcp`.
- **Claude Code:** `claude mcp add --transport http getwise https://getwise.me/api/mcp`, or install the plugin from this repository.
- **ChatGPT:** Settings → Apps → add the GETWISE.ME app, or a custom connector with the same URL.

## Tools

Tool names may appear with a prefix such as `getwise:` depending on the app. Slides are numbered from 1.

| Tool | What it does | Key inputs | Gives back |
|---|---|---|---|
| `list_styles` | The person's saved styles and brand kit | – | styles with `id`, name, palette, fonts, radius, brief, brand voice, logo `<img>` |
| `capture_site` | Takes the look of a website, to design in its style | `url` | title, palette, fonts, a description of the look, screenshots |
| `create_project` | Starts a carousel or deck in the studio | `kind` (`carousel` \| `deck`), `title`, `format` (`portrait` \| `square`, carousels), `style_id`, `topic`, `tone` | `project_id`, `url`, frame `width` × `height` |
| `add_slides` | Adds slides in order, at the end or at `position` | `project_id`, `slides: [{ html, notes? }]`, `position?` | the slides' numbers and titles, studio `url` |
| `update_slide` | Saves a new version of one slide | `project_id`, `slide`, `html?`, `notes?`, `hidden?` | the slide's number, title, version count |
| `remove_slide` | Takes a slide out of the set | `project_id`, `slide` | the remaining slides |
| `get_project` | The project as it is now | `project_id`, `include_html?` | title, kind, size, caption, slides with titles, notes and (if asked) HTML |
| `list_projects` | The person's recent carousels and decks | `kind?` | ids, titles, slide counts, links |
| `update_project` | Renames it or sets the carousel's caption | `project_id`, `title?`, `caption?` | – |
| `render_preview` | Draws slides to pictures for you to check | `project_id`, `from?`, `to?` (max 10 at a time) | one image per slide |
| `find_photo` | Finds an openly licensed photo for a slide and adds it to the project | `project_id`, `query` (in English, 2–6 words) | `src` to use in `<img>`, `credit` to show on the slide |

## Notes

- Limits: drawing previews and finding photos count against the person's GETWISE.ME daily limits. Preview the slides you changed, not the whole set every time.
- If a tool answers `auth-required`, ask the person to reconnect the connector. On `limit-reached`, say that today's limit is used up and point to https://getwise.me/plans. Do not retry in a loop.
- The studio link opens the project for the person only, and they can share it from there.
