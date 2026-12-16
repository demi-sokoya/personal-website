"use client";

import { useSyncExternalStore } from "react";
import { ThemeProvider, useTheme, type ThemeProviderProps } from "next-themes";
import { LuMoon, LuSun } from "react-icons/lu";

/*
 * The same shape as Chakra UI's color-mode snippet (next-themes underneath,
 * a ColorModeButton on top), without Chakra: the site is dark as designed
 * until the visitor chooses light, and the choice is remembered.
 */

export function ColorModeProvider(props: ThemeProviderProps) {
	return (
		<ThemeProvider
			attribute="class"
			defaultTheme="dark"
			enableSystem={false}
			disableTransitionOnChange
			{...props}
		/>
	);
}

export type ColorMode = "light" | "dark";

export function useColorMode() {
	const { resolvedTheme, setTheme } = useTheme();
	const colorMode = resolvedTheme as ColorMode | undefined;
	return {
		colorMode,
		setColorMode: setTheme,
		toggleColorMode: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
	};
}

const subscribe = () => () => {};

export function ColorModeButton({ className = "" }: { className?: string }) {
	const { colorMode, toggleColorMode } = useColorMode();
	// The saved mode is only known in the browser; hold the icon until then
	const mounted = useSyncExternalStore(subscribe, () => true, () => false);
	const size = "h-11 w-11";

	if (!mounted) return <span aria-hidden="true" className={`${size} ${className}`} />;

	return (
		<button
			type="button"
			onClick={toggleColorMode}
			aria-label={`Switch to ${colorMode === "dark" ? "light" : "dark"} mode`}
			className={`${size} inline-flex cursor-pointer items-center justify-center text-fg transition-colors duration-200 ease-out hover:bg-fg/10 [&_svg]:h-5 [&_svg]:w-5 ${className}`}>
			{colorMode === "dark" ? <LuMoon /> : <LuSun />}
		</button>
	);
}
