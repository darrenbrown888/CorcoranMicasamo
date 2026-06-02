/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.micasamo.com" },
      { protocol: "https", hostname: "www.corcoranmicasamo.com" },
    ],
  },
};
export default nextConfig;
