import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PatternStudy from "@/components/PatternStudy";

export const metadata: Metadata = {
	title: "Adire pattern study",
	robots: "noindex",
};

/** Dev-only study page for the mirrored adire tile. */
export default function PatternPage() {
	if (process.env.NODE_ENV === "production") notFound();
	return <PatternStudy />;
}
