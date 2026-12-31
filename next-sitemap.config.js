/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://geosenterprises.in',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: '/api/' },
    ],
  },
  exclude: ['/api/*'],
}
