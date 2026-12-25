import type { NextConfig } from "next";

import { originTrialHeaders } from "./src/lib/agent/origin-trial";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The React Compiler memoizes components automatically.
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const headers = [
      // Chrome's WebMCP origin trial: turns on document.modelContext for visitors.
      ...originTrialHeaders(process.env.WEBMCP_ORIGIN_TRIAL_TOKEN),
    ];
    // Every version branch other than production deploys as a preview.
    // Keep those out of search results so only the live version is indexed.
    if (process.env.VERCEL_ENV === "preview") headers.push({ key: "X-Robots-Tag", value: "noindex" });
    return headers.length > 0 ? [{ source: "/:path*", headers }] : [];
  },
};

export default nextConfig;
