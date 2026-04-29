import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.staybook.in",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
