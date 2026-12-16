import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OgCard from "@/components/OgCard";

export const metadata: Metadata = { title: "OG card", robots: "noindex" };

/** Dev-only: screenshot this page at 1200 x 630 into public/og-image.png. */
export default function OgPage() {
	if (process.env.NODE_ENV === "production") notFound();
	return <OgCard />;
}
