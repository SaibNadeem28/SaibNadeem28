import { Router } from 'express';
import { getAllLeads, updateLeadByPlaceId } from '../services/sheets.js';

const router = Router();

// GET /api/leads  — returns all leads with stats
router.get('/', async (req, res) => {
  try {
    const leads = await getAllLeads();

    const stats = {
      total: leads.length,
      new: leads.filter((l) => l.status === 'new').length,
      pitched: leads.filter((l) => l.status === 'pitched').length,
      paid: leads.filter((l) => l.paid === 'true').length,
      fulfilled: leads.filter((l) => l.status === 'fulfilled').length,
      revenue: leads.filter((l) => l.paid === 'true').length * 49,
    };

    res.json({ leads, stats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/leads/:placeId  — manual update (notes, status, etc.)
router.patch('/:placeId', async (req, res) => {
  try {
    await updateLeadByPlaceId(req.params.placeId, req.body);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
