import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Old Instagram bio links can remain cached after the profile is edited.
        // Keep direct, Story and in-library links on the six-question exercise.
        source: "/tools/test-an-idea",
        has: [
          { type: "query", key: "utm_source", value: "ig" },
          { type: "query", key: "utm_medium", value: "social" },
          { type: "query", key: "utm_content", value: "link_in_bio" },
        ],
        missing: [{ type: "query", key: "utm_campaign" }],
        destination: "/ideas",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
