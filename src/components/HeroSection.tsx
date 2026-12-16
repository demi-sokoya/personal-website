import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faDownload } from "@fortawesome/free-solid-svg-icons";
import AdirePattern from "@/components/AdirePattern";
import { primaryButton, secondaryButton } from "@/components/styles";

/*
 * The hero runs on the page's twelve-column module with no gutter between
 * columns. The right five columns hold the mirrored adire field.
 */
const HeroSection = () => (
	<section id="top" className="bg-ground">
		<div className="mx-auto grid max-w-(--page-max) items-center gap-y-12 px-(--gutter) pt-30 pb-16 md:pt-36 md:pb-22 lg:grid-cols-12">
			<div className="lg:col-[1/8] lg:pr-14">
				<h1 className="mb-8 text-[clamp(2.5rem,1.2rem_+_4vw,4.75rem)] font-[780] leading-[0.98] tracking-[-0.035em]">
					I design interfaces, then build them myself.
				</h1>

				<p className="mb-11 max-w-136 text-lg leading-[1.55] text-fg-2 md:text-xl">
					Front-end developer and UX designer, based in Lagos. I design in
					Figma and ship the same interface in React, so nothing gets lost
					between the two.
				</p>

				<div className="flex flex-col flex-wrap gap-4 sm:flex-row">
					<a href="#work" className={primaryButton}>
						See the work
						<FontAwesomeIcon icon={faArrowDown} />
					</a>
					<a href="/demi_sokoya_resume.pdf" download className={secondaryButton}>
						<FontAwesomeIcon icon={faDownload} />
						Download resume
					</a>
				</div>
			</div>

			{/* The mirrored adire field: one tile, flipped across an 8 x 8 grid */}
			<div className="max-lg:hidden lg:col-[8/13]">
				<AdirePattern size={8} className="border border-rule" />
			</div>
			<AdirePattern columns={8} rows={4} className="border border-rule lg:hidden" />
		</div>
	</section>
);

export default HeroSection;
