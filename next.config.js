/** @type {import('next').NextConfig} */
const nextConfig = {

  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mj3msi5mki.ufs.sh', // النطاق الخاص بـ UploadThing الخاص بك
        port: '',
        pathname: '/**',
      },
      
      // إذا كنت تستخدم روابط أخرى مستقبلاً يمكنك إضافتها هنا
    ],
  },
  // images: {
    webpack: (config) => {
    config.resolve.alias.canvas = false;
    config.resolve.alias.encoding = false;
    return config;
  }
  //   domains: ['utfs.io'],
  // },
}

module.exports = nextConfig
