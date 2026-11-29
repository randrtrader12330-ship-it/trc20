/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.web3modal.com',
        pathname: '/v2/wallet-image/**',
      },
    ],
  },
  serverExternalPackages: [
    '@walletconnect/universal-provider',
    '@walletconnect/sign-client',
    '@walletconnect/modal',
    'pino',
    'thread-stream',
    'sonic-boom',
  ],
}

export default nextConfig
