import { createHash } from "node:crypto";

export const draftPreviewIdPattern = /^[a-f0-9]{32}$/;

export function getDraftPreviewId(postId: string, preview: unknown): string | undefined {
	if (preview === false) return undefined;
	if (preview === undefined) {
		return createHash("sha256").update(`draft:${postId}`).digest("hex").slice(0, 32);
	}
	if (typeof preview !== "string" || !draftPreviewIdPattern.test(preview)) {
		throw new Error(`Invalid preview value in ${postId}. Use a 32-character hex ID or false.`);
	}
	return preview;
}
