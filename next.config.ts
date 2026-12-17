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

   async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://scent-store-backend.onrender.com/:path*",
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
         hostname: "scent-store-backend.onrender.com",
         pathname: "/uploads/**",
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
