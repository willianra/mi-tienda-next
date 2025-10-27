import { NextConfig } from "./node_modules/next/types";

 
const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[new URL("https://images.unsplash.com/**")]
  }
};

export default nextConfig;
