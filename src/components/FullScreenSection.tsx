import type { ComponentProps, ReactNode } from "react";

interface FullScreenSectionProps extends ComponentProps<"div"> {
	children: ReactNode;
	/** Which ground the section sits on: the page ground, or the second field */
	field?: "ground" | "alt";
}

/** A full-bleed band holding a centred page column. */
const FullScreenSection = ({
	children,
	field = "ground",
	id,
	className = "",
	...rest
}: FullScreenSectionProps) => (
	<section
		id={id}
		className={
			field === "alt"
				? "on-alt bg-alt-ground text-alt-fg"
				: "bg-ground text-fg"
		}>
		<div
			className={`mx-auto max-w-(--page-max) px-(--gutter) py-(--section-y) ${className}`}
			{...rest}>
			{children}
		</div>
	</section>
);

export default FullScreenSection;
