import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseDocument, stringify } from "yaml";
import { getDraftPreviewId } from "../src/data/draft-preview.ts";
import { siteURL } from "../src/site-url.mjs";

const [action, name] = process.argv.slice(2);
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name ?? "")) {
	throw new Error("Use a post name such as my-new-post.");
}

const posts = new URL("../src/content/post/", import.meta.url);
const bundle = new URL(`${name}/`, posts);
const indexFile = new URL("index.md", bundle);
const file = [
	new URL(`${name}.md`, posts),
	indexFile,
	new URL(`${name}.mdx`, posts),
	new URL("index.mdx", bundle),
].find(existsSync);

if (action === "new") {
	if (file || existsSync(bundle)) throw new Error(`A post named ${name} already exists.`);
	const title = name.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
	const frontmatter = stringify({
		title,
		publishDate: new Date().toISOString().slice(0, 10),
		draft: true,
		description: "",
		tags: [],
	});
	mkdirSync(bundle);
	writeFileSync(indexFile, `---\n${frontmatter}---\n\n`, { flag: "wx" });
	console.log(`src/content/post/${name}/index.md\nLocal preview: http://localhost:1313/drafts/${name}/`);
} else if (action === "share" || action === "unshare") {
	if (!file) throw new Error(`No post found for ${name}.`);
	const text = readFileSync(file, "utf8");
	const match = /^---\r?\n([\s\S]*?)\r?\n---(?=\r?\n|$)/.exec(text);
	if (!match) throw new Error(`Missing YAML front matter in ${name}.`);
	const frontmatter = parseDocument(match[1]);
	if (frontmatter.errors.length) throw frontmatter.errors[0];
	if (frontmatter.get("draft") !== true) throw new Error("Set draft: true to manage a preview link.");
	const current = frontmatter.get("preview");

	if (action === "share") {
		const slug = frontmatter.get("slug");
		const preview = getDraftPreviewId(slug ? String(slug) : name, current);
		if (!preview) throw new Error(`Remove preview: false from ${name} to enable its preview link.`);
		console.log(`${siteURL}/drafts/${preview}/`);
	} else if (current !== false) {
		frontmatter.set("preview", false);
		writeFileSync(file, `---\n${frontmatter}---${text.slice(match[0].length)}`);
	}
} else {
	throw new Error("Use new, share, or unshare.");
}
