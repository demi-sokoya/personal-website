"use client";

import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { ColorModeButton } from "@/components/ui/color-mode";

const NAV_LINKS = [
	{ href: "#work", label: "Work" },
	{ href: "#resume", label: "Resume" },
	{ href: "#playlist", label: "Listening" },
] as const;

const navLink = "text-fg-2 no-underline hover:text-fg hover:underline";

const Header = () => {
	const headerRef = useRef<HTMLElement>(null);
	const prevScrollY = useRef<number>(0);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = (): void => {
			const currentScrollY = window.scrollY;
			if (headerRef.current) {
				const hide = currentScrollY > prevScrollY.current && currentScrollY > 80;
				headerRef.current.style.transform = hide
					? "translateY(-100%)"
					: "translateY(0)";
			}
			if (menuOpen) setMenuOpen(false);
			prevScrollY.current = currentScrollY;
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, [menuOpen]);

	return (
		<header
			ref={headerRef}
			className="fixed inset-x-0 top-0 z-[100] border-b border-rule bg-ground transition-transform duration-350 ease-out">
			<div className="mx-auto max-w-(--page-max) px-(--gutter)">
				<div className="flex h-16 items-center justify-between">
					<a
						href="#top"
						className="font-display text-lg font-[760] tracking-[-0.01em] text-fg no-underline [font-stretch:112%] hover:no-underline">
						Demi Sokoya
					</a>

					<div className="flex items-center gap-2 md:gap-6">
						<nav aria-label="Main" className="flex items-center gap-9 max-md:hidden">
							{NAV_LINKS.map((item) => (
								<a key={item.href} href={item.href} className={navLink}>
									{item.label}
								</a>
							))}
							<a
								href="#contact"
								className="border-[1.5px] border-fg px-4 py-[0.4rem] font-bold text-fg no-underline hover:bg-fg hover:text-ground hover:no-underline">
								Get in touch
							</a>
						</nav>

						<ColorModeButton />

						<button
							type="button"
							className="flex h-11 w-11 cursor-pointer items-center justify-center text-fg md:hidden"
							aria-label={menuOpen ? "Close menu" : "Open menu"}
							aria-expanded={menuOpen}
							aria-controls="mobile-nav"
							onClick={() => setMenuOpen((o) => !o)}>
							<FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
						</button>
					</div>
				</div>
			</div>

			{menuOpen && (
				<nav
					id="mobile-nav"
					aria-label="Main"
					className="flex flex-col border-t border-rule bg-ground px-(--gutter) py-2 md:hidden">
					{[...NAV_LINKS, { href: "#contact", label: "Get in touch" }].map(
						(item) => (
							<a
								key={item.href}
								href={item.href}
								onClick={() => setMenuOpen(false)}
								className={`${navLink} border-b border-rule py-3.5 text-lg`}>
								{item.label}
							</a>
						),
					)}
				</nav>
			)}
		</header>
	);
};

export default Header;
