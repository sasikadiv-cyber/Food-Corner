import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the sandbox preview host(s) to load dev assets/HMR from this dev server.
  allowedDevOrigins: ["*.e2b.app", "localhost", "127.0.0.1"],
  images: {
    // Dish photography is served straight from the Pexels CDN, so let the browser
    // fetch it directly instead of routing it through the Next.js image optimizer.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com", pathname: "/**" }],
  },
};

export default nextConfig;
