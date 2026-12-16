import { projects, type GhostCard, type Project } from "@/data";
import FullScreenSection from "../FullScreenSection";
import ProjectEntry from "./ProjectEntry";
import { sectionHeading } from "@/components/styles";

function isGhostCard(item: Project | GhostCard): item is GhostCard {
	return (item as GhostCard).ghost === true;
}

const featured = projects.find(
	(p): p is Project => !isGhostCard(p) && p.featured,
);
const regular = projects.filter(
	(p): p is Project => !isGhostCard(p) && !p.featured,
);
const ghosts = projects.filter(isGhostCard);

const ProjectsSection = () => (
	<FullScreenSection id="work" className="!pt-12 md:!pt-16">
		<div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 border-t border-rule pt-8 md:mb-18">
			<h2 className={sectionHeading}>Selected work</h2>
			<p className="text-[1.0625rem] text-fg-2">
				Each one designed and built by me.
			</p>
		</div>

		<div className="flex flex-col gap-18 md:gap-28">
			{featured && <ProjectEntry project={featured} lead />}
			{regular.map((p, i) => (
				<ProjectEntry key={p.id} project={p} flip={i % 2 === 0} />
			))}
		</div>

		{ghosts.map((g, i) => (
			<div
				key={`ghost-${i}`}
				className="mt-18 border-y border-dashed border-rule py-5 text-[1.0625rem] text-fg-2 md:mt-24">
				Next project: {g.label.toLowerCase()}.
			</div>
		))}
	</FullScreenSection>
);

export default ProjectsSection;
