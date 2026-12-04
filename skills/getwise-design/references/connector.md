# The GETWISE.ME connector (MCP)

The connector is for chats without a terminal, such as Claude and ChatGPT in the browser or app. It is a remote MCP server at `https://getwise.me/api/mcp`. The person signs in with their GETWISE.ME account once, and the work then appears in their studio at https://getwise.me/studio.

Setting it up:

| Where | How |
|---|---|
| Claude | Settings → Connectors → Add custom connector → URL `https://getwise.me/api/mcp` |
| Claude Code | `claude mcp add --transport http getwise https://getwise.me/api/mcp`, or install the plugin from this repository |
| ChatGPT | Settings → Apps, with a connector at the same URL |

## Making things: `generate` and `get_job`

`generate` has the studio's own AI make the work, paid with the person's GETWISE.ME tokens or plan. It takes the same inputs as the CLI:

| Input | Values |
|---|---|
| `kind` | `carousel`, `deck`, `design`, `edit` |
| `prompt` | what to make or change, with every detail the person gave |
| `title` | optional |
| `count` | carousels and decks |
| `format` | carousels: `portrait`, `square` |
| `device` | designs: `desktop`, `laptop`, `tablet`, `mobile`, `email`, `post`, `story`, `banner` |
| `variants` | designs: 1–4 |
| `style_id`, `tone`, `language`, `source` | optional |
| `project_id` | edits; or designs, to add screens to an existing project |
| `slide` | edits: 1-based number of the page to change |

It answers at once with `job_id` and the studio `url`. Call `get_job` every 10–20 seconds until `status` is `done` or `failed`, then give the person the link.

On `plan-required` (no tokens and no plan) or `limit-reached` (not enough tokens for this job), tell the person to top up tokens at https://getwise.me/plans; no subscription is needed. Do not try to make the design another way.

## Other tools

| Tool | What it does |
|---|---|
| `list_projects` | Recent carousels, decks and designs with ids and links |
| `get_project` | A project as it is now: pages with titles, notes, formats (and html if asked) |
| `list_styles` | Saved styles, with ids for `style_id` |
| `render_preview` | Pictures of up to 10 pages, to check them |
| `update_project` | Rename a project, or set a carousel's caption |
| `remove_slide` | Take a page out |
| `capture_site` | The look of a website: colours, fonts, screenshots |
| `create_project`, `add_slides`, `update_slide`, `find_photo` | For writing pages by hand into a project, when the person asks for exactly that; the html rules are in [html-rules.md](html-rules.md) |

Tool names may carry a prefix such as `getwise:` depending on the app.
