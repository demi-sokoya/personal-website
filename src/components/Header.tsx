"use client";

import { Box, HStack, Link } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { ColorModeButton } from "@/components/ui/color-mode";

const NAV_LINKS = [
	{ href: "#work", label: "Work" },
	{ href: "#resume", label: "Resume" },
	{ href: "#playlist", label: "Listening" },
] as const;

const navLinkStyle = {
	color: "fg.muted",
	textDecoration: "none",
	fontSize: "1rem",
	_hover: { color: "fg", textDecoration: "underline" },
} as const;

const Header = () => {
	const headerRef = useRef<HTMLDivElement>(null);
	const prevScrollY = useRef<number>(0);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const handleScroll = (): void => {
			const currentScrollY = window.scrollY;
			if (headerRef.current) {
				const hide =
					currentScrollY > prevScrollY.current && currentScrollY > 80;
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
		<Box
			as="header"
			ref={headerRef}
			position="fixed"
			top={0}
			left={0}
			right={0}
			zIndex={100}
			background="bg"
			borderBottom="1px solid {colors.border}"
			transition="transform 0.35s {easings.out}"
		>
			<Box maxWidth="page" marginX="auto" paddingX="gutter">
				<HStack height="4rem" justifyContent="space-between">
					<Link
						href="#top"
						fontFamily="display"
						fontWeight={760}
						fontSize="1.125rem"
						letterSpacing="-0.01em"
						color="fg"
						textDecoration="none"
						style={{ fontStretch: "112%" }}
						_hover={{ textDecoration: "none" }}
					>
						Demi Sokoya
					</Link>

					<HStack gap={{ base: "0.5rem", md: "1.5rem" }}>
						<HStack as="nav" aria-label="Main" gap="2.25rem" hideBelow="md">
							{NAV_LINKS.map((item) => (
								<Link key={item.href} href={item.href} {...navLinkStyle}>
									{item.label}
								</Link>
							))}
							<Link
								href="#contact"
								color="fg"
								fontSize="1rem"
								fontWeight={700}
								border="1.5px solid {colors.fg}"
								paddingX="1rem"
								paddingY="0.4rem"
								textDecoration="none"
								_hover={{
									background: "fg",
									color: "bg",
									textDecoration: "none",
								}}
							>
								Get in touch
							</Link>
						</HStack>

						<ColorModeButton />
						<Box
							as="button"
							hideFrom="md"
							display="flex"
							alignItems="center"
							justifyContent="center"
							width="2.75rem"
							height="2.75rem"
							color="fg"
							background="none"
							border="none"
							cursor="pointer"
							aria-label={menuOpen ? "Close menu" : "Open menu"}
							aria-expanded={menuOpen}
							aria-controls="mobile-nav"
							onClick={() => setMenuOpen((o) => !o)}
						>
							<FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
						</Box>
					</HStack>
				</HStack>
			</Box>

			{menuOpen && (
				<Box
					as="nav"
					id="mobile-nav"
					aria-label="Main"
					hideFrom="md"
					borderTop="1px solid {colors.border}"
					background="bg"
					paddingX="gutter"
					paddingY="0.5rem"
					display="flex"
					flexDirection="column"
				>
					{[...NAV_LINKS, { href: "#contact", label: "Get in touch" }].map(
						(item) => (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => setMenuOpen(false)}
								{...navLinkStyle}
								fontSize="1.125rem"
								paddingY="0.875rem"
								borderBottom="1px solid {colors.border}"
							>
								{item.label}
							</Link>
						),
					)}
				</Box>
			)}
		</Box>
	);
};

export default Header;
