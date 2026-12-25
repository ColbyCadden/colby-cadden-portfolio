import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The site used to list itself as a project
      { source: "/projects/portfolio-rebuild", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;
