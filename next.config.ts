import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Static build ke liye zaroori hai
  images: {
    unoptimized: true, // GitHub Pages images optimize nahi kar sakta
  },
  // Agar aapka repo username.github.io/repo-name hai, toh niche wali line uncomment karein:
  basePath: '/React-js-project', 
};

export default nextConfig;