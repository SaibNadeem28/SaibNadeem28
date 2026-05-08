import nodemailer from 'nodemailer';
import { config } from '../config.js';

function getTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: config.email.user,
      pass: config.email.appPassword,
    },
  });
}

function parseSubjectAndBody(fullText) {
  const lines = fullText.trim().split('\n');
  let subject = 'Quick question about your Google listing';
  let bodyStart = 0;

  if (lines[0].toLowerCase().startsWith('subject:')) {
    subject = lines[0].replace(/^subject:\s*/i, '').trim();
    bodyStart = 1;
    if (lines[1]?.trim() === '') bodyStart = 2;
  }

  const body = lines.slice(bodyStart).join('\n').trim();
  return { subject, body };
}

export async function sendPitchEmail({ to, businessName, emailText, paymentUrl }) {
  const { subject, body } = parseSubjectAndBody(emailText);
  const transporter = getTransporter();

  const htmlBody = body
    .split('\n\n')
    .map((p) => `<p style="margin:0 0 14px 0;line-height:1.6">${p.replace(/\n/g, '<br>')}</p>`)
    .join('');

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:560px;margin:0 auto;padding:24px">
  ${htmlBody}
  <div style="margin-top:24px">
    <a href="${paymentUrl}" style="display:inline-block;background:#2563eb;color:#fff;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:bold;font-size:16px">
      Fix My Listing — $49 →
    </a>
  </div>
  <p style="margin-top:24px;font-size:12px;color:#888">
    ${config.email.fromName} · Reply to unsubscribe
  </p>
</body>
</html>`;

  await transporter.sendMail({
    from: `"${config.email.fromName}" <${config.email.user}>`,
    to,
    subject,
    text: `${body}\n\nFix My Listing ($49): ${paymentUrl}`,
    html,
  });
}

export async function sendWelcomeEmail({ to, businessName, welcomeText, siteUrl }) {
  const transporter = getTransporter();

  const htmlBody = welcomeText
    .split('\n\n')
    .map((p) => `<p style="margin:0 0 14px 0;line-height:1.6">${p.replace(/\n/g, '<br>')}</p>`)
    .join('');

  const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="font-family:Arial,sans-serif;font-size:15px;color:#222;max-width:560px;margin:0 auto;padding:24px">
  <h2 style="color:#16a34a">🎉 You're live, ${businessName}!</h2>
  ${htmlBody}
  <div style="margin-top:24px;padding:16px;background:#f0fdf4;border-radius:8px">
    <strong>Your new site:</strong>
    <a href="${siteUrl}" style="color:#2563eb;display:block;margin-top:4px">${siteUrl}</a>
  </div>
  <p style="margin-top:24px;font-size:12px;color:#888">
    ${config.email.fromName} · ${config.email.user}
  </p>
</body>
</html>`;

  await transporter.sendMail({
    from: `"${config.email.fromName}" <${config.email.user}>`,
    to,
    subject: `🎉 Your new site is live, ${businessName}!`,
    text: `${welcomeText}\n\nYour site: ${siteUrl}`,
    html,
  });
}
