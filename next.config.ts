/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.unsplash.com",
      },
    ],
    formats: ["image/webp", "image/avif"],
    // Désactivez l'optimisation si les images mettent trop de temps
    // unoptimized: process.env.NODE_ENV === 'development',
  },
};

module.exports = nextConfig;
