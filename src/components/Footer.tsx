"use client";

import { Box, Link } from "@chakra-ui/react";

const Footer = () => {
	return (
		<Box as="footer" background="bg.deep" color="fg.muted">
			<Box
				maxWidth="page"
				marginX="auto"
				paddingX="gutter"
				paddingY="1.75rem"
				display="flex"
				flexWrap="wrap"
				gap="1rem"
				justifyContent="space-between"
				alignItems="center"
				fontSize="1rem"
			>
				<Box>© 2026 Demi Sokoya. Designed and built in Lagos.</Box>
				<Link
					href="#top"
					color="fg.muted"
					textDecoration="underline"
					_hover={{ color: "fg" }}
				>
					Back to top
				</Link>
			</Box>
		</Box>
	);
};

export default Footer;
