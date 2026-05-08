# LeadGen AI — Setup Guide

## What This Does
Fully automated lead generation + fulfillment pipeline:
1. **Scrapes** Google Maps for businesses with no website
2. **Claude AI** writes personalized cold pitch emails
3. **Stripe** handles the $49 payment automatically
4. **Auto-fulfills**: generates landing page + sends welcome email

---

## Quick Start

### 1. Environment Variables
```bash
cp .env.example server/.env
# Fill in all values in server/.env
```

### 2. Install Dependencies
```bash
# Frontend
npm install

# Backend
cd server && npm install && cd ..
```

### 3. Google Sheets Setup
1. Create a new Google Sheet
2. In row 1, add these exact headers (A→Q):
   `placeId | name | address | city | phone | category | mapsUrl | status | emailSent | emailSentAt | paid | paidAt | stripeSessionId | siteGenerated | siteUrl | scrapedAt | notes`
3. Create a Service Account → [console.cloud.google.com](https://console.cloud.google.com/)
4. Share the sheet with the service account email as **Editor**

### 4. Stripe Setup
1. Create a product "Google Listing Fix + Landing Page" at $49
2. For local webhooks: `stripe listen --forward-to localhost:3001/api/webhook`
3. Copy the webhook secret to `STRIPE_WEBHOOK_SECRET`

### 5. Run
```bash
# Terminal 1 — Backend
npm run server:dev

# Terminal 2 — Frontend Dashboard
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) on your phone browser.

---

## Usage Flow

### Find Leads
- Go to **Leads** → type a niche ("Plumbers") and city ("Dallas, TX")
- Hit **Find Leads** — scrapes Google Maps, stores in your Sheet

### Send Pitches
- Click **Send Pitch** on any lead
- Enter their email address
- Claude writes the email, Stripe link is auto-created, email is sent

### Get Paid
- Business clicks the link, pays $49 via Stripe
- Stripe webhook fires → landing page generated → welcome email sent
- Dashboard updates automatically

---

## APIs Used (All Free Tier Available)
| Service | Free Tier | Get Key |
|---------|-----------|---------|
| Anthropic (Claude) | $5 free credit | console.anthropic.com |
| Google Places | $200/month credit | console.cloud.google.com |
| Google Sheets | Free | console.cloud.google.com |
| Stripe | No monthly fee | dashboard.stripe.com |
| Gmail SMTP | Free | myaccount.google.com/apppasswords |
