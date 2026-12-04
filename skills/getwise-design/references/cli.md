# The getwise command line

`scripts/getwise.mjs` is a single file. It needs Node.js 18 or newer and no packages. Run it as `node <path>/getwise.mjs <command>`.

## Sign-in

- The first command that needs the account opens the browser at getwise.me. The person signs in with e-mail, Google, Yandex, VK, Telegram or another way the site offers, and presses **Allow**. The CLI receives the answer on `127.0.0.1` and keeps the keys in `~/.getwise/credentials.json`.
- Keys refresh by themselves. If they were revoked, the browser opens again.
- `getwise login` signs in again on purpose, and `getwise logout` forgets this computer.
- In a terminal without a browser, the CLI prints the address to open.

## Commands

| Command | What it does |
|---|---|
| `create carousel "<prompt>" [--count N] [--format portrait\|square] [--tone T]` | Plan, cards and post caption by the studio's AI |
| `create deck "<prompt>" [--count N] [--tone T]` | Plan, slides and speaker notes |
| `create design "<prompt>" [--device D] [--variants 1-4] [--project ID]` | Screens of a site or an app (or an email, post, story or banner) in variants, side by side on one canvas |
| `edit <project_id> <number> "<change>"` | A new version of one card, slide or screen, made by the studio's AI |
| `status <job_id>` | Where a job is (the CLI follows its own jobs by itself) |
| `list [--kind carousel\|deck\|design]` | Recent projects with ids and links |
| `styles` | Saved styles, with their ids for `--style` |
| `open <project_id>` | Opens the project in the browser |
| `whoami` | The signed-in account |

Common options for `create`:
- `--title "…"`
- `--style <id>`
- `--language ru|en|…`
- `--source <text file>`
- `--no-open`: do not open the browser
- `--no-wait`: return right after starting
- `--json`: print the final job as JSON

## Devices

| Device | Frame |
|---|---|
| `desktop` | 1440 wide, as tall as the content |
| `laptop` | 1280 wide |
| `tablet` | 834 wide |
| `mobile` | 390 wide |
| `email` | 640 wide |
| `post` | 1080×1080 |
| `story` | 1080×1920 |
| `banner` | 1200×628 |

## Output and exit codes

The CLI prints `Project: <link>` at once, `… <stage> done/total` while it works, then `Ready: <link>` or `Failed: <reason> (<code>)`.

| Exit code | Meaning |
|---|---|
| 0 | Done |
| 2 | The job failed (pages that were ready are saved) |
| 3 | `plan-required` (no tokens and no plan) or `limit-reached` (not enough tokens for this job): point the person to https://getwise.me/plans to top up tokens; no subscription is needed |
| 1 | Anything else (bad arguments, no connection) |

`GETWISE_URL` points the CLI at another GETWISE.ME address (for testing). `GETWISE_NO_BROWSER=1` stops it from opening a browser.
