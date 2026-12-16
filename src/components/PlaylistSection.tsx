import FullScreenSection from "@/components/FullScreenSection";
import ResistRule from "@/components/ResistRule";

const PlaylistSection = () => (
	<FullScreenSection id="playlist" field="alt" className="!pt-0">
		<ResistRule seed={11} tone="var(--alt-accent)" className="mb-(--section-y)" />
		<div className="grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
			<div className="lg:col-[1/6]">
				<h2 className="mb-4 text-[clamp(1.75rem,1.3rem_+_1.6vw,2.5rem)] font-[740] leading-[1.1] tracking-[-0.025em]">
					Currently listening
				</h2>
				<p className="max-w-112 text-lg leading-[1.6] text-alt-fg-2">
					Somehow Florence + the Machine and Wizkid ended up in the same
					playlist. It works. I don&apos;t question it.
				</p>
			</div>

			<div className="lg:col-[7/13]">
				<iframe
					data-testid="embed-iframe"
					title="Spotify playlist: Currently listening"
					className="block border-0"
					src="https://open.spotify.com/embed/playlist/7sPvRANlNjd2pqWM4J74my?utm_source=generator&theme=0"
					width="100%"
					height="352"
					allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
					loading="lazy"
				/>
			</div>
		</div>
	</FullScreenSection>
);

export default PlaylistSection;
