import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  //  async rewrites() {
  //   return [
  //     {
  //       source: "/api/:path*",
  //       destination: "https://my-first-project-scentbackend-ilf1nb-03f6a5-195-26-26-138.sslip.io/:path*",
  //     },
  //   ];
  // },

   async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://api.void-channel.ir/:path*",
      },
    ];
  },

  // images: {
  // domains: ['https']
  // }

  images: {
     remotePatterns: [
       {
         protocol: "https",
         hostname: "s3.ir-central1.arvanstorage.ir",
         pathname: "/scent-image/**",
       },
     ],
   },

   async redirects() {
    return [
      {
        source: "/",
        destination: "/home",
        permanent: false,
      },
    ];
  },

  
};

export default nextConfig;
