export const config = {
  port: process.env.PORT || 3001,
  claude: {
    apiKey: process.env.ANTHROPIC_API_KEY,
    model: 'claude-sonnet-4-6',
  },
  googlePlaces: {
    apiKey: process.env.GOOGLE_PLACES_API_KEY,
  },
  googleSheets: {
    spreadsheetId: process.env.GOOGLE_SHEETS_ID,
    clientEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    privateKey: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  },
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY,
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
    paymentLinkUrl: process.env.STRIPE_PAYMENT_LINK_URL,
    price: '$49',
  },
  email: {
    user: process.env.GMAIL_USER,
    appPassword: process.env.GMAIL_APP_PASSWORD,
    fromName: process.env.EMAIL_FROM_NAME || 'LocalSites Pro',
  },
  fulfillment: {
    siteBaseUrl: process.env.SITE_BASE_URL || 'https://yourdomain.com',
  },
};
