/** @type {import('next').NextConfig} */

// Cek apakah kita sedang mode development atau production
const isDev = process.env.NODE_ENV !== 'production';

const nextConfig = {
  output: 'export',
};

export default nextConfig;