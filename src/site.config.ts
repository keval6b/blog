import type { SiteConfig } from "@/types";
import type { AstroExpressiveCodeOptions } from "astro-expressive-code";

export { siteURL } from "./site-url.mjs";

export const siteConfig: SiteConfig = {
	author: "Keval Kapdee",
	date: {
		locale: "en-GB",
		options: { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
	},
	description: "Hey there, welcome to my blog! You’re in for a whirlwind of my adventures and insights. I hope you find it both useful and entertaining.",
	lang: "en-GB",
	ogLocale: "en_GB",
	sortPostsByUpdatedDate: false,
	title: "Keval’s Blog",
	profile: {
		name: "Keval Kapdee",
		github: "https://github.com/keval6b",
		linkedin: "https://linkedin.com/in/keval-kapdee",
		avatar: "/img/icon.png",
	},
};

export const menuLinks = [
	{ path: "/", title: "Home" },
	{ path: "/posts/", title: "Posts" },
	{ path: "/search/", title: "Search" },
];

export const expressiveCodeOptions: AstroExpressiveCodeOptions = {
	shiki: { langAlias: { postgresql: "sql", nft: "text", conf: "ini" } },
	styleOverrides: {
		borderRadius: "4px",
		codeBackground: ({ theme }) => (theme.type === "light" ? "#f0e9d6" : "#1a1715"),
		codeFontFamily: "var(--font-mono)",
		codeFontSize: "0.875rem",
		codeLineHeight: "1.7142857rem",
		codePaddingInline: "1rem",
		frames: {
			editorActiveTabBackground: ({ theme }) => (theme.type === "light" ? "#f0e9d6" : "#1a1715"),
			editorTabBarBackground: ({ theme }) => (theme.type === "light" ? "#ebe3cd" : "#15120e"),
			frameBoxShadowCssValue: "none",
			terminalBackground: ({ theme }) => (theme.type === "light" ? "#f0e9d6" : "#1a1715"),
			terminalTitlebarBackground: ({ theme }) => (theme.type === "light" ? "#ebe3cd" : "#15120e"),
		},
		uiLineHeight: "inherit",
	},
	themeCssSelector(theme, { styleVariants }) {
		if (styleVariants.length >= 2) {
			const baseTheme = styleVariants[0]?.theme;
			const altTheme = styleVariants.find((v) => v.theme.type !== baseTheme?.type)?.theme;
			if (theme === baseTheme || theme === altTheme) return `[data-theme='${theme.type}']`;
		}
		return `[data-theme="${theme.name}"]`;
	},
	themes: ["min-dark", "min-light"],
	useThemedScrollbars: false,
};
