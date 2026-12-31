import type { NextConfig } from "next";

/**
 * Extra hosts allowed to load dev-only resources (HMR, dev overlays) from this server.
 * Set `ALLOWED_DEV_ORIGINS` to a comma-separated list if you serve the dev server from
 * another machine, e.g. `ALLOWED_DEV_ORIGINS=192.168.1.100,my-laptop.local npm run dev`.
 */
const extraDevOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim().replace(/^https?:\/\//, "").replace(/:\d+$/, ""))
  .filter(Boolean);

const nextConfig: NextConfig = {
  // Next.js blocks cross-origin dev resources by default, which breaks HMR when the
  // dev server is opened from a phone or another machine on the LAN. Wildcards match
  // whole host segments, so `192.168.**` covers `192.168.1.100` and friends.
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "*.e2b.app", // Arena sandbox previews
    "**.local", // mDNS names such as my-laptop.local
    "192.168.*.*", // most home routers
    "10.*.*.*", // 10.x.x.x private range
    "172.*.*.*", // 172.16-31.x.x private range
    ...extraDevOrigins,
  ],
  images: {
    // Dish photography is served straight from the Pexels CDN, so let the browser
    // fetch it directly instead of routing it through the Next.js image optimizer.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com", pathname: "/**" }],
  },
};

export default nextConfig;
