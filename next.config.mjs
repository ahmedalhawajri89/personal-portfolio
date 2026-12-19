/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  // No floating "N" badge in development; errors still surface.
  devIndicators: false,
  // One 404 for the whole site: there are two root layouts (app/(root) and
  // app/[lang]), so no single layout can carry a not-found page.
  experimental: { globalNotFound: true },
};
