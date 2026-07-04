import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  
  
  serverExternalPackages: ["sharp"],

  async rewrites() {
    
    
    
    
    
    return [
      { source: "/:username([a-zA-Z0-9_-]+).png", destination: "/api/card-image/:username" },
    ];
  },
};

export default nextConfig;
