import { Router } from 'express';
import { scrapeLeads } from '../services/scraper.js';
import { appendLeads, ensureHeaders } from '../services/sheets.js';

const router = Router();

// POST /api/scrape  { niche: "Plumbers", city: "Dallas", maxResults: 20 }
router.post('/', async (req, res) => {
  const { niche, city, maxResults = 20 } = req.body;
  if (!niche || !city) {
    return res.status(400).json({ error: 'niche and city are required' });
  }

  try {
    const leads = await scrapeLeads({ niche, city, maxResults });
    await ensureHeaders();
    if (leads.length > 0) await appendLeads(leads);

    res.json({
      count: leads.length,
      message: `Found ${leads.length} leads for "${niche} in ${city}" (no website)`,
      leads,
    });
  } catch (err) {
    console.error('Scrape error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
