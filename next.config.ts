/** @type {import('next').NextConfig} */
const nextConfig: import("next").NextConfig = {
  // Enable standalone output for Docker optimization
  output: "standalone",

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "eos-1finance.s3.ap-south-1.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  publicRuntimeConfig: {
    allowedDevOrigins: ["local-origin.dev", "*.local-origin.dev"],
  },

  // Production optimizations
  poweredByHeader: false,
  generateEtags: false,

  // Compression
  compress: true,

  // Security headers (handled by your existing server configuration)
  // async headers() {
  //   return [
  //     {
  //       source: "/(.*)",
  //       headers: [
  //         {
  //           key: "X-Frame-Options",
  //           value: "DENY",
  //         },
  //         {
  //           key: "X-Content-Type-Options",
  //           value: "nosniff",
  //         },
  //         {
  //           key: "Referrer-Policy",
  //           value: "origin-when-cross-origin",
  //         },
  //       ],
  //     },
  //   ];
  // },
};

export default nextConfig;
