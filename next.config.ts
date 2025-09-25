import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Enhanced webpack configuration for Next.js 15 and OpenTelemetry
  webpack: (config, { isServer, dev }) => {
    // Ignore OpenTelemetry warnings and other problematic modules
    config.ignoreWarnings = [
      { module: /@opentelemetry/ },
      { file: /node_modules\/@opentelemetry/ },
      { module: /genkit/ },
      { file: /node_modules\/genkit/ },
    ];

    // Handle server-side externals more comprehensively
    if (isServer) {
      // Ensure externals array exists
      config.externals = config.externals || [];
      
      // Add OpenTelemetry and Genkit externals
      const externalsToAdd = [
        '@opentelemetry/instrumentation',
        '@opentelemetry/sdk-node',
        '@opentelemetry/api',
        '@opentelemetry/core',
        '@opentelemetry/resources',
        '@opentelemetry/semantic-conventions',
        '@genkit-ai/core',
        '@genkit-ai/googleai',
        'genkit',
      ];
      
      // Add externals as commonjs modules
      const externalObject = {};
      externalsToAdd.forEach(pkg => {
        externalObject[pkg] = `commonjs ${pkg}`;
      });
      
      config.externals.push(externalObject);
    }

    // Resolve fallbacks for client-side builds
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: false,
        url: false,
        zlib: false,
        http: false,
        https: false,
        assert: false,
        os: false,
        path: false,
      };
    }

    // Optimize chunks and prevent problematic bundling
    if (!dev) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          ...config.optimization.splitChunks,
          cacheGroups: {
            ...config.optimization.splitChunks?.cacheGroups,
            // Separate vendor chunks for better caching
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
              enforce: true,
            },
          },
        },
      };
    }

    return config;
  },
  // Comprehensive external packages for server components
  serverExternalPackages: [
    '@genkit-ai/core',
    '@genkit-ai/googleai',
    'genkit',
    '@opentelemetry/instrumentation',
    '@opentelemetry/sdk-node',
    '@opentelemetry/api',
    '@opentelemetry/core',
    '@opentelemetry/resources',
    '@opentelemetry/semantic-conventions',
  ],
  // Note: serverComponentsExternalPackages has been moved to serverExternalPackages above
};

export default nextConfig;