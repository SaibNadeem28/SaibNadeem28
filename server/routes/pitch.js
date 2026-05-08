import { Router } from 'express';
import { generatePitchEmail } from '../services/claude.js';
import { createPaymentLink } from '../services/stripe.js';
import { sendPitchEmail } from '../services/email.js';
import { getAllLeads, updateLeadByPlaceId } from '../services/sheets.js';

const router = Router();

// POST /api/pitch  { placeId, toEmail, competitor? }
// Generates Claude pitch + creates Stripe session + sends email
router.post('/', async (req, res) => {
  const { placeId, toEmail, competitor } = req.body;
  if (!placeId || !toEmail) {
    return res.status(400).json({ error: 'placeId and toEmail are required' });
  }

  try {
    const leads = await getAllLeads();
    const business = leads.find((l) => l.placeId === placeId);
    if (!business) return res.status(404).json({ error: 'Lead not found in sheet' });

    business.email = toEmail;
    if (competitor) business.competitor = competitor;

    const [emailText, { sessionId, url: paymentUrl }] = await Promise.all([
      generatePitchEmail(business),
      createPaymentLink(business),
    ]);

    await sendPitchEmail({ to: toEmail, businessName: business.name, emailText, paymentUrl });

    await updateLeadByPlaceId(placeId, {
      emailSent: 'true',
      emailSentAt: new Date().toISOString(),
      stripeSessionId: sessionId,
      status: 'pitched',
    });

    res.json({ success: true, sessionId, paymentUrl, preview: emailText });
  } catch (err) {
    console.error('Pitch error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/pitch/preview  — generate email text without sending
router.post('/preview', async (req, res) => {
  const { placeId, competitor } = req.body;
  if (!placeId) return res.status(400).json({ error: 'placeId required' });

  try {
    const leads = await getAllLeads();
    const business = leads.find((l) => l.placeId === placeId);
    if (!business) return res.status(404).json({ error: 'Lead not found' });

    if (competitor) business.competitor = competitor;
    const emailText = await generatePitchEmail(business);
    res.json({ emailText });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
