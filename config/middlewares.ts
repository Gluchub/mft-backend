export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: [
        'http://localhost:3000',       // Local development
        'http://72.60.94.68:3000',     // Your VPS IP for local testing
        'https://monsterfortech.com',  // Production domain
        'https://www.monsterfortech.com'
      ],
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
