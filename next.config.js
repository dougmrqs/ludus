/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['knex', 'sqlite3'],
}

module.exports = nextConfig
