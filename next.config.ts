import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@designcodeio/threeui", "@portabletext/editor"],
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/insights", destination: "/blog", permanent: true },
      { source: "/insights/:slug", destination: "/blog/:slug", permanent: true },
    ]
  },
  webpack: (config) => {
    // Sanity uses React.captureOwnerStack?.() — production React omits that export.
    // Webpack's default exportsPresence: "error" fails the build incorrectly.
    config.module = config.module ?? {}
    config.module.parser = {
      ...config.module.parser,
      javascript: {
        ...(config.module.parser?.javascript ?? {}),
        exportsPresence: "warn",
        importExportsPresence: "warn",
      },
    }

    return config
  },
}

export default nextConfig
