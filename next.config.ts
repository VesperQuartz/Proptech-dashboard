import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	output: "standalone",
	reactStrictMode: true,
	outputFileTracingRoot: path.join(__dirname),
	serverExternalPackages: [""],
	images: {
		remotePatterns: [
			{
				hostname: "images.unsplash.com",
			},
		],
	},
	experimental: {
		turbopackFileSystemCacheForDev: true,
		authInterrupts: true,
		typedEnv: true,
		optimizeCss: true,
	},
	reactCompiler: true,
	allowedDevOrigins: ["mrlectus.local"],
	cacheComponents: true,
};

export default nextConfig;
