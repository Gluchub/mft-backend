export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),       // Strapi sab interfaces par listen kare
  port: env.int('PORT', 1337),       // Strapi ka port
  url: env('PUBLIC_URL', 'http://cms.monsterfortech.com'), // Domain ya public URL
  app: {
    keys: env.array('APP_KEYS'),     // App keys
  },
  admin: {
    auth: {
      secret: env('ADMIN_JWT_SECRET', 'someSecretKey'), // Admin JWT secret
    },
  },
});
