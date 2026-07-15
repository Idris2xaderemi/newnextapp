import type { NextConfig } from "next";

const dns = require('node:dns'); // or just 'dns'

// Patch DNS globally at server startup
dns.setServers(['1.1.1.1', '8.8.8.8']);



const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[
      {
        protocol:"https",
        hostname:"cdn.dummyjson.com",
        port:"",
        pathname:"/**" 
      },
      {
        protocol:"https",
        hostname:"images.unsplash.com",
        port:"",
        pathname:"/**"
      }
    ]
  }
};

export default nextConfig;
