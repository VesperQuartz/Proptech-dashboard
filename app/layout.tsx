import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/navbar";
import { TopNav } from "@/components/top-nav";

const $font = Poppins({
	subsets: ["latin"],
	variable: "--font-sans",
	weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
	title: "Expert Listings",
	description: "Listings",
};

const RootLayout = ({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) => {
	return (
		<html lang="en" className={$font.className}>
			<body className={`antialiased`}>
				<TopNav />
				<NavBar />
				{children}
			</body>
		</html>
	);
};

export default RootLayout;
