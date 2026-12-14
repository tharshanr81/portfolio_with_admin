/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    const noIndex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];
    return [
      { source: '/admin/:path*', headers: noIndex },
      { source: '/api/:path*', headers: noIndex },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
