"use client";

import { Box, type BoxProps } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface FullScreenSectionProps extends BoxProps {
	children: ReactNode;
	/** Which ground the section sits on: the page ground, or the second field */
	field?: "ground" | "alt";
}

/** A full-bleed band holding a centred page column. */
const FullScreenSection = ({
	children,
	field = "ground",
	id,
	...boxProps
}: FullScreenSectionProps) => (
	<Box
		as="section"
		id={id}
		className={field === "alt" ? "on-alt" : undefined}
		background={field === "alt" ? "alt.ground" : "bg"}
		color={field === "alt" ? "alt.fg" : "fg"}
	>
		<Box
			maxWidth="page"
			marginX="auto"
			paddingX="gutter"
			paddingY="section"
			{...boxProps}
		>
			{children}
		</Box>
	</Box>
);

export default FullScreenSection;
