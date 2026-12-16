# Keval’s Blog

The site uses Astro. Run `bun install --frozen-lockfile` to install dependencies from `bun.lock`. Use Node.js 24 for Wrangler and its dependency install hooks.

| Command | What it does |
| --- | --- |
| `bun run dev` | Run the live preview on `http://localhost:1313`. Use `--port 4321` to pick another port. |
| `bun run build` | Check types and build the static site and search index into `dist/`. |
| `bun run preview` | Build and serve the production output locally, including search. |
| `bun run new my-post` | Create a Markdown draft in `src/content/post/my-post/index.md`. |

## Editing in MarkText

Open a post's `index.md` directly or open `src/content/post` in [MarkText](https://marktext.me/) to browse all the posts. In **Preferences → Image**, set:

- Select **Copy to folder** for inserted images.
- Enable **Prefer relative directory** and choose **Relative to file**.
- Set **Relative folder name** to `images`.

Create a draft with `bun run new my-post` or open an existing post's `index.md`. Paste a screenshot into the post and MarkText will save it to that post's `images/` folder and add a relative Markdown link. Add descriptive alt text and commit the post and image files together. Use fenced `mermaid` blocks for diagrams and `bun run dev` to preview the post on the site.

Keep new post images inside the post's folder. `public/img` contains the shared avatar and links that preserve existing public image URLs.

## Drafts and publishing

1. Leave `draft: true` while writing. With `bun run dev`, open `/drafts/my-post/` locally. Pushing the draft to `main` includes its unlisted preview in the next Cloudflare deploy.
2. Run `bun run share my-post` to print the stable preview URL. This command only reads the post. The default URL is derived from the post slug, so editing the draft and pushing again updates the same preview. An existing `preview` ID in front matter takes precedence.
3. Set `preview: false` to keep a draft local. `bun run unshare my-post` sets that field for you. Deploy again to take the preview offline. To publish the post, set `draft: false` and deploy on or after its `publishDate`. It will appear at `/posts/my-post/`.

Share links are unlisted. Anyone with the URL can open them. Shared drafts stay out of the homepage, post and tag archives, search, RSS, and sitemap. The source files are readable by anyone with repository access.

## Deployment

Connect `keval6b/blog` to a Worker named `keval6b-blog` through [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/). Use these settings.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `bun install --frozen-lockfile && bun run build` |
| Deploy command | `bun run deploy` |
| Build variable | `SKIP_DEPENDENCY_INSTALL=1` |
| Enable Preview Builds | Off |

Cloudflare reads the Bun version from `package.json` and serves `dist/` using the static asset settings in `wrangler.jsonc`. Attach `keval6b.com` as the Worker's [custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). Draft links use this domain.
