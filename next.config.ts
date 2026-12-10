import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { remarkCodeHike, recmaCodeHike, CodeHikeConfig } from "codehike/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    return [{ source: "/blog", destination: "/", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const codeHikeConfig: CodeHikeConfig = {
  components: {
    code: "Code",
    inlineCode: "InlineCode",
  },
};

// Code Hike's remark/recma plugins are functions, which Turbopack can't
// receive, so dev and build run with webpack (see package.json scripts).
const withMDX = createMDX({
  options: {
    remarkPlugins: [[remarkCodeHike, codeHikeConfig]],
    recmaPlugins: [[recmaCodeHike, codeHikeConfig]],
    jsx: true,
  },
});

export default withMDX(nextConfig);
