import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Bundle the local MDX lessons with server-rendered routes.
  outputFileTracingIncludes: {
    "/*": ["./content/**/*"],
  },
};

export default nextConfig;
