import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
// next.config.js
module.exports = {
  images: {
    domains: [
      'cdn.sanity.io',
      'y4g483uv.api.sanity.io',
      'y4g483uv.apicdn.sanity.io'
    ]
    ,
  },
};
