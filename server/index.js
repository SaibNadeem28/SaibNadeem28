import express from 'express';
import cors from 'cors';
import { config } from './config.js';
import scraperRouter from './routes/scraper.js';
import pitchRouter from './routes/pitch.js';
import webhookRouter from './routes/webhook.js';
import leadsRouter from './routes/leads.js';

const app = express();

// Stripe webhook must receive raw body BEFORE express.json() parses it
app.use('/api/webhook', express.raw({ type: 'application/json' }), webhookRouter);

app.use(cors());
app.use(express.json());

// Serve generated client sites statically
app.use('/sites', express.static('public/sites'));

app.use('/api/scrape', scraperRouter);
app.use('/api/pitch', pitchRouter);
app.use('/api/leads', leadsRouter);

app.get('/health', (_, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

app.listen(config.port, () => {
  console.log(`LeadGen server running on port ${config.port}`);
});
