import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config.js';

const client = new Anthropic({ apiKey: config.claude.apiKey });

export async function generatePitchEmail(business) {
  const { name, address, city, phone, category, competitor } = business;

  const prompt = `You are a local digital marketing consultant. Write a short, urgent, conversational cold email to a local business owner.

Business details:
- Business Name: ${name}
- Type: ${category}
- City: ${city}
- Issue: No website OR unverified Google Business listing

Email requirements:
- Subject line included at top as "Subject: [subject]"
- 3-4 short paragraphs max
- Mention you tried to find them on your phone
- Mention their Google listing shows "Claim this business" or has no website
- Reference a local competitor (use: ${competitor || `another ${category} in ${city}`}) who IS verified
- State they are likely losing 10+ customers per week
- Offer to fix it + build a basic landing page for $49
- Include urgency (limited time, limited spots)
- End with a clear CTA: click the payment link below
- Sound human, NOT like a bot. Casual but professional.
- Do NOT use generic phrases like "I hope this email finds you well"
- Keep total email under 180 words

Return ONLY the email text (subject line first, then body). No extra commentary.`;

  const message = await client.messages.create({
    model: config.claude.model,
    max_tokens: 400,
    messages: [{ role: 'user', content: prompt }],
  });

  return message.content[0].text;
}

export async function generateWelcomeMessage(business, siteUrl) {
  const prompt = `Write a short, warm welcome email for a local business owner who just paid $49 to get their Google Business listing verified and a basic landing page built.

Business: ${business.name} (${business.category} in ${business.city})
Their new site URL: ${siteUrl}

Include:
- Congrats on taking action
- Their new site is live at the URL above
- 3-step instructions to verify their Google Business listing (claim → verify by postcard/phone → confirm)
- Tell them they'll start appearing in local searches within 3-7 days
- Your contact email for support

Keep it under 150 words. Friendly and celebratory tone.
Return ONLY the email text.`;

  const message = await client.messages.create({
    model: config.claude.model,
    max_tokens: 300,
    messages: [{ role: 'user', content: prompt }],
  });

  return message.content[0].text;
}
