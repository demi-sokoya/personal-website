import AdirePattern from "@/components/AdirePattern";

/*
 * The social preview card, 1200 x 630. Rendered on the dev server at /og
 * and screenshotted into public/og-image.png; it is not part of the
 * production site. It echoes the hero: the headline on the indigo ground
 * on the left, and a full-height panel of the mirrored adire field on the
 * right (6 x 8 tiles, close to the hero's tile size at this scale).
 */
const OgCard = () => (
	<div className="relative flex h-[630px] w-[1200px] overflow-hidden bg-ground text-fg">
		<div className="flex flex-1 flex-col justify-center pr-16 pl-20">
			<div className="mb-6 font-display text-[30px] font-[760] tracking-[-0.01em] text-fg-2 [font-stretch:112%]">
				Demi Sokoya
			</div>
			<h1 className="mb-8 text-[76px] font-[780] leading-[0.98] tracking-[-0.035em]">
				I design interfaces, then build them myself.
			</h1>
			<div className="text-[28px] leading-[1.35] text-fg-2 text-balance">
				Front-end developer and UX designer, based in Lagos.
			</div>
		</div>

		<AdirePattern
			columns={6}
			rows={8}
			className="h-[630px] w-[472.5px] shrink-0 border-l border-rule"
		/>
	</div>
);

export default OgCard;
