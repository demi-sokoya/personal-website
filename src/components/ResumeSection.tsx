import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import FullScreenSection from "@/components/FullScreenSection";
import { primaryButton, sectionHeading } from "@/components/styles";
import { skills } from "@/data";

const ResumeSection = () => (
	<FullScreenSection
		id="resume"
		field="alt"
		className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
		<div className="lg:col-[1/6]">
			<h2 className={`${sectionHeading} mb-6`}>Resume</h2>
			<p className="mb-9 max-w-104 text-lg leading-[1.6] text-alt-fg-2">
				Front-end developer and UX designer. PDF, updated September 2026.
			</p>
			<a href="/demi_sokoya_resume.pdf" download className={primaryButton}>
				<FontAwesomeIcon icon={faDownload} />
				Download resume
			</a>
		</div>

		<div className="lg:col-[7/13]">
			<h3 className="mb-5 text-2xl font-[720] tracking-[-0.015em]">
				Skills and tools
			</h3>
			<ul className="grid gap-x-8 border-b border-alt-rule sm:grid-cols-2">
				{skills.map((skill) => (
					<li
						key={skill}
						className="border-t border-alt-rule py-3 text-[1.0625rem]">
						{skill}
					</li>
				))}
			</ul>
		</div>
	</FullScreenSection>
);

export default ResumeSection;
