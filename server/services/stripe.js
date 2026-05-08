import Stripe from 'stripe';
import { config } from '../config.js';

const stripe = new Stripe(config.stripe.secretKey);

export async function createPaymentLink(business) {
  // Creates a one-time Checkout Session with pre-filled metadata
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Google Listing Fix + Landing Page',
            description: `For ${business.name} — verified listing + 1-page website`,
          },
          unit_amount: 4900, // $49.00
        },
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: `${config.fulfillment.siteBaseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${config.fulfillment.siteBaseUrl}/cancel`,
    metadata: {
      placeId: business.placeId,
      businessName: business.name,
      city: business.city,
      category: business.category,
      phone: business.phone || '',
    },
    customer_email: business.email || undefined,
  });

  return { sessionId: session.id, url: session.url };
}

export function constructWebhookEvent(rawBody, signature) {
  return stripe.webhooks.constructEvent(rawBody, signature, config.stripe.webhookSecret);
}

export async function getCheckoutSession(sessionId) {
  return stripe.checkout.sessions.retrieve(sessionId);
}
