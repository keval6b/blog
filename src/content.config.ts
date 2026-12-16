import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { draftPreviewIdPattern } from "./data/draft-preview";

const post = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/post" }),
	schema: ({ image }) => z.object({
		title: z.string().min(1),
		description: z.string().default(""),
		publishDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		draft: z.boolean().default(false),
		preview: z.union([z.string().regex(draftPreviewIdPattern), z.literal(false)]).optional(),
		tags: z.array(z.string()).default([])
			.transform((tags) => [...new Set(tags.map((tag) => tag.trim().toLowerCase().replace(/\s+/g, "-")))]),
		coverImage: z.object({ alt: z.string(), src: image() }).optional(),
		externalUrl: z.url().optional(),
		ogImage: z.string().optional(),
	}),
});

export const collections = { post };
