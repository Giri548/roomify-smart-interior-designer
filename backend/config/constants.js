module.exports = {
  PORT: Number(process.env.PORT) || 5000,
  HOST: process.env.HOST || '127.0.0.1',
  TOKEN_SECRET: process.env.ROOMIFY_TOKEN_SECRET || 'roomify-atelier-dev-secret-key',
  ALLOWED_STYLES: [
    'Modern',
    'Minimalist',
    'Luxury',
    'Scandinavian',
    'Traditional',
    'Contemporary'
  ],
  ALLOWED_FURNITURE_CATEGORIES: ['Sofas', 'Beds', 'Tables', 'Chairs'],
  ENQUIRY_STATUSES: ['New', 'In Review', 'Resolved']
};
