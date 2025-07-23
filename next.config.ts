/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["5.135.29.33"], // ✅ No port number
    remotePatterns: [
      {
        protocol: "http",
        hostname: "5.135.29.33",
        port: "8000",
        pathname: "/media/**",
      },
    ],
  },
};

module.exports = nextConfig;
