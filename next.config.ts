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
        destination: "http://scentbackend-mvkjoe-9413f8-185-8-175-197.sslip.io/:path*",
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
