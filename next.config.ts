/** @type {import('next').NextConfig} */

// Cek apakah kita sedang mode development atau production
const isDev = process.env.NODE_ENV !== 'production';

const nextConfig = {
  output: 'export', // Wajib untuk hosting statis
  images: { unoptimized: true },

  // Konfigurasi "Pintar":
  // Jika sedang Dev, aktifkan Proxy. Jika sedang Build, matikan (return kosong).
  async rewrites() {
    if (!isDev) return []; // Saat build/export, jangan pakai proxy
    return [
      {
        source: '/api-proxy/:path*',
        destination: 'http://api.jalaniotkel4.my.id/:path*',
      },
    ];
  },
};

export default nextConfig;