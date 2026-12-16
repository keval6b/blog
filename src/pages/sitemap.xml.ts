import { getPublishedPosts, getPostHref } from "@/data/post";
import { siteURL } from "@/site-config";

export async function GET() {
	const posts = await getPublishedPosts();
	const paths = ["/", "/posts/", ...posts.filter(({ data }) => !data.externalUrl).map(getPostHref)];
	const entries = paths.map((path) => {
		const url = new URL(path, siteURL).href.replaceAll("&", "&amp;");
		return `  <url><loc>${url}</loc></url>`;
	});
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
}
