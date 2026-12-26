import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/digital-wedding-invitations", permanent: false }];
  },
};

export default nextConfig;
