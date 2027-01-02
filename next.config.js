/** @type {import('next').NextConfig} */
const nextConfig = {
  // It had every post, like /blog now.
  redirects: async () => [{ source: "/blog/tags", destination: "/blog", permanent: true }],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.scdn.co",
        pathname: "/image/**",
      },
      {
        protocol: "https",
        hostname: "static.dta32.my.id",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "lastfm.freetls.fastly.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "is1-ssl.mzstatic.com",
        pathname: "/image/**",
      },
    ],
  },
};

module.exports = nextConfig;
