import { siteURL } from "@/site-config";

export function GET() {
	return new Response(`User-agent: *\nAllow: /\nSitemap: ${siteURL}/sitemap.xml\n`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
}
