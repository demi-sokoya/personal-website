import AdirePattern from "@/components/AdirePattern";

/** A standalone study page for the mirrored adire tile, separate from the site. */
const PatternStudy = () => (
	<main className="mx-auto grid max-w-(--page-max) items-start gap-x-12 gap-y-12 px-(--gutter) py-16 lg:grid-cols-12">
		<div className="lg:col-[1/5]">
			<h1 className="mb-5 text-[clamp(2rem,1.4rem_+_2vw,3rem)] font-[760] leading-none tracking-[-0.03em]">
				One tile, mirrored
			</h1>
			<p className="mb-10 text-[1.0625rem] text-fg-2">
				Each tile is flipped left to right from its neighbour in the row and top to
				bottom from its neighbour in the column. Shapes drawn against an edge close
				up with their reflection, so quarter rings become rings and half leaves
				become leaves.
			</p>

			<h2 className="mb-3 text-xl font-[720]">The tile</h2>
			<AdirePattern size={1} className="mb-10 max-w-40" />

			<h2 className="mb-3 text-xl font-[720]">Two by two, seams shown</h2>
			<AdirePattern size={2} showSeams className="max-w-80" />
		</div>

		<div className="lg:col-[5/13]">
			<AdirePattern size={8} />
		</div>
	</main>
);

export default PatternStudy;
