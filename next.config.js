/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'images.pexels.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_PHONE: '+49 40 12345678',
    NEXT_PUBLIC_EMERGENCY_PHONE: '+49 40 98765432',
    NEXT_PUBLIC_EMAIL: 'info@handa-elektrotechnik.de',
  },
}

module.exports = nextConfig