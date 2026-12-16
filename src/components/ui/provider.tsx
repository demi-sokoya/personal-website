"use client";

import { ChakraProvider } from "@chakra-ui/react";
import { system } from "@/theme";
import { ColorModeProvider, type ColorModeProviderProps } from "./color-mode";

export function Provider(props: ColorModeProviderProps) {
	return (
		<ChakraProvider value={system}>
			{/* Dark is the designed look; the visitor's choice is remembered */}
			<ColorModeProvider defaultTheme="dark" enableSystem={false} {...props} />
		</ChakraProvider>
	);
}
