/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Posts live in content/posts/*.md and are read with fs at runtime
    // (sitemap regeneration, admin panel). Vercel only ships files the
    // tracer finds — dynamic fs reads are NOT traced, so without this the
    // serverless bundle has no markdown files and the runtime sitemap
    // regenerates with zero article URLs (build-time prerender is fine,
    // which is why the bug only shows up ~1h after deploy).
    outputFileTracingIncludes: {
      "/sitemap.xml": ["./content/posts/**/*"],
      "/admin/posts": ["./content/posts/**/*"],
      "/admin/posts/[slug]": ["./content/posts/**/*"],
    },
  },
};

module.exports = nextConfig;
