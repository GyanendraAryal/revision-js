// Topic: Next.js Metadata & NextConfig Types
import type { Metadata, NextConfig } from "next";

// TODO 1: Apply the `Metadata` type to `siteMetadata`
export const siteMetadata = {
  title: {
    default: "My Next.js App",
    template: "%s | My Next.js App",
  },
  description: "Built with Next.js and TypeScript",
};

// TODO 2: Apply the `NextConfig` type to `nextConfig`
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
