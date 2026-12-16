/** Shared style objects for the adire world. */

export const primaryButton = {
	display: "inline-flex",
	alignItems: "center",
	gap: "0.625rem",
	background: "turmeric",
	color: "indigo.900",
	fontWeight: 700,
	fontSize: "1.0625rem",
	paddingX: "1.5rem",
	paddingY: "0.9rem",
	textDecoration: "none",
	transition: "background 0.2s {easings.out}",
	_hover: { background: "turmeric.hover", textDecoration: "none" },
} as const;

export const secondaryButton = {
	display: "inline-flex",
	alignItems: "center",
	gap: "0.625rem",
	color: "fg",
	fontWeight: 700,
	fontSize: "1.0625rem",
	paddingX: "1.5rem",
	paddingY: "0.9rem",
	border: "1.5px solid {colors.fg}",
	textDecoration: "none",
	transition: "background 0.2s {easings.out}, color 0.2s {easings.out}",
	_hover: {
		background: "fg",
		color: "bg",
		textDecoration: "none",
	},
} as const;

export const sectionHeading = {
	as: "h2",
	fontSize: "clamp(2.25rem, 1.5rem + 2.6vw, 3.5rem)",
	fontWeight: 760,
	letterSpacing: "-0.03em",
	lineHeight: 1,
} as const;
