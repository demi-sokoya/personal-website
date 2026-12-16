import Image from "next/image";
import type { Project } from "@/data";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

interface ProjectEntryProps {
	project: Project;
	/** The lead project gets the wider plate */
	lead?: boolean;
	/** Put the screenshot on the right */
	flip?: boolean;
}

const ledgerRow = "grid grid-cols-[7.5rem_1fr] gap-4 border-t border-rule py-3";
const entryLink =
	"inline-flex items-center gap-2 font-bold text-fg underline decoration-1 hover:decoration-[3px]";

const yearOf = (tag: string) => tag.match(/\d{4}/)?.[0] ?? tag;
const hostOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const ProjectEntry = ({ project, lead = false, flip = false }: ProjectEntryProps) => {
	const plateCols = lead ? "lg:col-[1/8]" : flip ? "lg:col-[7/13]" : "lg:col-[1/7]";
	const textCols = lead ? "lg:col-[8/13]" : flip ? "lg:col-[1/6]" : "lg:col-[8/13]";

	return (
		<article className="grid items-center gap-x-8 gap-y-8 lg:grid-cols-12">
			{/* The screenshot is shown whole, on a strip of undyed cloth, named beneath */}
			<figure
				className={`${plateCols} border border-plate-edge bg-plate p-2.5 pb-3 text-[#3d4a7a] md:p-4 md:pb-3.5 lg:row-start-1`}>
				<Image
					src={project.imageSrc}
					alt={`Screenshot of ${project.title}`}
					sizes="(min-width: 1024px) 58vw, 100vw"
					className="block h-auto w-full"
				/>
				<figcaption className="mt-3 text-base break-words md:mt-3.5">
					{hostOf(project.live)}
				</figcaption>
			</figure>

			<div className={`${textCols} lg:row-start-1`}>
				<h3
					className={`mb-4 font-[760] leading-[1.05] tracking-[-0.025em] ${
						lead
							? "text-[clamp(2rem,1.4rem_+_2vw,2.75rem)]"
							: "text-[clamp(1.75rem,1.3rem_+_1.4vw,2.25rem)]"
					}`}>
					{project.title}
				</h3>
				<p className="mb-7 max-w-136 text-[1.0625rem] leading-[1.6] text-fg-2">
					{project.desc}
				</p>

				<dl className="border-b border-rule">
					<div className={ledgerRow}>
						<dt className="text-fg-2">Year</dt>
						<dd>{yearOf(project.tag)}</dd>
					</div>
					<div className={ledgerRow}>
						<dt className="text-fg-2">Built with</dt>
						<dd>{project.stack.join(", ")}</dd>
					</div>
					<div className={ledgerRow}>
						<dt className="text-fg-2">See it</dt>
						<dd className="flex flex-wrap gap-x-6 gap-y-2">
							<a href={project.live} target="_blank" rel="noreferrer" className={entryLink}>
								Live site
								<FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
								<span className="sr-only">(opens in a new tab)</span>
							</a>
							<a href={project.repo} target="_blank" rel="noreferrer" className={entryLink}>
								<FontAwesomeIcon icon={faGithub} />
								Source
								<span className="sr-only">(opens in a new tab)</span>
							</a>
						</dd>
					</div>
				</dl>
			</div>
		</article>
	);
};

export default ProjectEntry;
