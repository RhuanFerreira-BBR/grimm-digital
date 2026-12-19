import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
];

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  poweredByHeader: false,
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  async redirects() {
    const wwwHost = [{ type: 'host' as const, value: 'www.grimmdev.com' }];
    return [
      {
        source: '/',
        has: wwwHost,
        destination: 'https://grimmdev.com/',
        statusCode: 301,
      },
      {
        source: '/:path((?!.*\\.[^/]+$).+[^/])/',
        has: wwwHost,
        destination: 'https://grimmdev.com/:path/',
        statusCode: 301,
      },
      {
        source: '/:path((?!.*\\.[^/]+$).+[^/])',
        has: wwwHost,
        destination: 'https://grimmdev.com/:path/',
        statusCode: 301,
      },
      {
        source: '/:path*',
        has: wwwHost,
        destination: 'https://grimmdev.com/:path*',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        source: '/sitemap.xsl',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/xml; charset=utf-8',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
