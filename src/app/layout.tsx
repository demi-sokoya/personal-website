import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/atkinson-hyperlegible-next/index.css";
import "./globals.css";
import { ColorModeProvider } from "@/components/ui/color-mode";

const SITE = "https://personal-website-inky-beta.vercel.app";
const TITLE = "Demi Sokoya, front-end developer and UX designer";
const DESCRIPTION =
	"Front-end developer and UX designer based in Lagos. I craft interfaces that are fast, accessible, and considered.";

export const metadata: Metadata = {
	metadataBase: new URL(SITE),
	title: TITLE,
	description: DESCRIPTION,
	authors: [{ name: "Demi Sokoya" }],
	alternates: { canonical: "/" },
	icons: {
		icon: { url: "/favicon.svg", type: "image/svg+xml" },
		apple: "/apple-touch-icon.png",
	},
	openGraph: {
		type: "website",
		url: SITE + "/",
		title: TITLE,
		description: DESCRIPTION,
		images: [
			{
				url: "/og-image.png",
				width: 1200,
				height: 630,
				alt: "Demi Sokoya: I design interfaces, then build them myself. Front-end developer and UX designer, based in Lagos. Beside it, an indigo adire pattern.",
			},
		],
	},
	twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: dark)", color: "#141b3d" },
		{ media: "(prefers-color-scheme: light)", color: "#eef0f5" },
	],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body>
				<ColorModeProvider>{children}</ColorModeProvider>
			</body>
		</html>
	);
}
