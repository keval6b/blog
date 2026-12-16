import { readFileSync } from "node:fs";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import rehypeExternalLinks from "rehype-external-links";
import rehypeKatex from "rehype-katex";
import rehypeUnwrapImages from "rehype-unwrap-images";
import remarkDirective from "remark-directive";
import remarkMath from "remark-math";
import { rehypeTableScroll } from "./src/plugins/rehype-table-scroll";
import { remarkAdmonitions } from "./src/plugins/remark-admonitions";
import { remarkHasMath } from "./src/plugins/remark-has-math";
import { remarkMermaid } from "./src/plugins/remark-mermaid";
import { remarkReadingTime } from "./src/plugins/remark-reading-time";
import { expressiveCodeOptions, siteURL } from "./src/site.config";

export default defineConfig({
	site: siteURL,
	output: "static",
	server: { port: 1313 },
	trailingSlash: "always",
	image: { domains: ["webmention.io"] },
	build: { inlineStylesheets: "always" },
	integrations: [expressiveCode(expressiveCodeOptions), icon(), mdx()],
	markdown: {
		processor: unified({
			rehypePlugins: [
				rehypeUnwrapImages,
				rehypeTableScroll,
				rehypeKatex,
				[rehypeExternalLinks, { rel: ["nofollow", "noreferrer"], target: "_blank" }],
			],
			remarkPlugins: [
				remarkMermaid,
				remarkReadingTime,
				remarkDirective,
				remarkAdmonitions,
				remarkMath,
				remarkHasMath,
			],
			remarkRehype: { footnoteLabelProperties: { className: [""] } },
		}),
	},
	prefetch: true,
	vite: {
		optimizeDeps: { include: ["mermaid"], exclude: ["@resvg/resvg-js"] },
		plugins: [
			tailwindcss(),
			{
				name: "vite-plugin-raw-fonts",
				transform(_source, id) {
					if (id.endsWith(".ttf")) {
						return { code: `export default ${JSON.stringify([...readFileSync(id)])}`, map: null };
					}
				},
			},
		],
	},
});
