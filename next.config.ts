import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	env: {
		API_URL: process.env.API_URL || "http://localhost:8000",
	},
	webpack: (config, { isServer }) => {
		if (!isServer) {
			// Don't resolve 'fs', 'net' module on the client to prevent this error
			config.resolve.fallback = {
				net: false,
				tls: false,
				fs: false,
				dns: false,
			};
		}
		return config;
	},
	async headers() {
		return [
			{
				source: "/:path*",
				headers: [
					{
						key: "x-pathname",
						value: "/:path*",
					},
				],
			},
		];
	},
};

export default nextConfig;
