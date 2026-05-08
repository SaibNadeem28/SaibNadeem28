import { Router } from 'express';
import { constructWebhookEvent, getCheckoutSession } from '../services/stripe.js';
import { findLeadByStripeSession, updateLeadByPlaceId, getAllLeads } from '../services/sheets.js';
import { generateWelcomeMessage } from '../services/claude.js';
import { sendWelcomeEmail } from '../services/email.js';
import { generateLandingPageHTML } from '../templates/landingPage.js';
import { config } from '../config.js';
import fs from 'fs/promises';
import path from 'path';

const router = Router();

// Stripe sends raw body — must use express.raw() for this route (set in index.js)
router.post('/', async (req, res) => {
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = constructWebhookEvent(req.body, sig);
  } catch (err) {
    console.error('Webhook signature error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    try {
      await handlePaymentSuccess(session);
    } catch (err) {
      console.error('Fulfillment error:', err.message);
      // Still return 200 so Stripe doesn't retry — log separately
    }
  }

  res.json({ received: true });
});

async function handlePaymentSuccess(session) {
  const { placeId, businessName, city, category, phone } = session.metadata;
  const customerEmail = session.customer_details?.email;

  // Update payment status
  await updateLeadByPlaceId(placeId, {
    paid: 'true',
    paidAt: new Date().toISOString(),
    status: 'paid',
  });

  // Find full lead data
  const leads = await getAllLeads();
  const business = leads.find((l) => l.placeId === placeId) || {
    placeId, name: businessName, city, category, phone, address: '',
  };

  // Generate landing page HTML
  const html = generateLandingPageHTML(business);
  const siteSlug = businessName.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
  const siteDir = path.join(process.cwd(), 'public', 'sites', siteSlug);
  await fs.mkdir(siteDir, { recursive: true });
  await fs.writeFile(path.join(siteDir, 'index.html'), html);

  const siteUrl = `${config.fulfillment.siteBaseUrl}/sites/${siteSlug}`;

  await updateLeadByPlaceId(placeId, {
    siteGenerated: 'true',
    siteUrl,
    status: 'fulfilled',
  });

  // Send welcome email if we have the customer email
  if (customerEmail) {
    const welcomeText = await generateWelcomeMessage(business, siteUrl);
    await sendWelcomeEmail({
      to: customerEmail,
      businessName,
      welcomeText,
      siteUrl,
    });
  }

  console.log(`Fulfilled: ${businessName} → ${siteUrl}`);
}

export default router;
