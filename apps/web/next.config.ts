import bundleAnalyzer from "@next/bundle-analyzer";
import { withSentry } from "@repo/telemetry/sentry/with-sentry";
import { tailscaleHost } from "@repo/utils/portless";
import { varlockNextConfigPlugin } from "@varlock/nextjs-integration/plugin";
import type { NextConfig } from "next";

import { ENV } from "./env";

const withVarlock = varlockNextConfigPlugin();

// What :: portless passes the shared tailnet host to Next dev.
const sharedHost = tailscaleHost();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  reactCompiler: true,
  poweredByHeader: false,
  typedRoutes: true,
  cacheComponents: true,
  partialPrefetching: true,
  compress: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
    browserToTerminal: true,
  },
  transpilePackages: ["@repo/ui"],
  allowedDevOrigins: [
    "local.web.vazen.id",
    "*.local.web.vazen.id",
    ...(sharedHost === undefined ? [] : [sharedHost]),
  ],
};

const bundleAnalyzerPlugin = bundleAnalyzer({
  enabled: ENV.ANALYZE,
});

export default withVarlock(withSentry(bundleAnalyzerPlugin(nextConfig)));
