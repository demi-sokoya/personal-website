import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import FullScreenSection from "./FullScreenSection";
import { primaryButton } from "./styles";

interface ContactLink {
	label: string;
	value: string;
	href: string;
	icon: IconDefinition;
}

const EMAIL = "hello@demisokoya.dev";

const contactLinks: ContactLink[] = [
	{ label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: faEnvelope },
	{
		label: "GitHub",
		value: "github.com/demi-sokoya",
		href: "https://github.com/demi-sokoya",
		icon: faGithub,
	},
	{
		label: "LinkedIn",
		value: "linkedin.com/in/dsokoya",
		href: "https://www.linkedin.com/in/dsokoya/",
		icon: faLinkedin,
	},
];

const ContactSection = () => (
	<FullScreenSection
		id="contact"
		className="grid items-end gap-x-8 gap-y-12 lg:grid-cols-12">
		<div className="lg:col-[1/8]">
			<h2 className="mb-6 text-[clamp(2.5rem,1.5rem_+_3.6vw,4.5rem)] font-[780] leading-none tracking-[-0.035em]">
				Let&apos;s make something good.
			</h2>
			<p className="mb-10 max-w-128 text-lg leading-[1.55] text-fg-2 md:text-xl">
				Open to full-time roles, freelance projects, and interesting
				conversations.
			</p>
			<a href={`mailto:${EMAIL}`} className={primaryButton}>
				<FontAwesomeIcon icon={faEnvelope} />
				Email me
			</a>
		</div>

		<ul className="border-b border-rule lg:col-[8/13]">
			{contactLinks.map((link) => {
				const external = link.href.startsWith("http");
				return (
					<li key={link.label} className="border-t border-rule">
						<a
							href={link.href}
							target={external ? "_blank" : undefined}
							rel={external ? "noreferrer" : undefined}
							className="contact-row grid grid-cols-[1.5rem_6rem_1fr] items-center gap-3 py-4 text-fg no-underline hover:no-underline">
							<FontAwesomeIcon icon={link.icon} />
							<span className="text-fg-2">{link.label}</span>
							<span className="contact-value font-bold underline wrap-break-word">
								{link.value}
							</span>
						</a>
					</li>
				);
			})}
		</ul>
	</FullScreenSection>
);

export default ContactSection;
