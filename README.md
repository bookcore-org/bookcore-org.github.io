# bookcore.org

The public website of BookCore: plain HTML and CSS, made with SvelteKit.

| Command | What it does |
|---|---|
| `npm ci` | Installs what the site is built with (Node 26 or later) |
| `npm run show` | Builds the draft and serves it at http://localhost:4190 |
| `npm run build` | Builds the finished site; refuses while anything is still marked “To decide” |
| `npm test` | Checks every page of the last build, in Chrome |

The words are in `messages/en-US.json`. Each push to `main` publishes the draft, which asks search engines to leave it
out (`.github/workflows/pages.yml`).
