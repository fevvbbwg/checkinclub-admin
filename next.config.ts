import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    devIndicators: false,
    // Avoid child-process startup failures in Turbopack PostCSS on Windows.
    experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
    async redirects() {
        return [
            {
                source: "/",
                destination: "/login",
                permanent: false,
            },
        ];
    },
    async rewrites() {
        return [
            {
                source: "/api/:path*",
                destination: "http://localhost:8082/api/:path*",
            },
        ];
    },
};

export default nextConfig;
