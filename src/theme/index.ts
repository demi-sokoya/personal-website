import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

/*
 * The adire theme. The palette is fixed; the semantic tokens flip with the
 * colour mode. Dark is the designed look (the _dark values below) (indigo ground, cloth for the
 * second field). Light is its negative: cloth ground, indigo for the second
 * field, like the same cloth seen from the other side of the resist.
 */

const config = defineConfig({
	globalCss: {
		html: {
			scrollPaddingTop: "4.5rem",
			background: "bg",
			scrollbarColor: "{colors.scrollbar.thumb} {colors.scrollbar.track}",
			"@media (prefers-reduced-motion: no-preference)": {
				scrollBehavior: "smooth",
			},
		},
		body: {
			fontFamily: "body",
			background: "bg",
			color: "fg",
			fontSize: "100%", // inherits the browser default (16px) and respects user preference
			lineHeight: 1.6,
			fontVariantNumeric: "tabular-nums",
		},
		"html, body": { WebkitFontSmoothing: "antialiased" } as never,
		"::selection": { background: "indigo.700", color: "cloth" },
		":focus-visible": {
			outline: "2px solid {colors.turmeric}",
			outlineOffset: "3px",
			borderRadius: "2px",
		},
		".on-alt :focus-visible": { outlineColor: "{colors.alt.focus}" },
		a: { textUnderlineOffset: "0.2em", textDecorationThickness: "1px" },
		"h1, h2, h3": {
			fontFamily: "display",
			fontStretch: "112%",
			textWrap: "balance",
		},
		p: { textWrap: "pretty" },
		".skip-link": {
			position: "absolute",
			left: "1rem",
			top: "-4rem",
			zIndex: 200,
			background: "turmeric",
			color: "indigo.900",
			padding: "0.75rem 1rem",
			fontWeight: 700,
			textDecoration: "none",
		},
		".skip-link:focus": { top: "1rem" },
		".contact-row .contact-value": { textDecorationThickness: "1px" },
		".contact-row:hover .contact-value": { textDecorationThickness: "3px" },
		/* Resume and Listening share the second field; cover the sub-pixel seam
		   where the page ground could show through between them */
		"#playlist": {
			position: "relative",
			boxShadow: "0 -2px 0 {colors.alt.ground}",
		},
	},
	theme: {
		tokens: {
			colors: {
				// Indigo, from the dye vat: deepest ground to mid panel
				indigo: {
					950: { value: "#0f1532" },
					900: { value: "#141b3d" },
					800: { value: "#1c2760" },
					700: { value: "#2c3d8f" },
				},
				// Undyed cotton: the resist line and the second field
				cloth: { DEFAULT: { value: "#eef0f5" }, deep: { value: "#e2e6f0" } },
				ink: { DEFAULT: { value: "#141b3d" }, soft: { value: "#3d4a7a" } },
				onIndigo: { DEFAULT: { value: "#eef0f5" }, soft: { value: "#b4bee0" } },
				// The one warm thread: primary actions only
				turmeric: {
					DEFAULT: { value: "#f2b437" },
					hover: { value: "#f7c65e" },
				},
			},
			fonts: {
				display: { value: '"Archivo Variable", "Arial Narrow", sans-serif' },
				heading: { value: '"Archivo Variable", "Arial Narrow", sans-serif' },
				body: {
					value: '"Atkinson Hyperlegible Next Variable", system-ui, sans-serif',
				},
			},
			sizes: { page: { value: "75rem" } },
			spacing: {
				gutter: { value: "clamp(1.25rem, 4vw, 3rem)" },
				section: { value: "clamp(4.5rem, 10vw, 8rem)" },
			},
			easings: { out: { value: "cubic-bezier(0.16, 1, 0.3, 1)" } },
		},
		semanticTokens: {
			colors: {
				// These replace Chakra's own bg, fg and border so its components follow
				bg: {
					DEFAULT: {
						value: {
							base: "{colors.cloth}",
							_light: "{colors.cloth}",
							_dark: "{colors.indigo.900}",
						},
					},
					deep: {
						value: {
							base: "{colors.cloth.deep}",
							_light: "{colors.cloth.deep}",
							_dark: "{colors.indigo.950}",
						},
					},
				},
				fg: {
					DEFAULT: {
						value: {
							base: "{colors.ink}",
							_light: "{colors.ink}",
							_dark: "{colors.onIndigo}",
						},
					},
					muted: {
						value: {
							base: "{colors.ink.soft}",
							_light: "{colors.ink.soft}",
							_dark: "{colors.onIndigo.soft}",
						},
					},
				},
				border: {
					DEFAULT: {
						value: {
							base: "rgba(20, 27, 61, 0.18)",
							_light: "rgba(20, 27, 61, 0.18)",
							_dark: "rgba(238, 240, 245, 0.2)",
						},
					},
				},
				// The second field: cloth in dark mode, indigo in light
				alt: {
					ground: {
						value: {
							base: "{colors.indigo.900}",
							_light: "{colors.indigo.900}",
							_dark: "{colors.cloth}",
						},
					},
					fg: {
						value: {
							base: "{colors.onIndigo}",
							_light: "{colors.onIndigo}",
							_dark: "{colors.ink}",
						},
					},
					muted: {
						value: {
							base: "{colors.onIndigo.soft}",
							_light: "{colors.onIndigo.soft}",
							_dark: "{colors.ink.soft}",
						},
					},
					rule: {
						value: {
							base: "rgba(238, 240, 245, 0.2)",
							_light: "rgba(238, 240, 245, 0.2)",
							_dark: "rgba(20, 27, 61, 0.18)",
						},
					},
					accent: {
						value: {
							base: "#8b98d0",
							_light: "#8b98d0",
							_dark: "{colors.indigo.700}",
						},
					},
					focus: {
						value: {
							base: "{colors.turmeric}",
							_light: "{colors.turmeric}",
							_dark: "{colors.indigo.700}",
						},
					},
				},
				pattern: {
					bg: {
						value: {
							base: "{colors.cloth.deep}",
							_light: "{colors.cloth.deep}",
							_dark: "{colors.indigo.800}",
						},
					},
					line: {
						value: {
							base: "{colors.indigo.700}",
							_light: "{colors.indigo.700}",
							_dark: "{colors.cloth}",
						},
					},
				},
				plate: {
					bg: {
						value: {
							base: "#ffffff",
							_light: "#ffffff",
							_dark: "{colors.cloth}",
						},
					},
					edge: {
						value: {
							base: "rgba(20, 27, 61, 0.18)",
							_light: "rgba(20, 27, 61, 0.18)",
							_dark: "transparent",
						},
					},
				},
				scrollbar: {
					thumb: {
						value: {
							base: "{colors.ink.soft}",
							_light: "{colors.ink.soft}",
							_dark: "{colors.indigo.700}",
						},
					},
					track: {
						value: {
							base: "{colors.cloth.deep}",
							_light: "{colors.cloth.deep}",
							_dark: "{colors.indigo.950}",
						},
					},
				},
			},
		},
	},
});

export const system = createSystem(defaultConfig, config);
