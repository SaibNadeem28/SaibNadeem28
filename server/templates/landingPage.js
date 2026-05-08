export function generateLandingPageHTML(business) {
  const { name, category, city, phone, address, mapsUrl } = business;

  const categoryColors = {
    Plumber: '#1e40af',
    Electrician: '#d97706',
    Roofer: '#7c3aed',
    Locksmith: '#b91c1c',
    Dentist: '#0e7490',
    Salon: '#be185d',
    Restaurant: '#15803d',
    Gym: '#b45309',
    default: '#1e3a5f',
  };

  const color = categoryColors[category] || categoryColors.default;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name} — ${category} in ${city}</title>
  <meta name="description" content="${name} is a trusted ${category.toLowerCase()} serving ${city}. Call us today!">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #1a1a1a; }

    .hero {
      background: ${color};
      color: white;
      padding: 60px 24px 48px;
      text-align: center;
    }
    .hero h1 { font-size: clamp(28px, 6vw, 52px); font-weight: 800; margin-bottom: 10px; }
    .hero p { font-size: clamp(16px, 3vw, 22px); opacity: 0.9; margin-bottom: 32px; }
    .cta-btn {
      display: inline-block;
      background: #fff;
      color: ${color};
      padding: 16px 36px;
      border-radius: 50px;
      font-size: 20px;
      font-weight: 700;
      text-decoration: none;
    }

    .badges {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
      padding: 32px 24px;
      background: #f8fafc;
    }
    .badge {
      background: white;
      border: 2px solid ${color};
      color: ${color};
      padding: 10px 20px;
      border-radius: 50px;
      font-weight: 600;
      font-size: 14px;
    }

    .about {
      max-width: 700px;
      margin: 0 auto;
      padding: 48px 24px;
      text-align: center;
    }
    .about h2 { font-size: 28px; color: ${color}; margin-bottom: 16px; }
    .about p { font-size: 17px; line-height: 1.7; color: #444; }

    .contact {
      background: ${color};
      color: white;
      padding: 48px 24px;
      text-align: center;
    }
    .contact h2 { font-size: 28px; margin-bottom: 24px; }
    .contact-item { font-size: 18px; margin: 12px 0; }
    .contact-item a { color: white; text-decoration: none; font-weight: 600; }

    .footer {
      background: #111;
      color: #888;
      text-align: center;
      padding: 16px;
      font-size: 13px;
    }
  </style>
</head>
<body>

  <section class="hero">
    <h1>${name}</h1>
    <p>Trusted ${category} serving ${city}</p>
    ${phone ? `<a class="cta-btn" href="tel:${phone.replace(/\D/g, '')}">📞 Call Now</a>` : ''}
  </section>

  <section class="badges">
    <div class="badge">✅ Google Verified</div>
    <div class="badge">⭐ 5-Star Service</div>
    <div class="badge">📍 Serving ${city}</div>
    <div class="badge">🚀 Fast Response</div>
  </section>

  <section class="about">
    <h2>About ${name}</h2>
    <p>
      We are a locally owned and operated ${category.toLowerCase()} based in ${city}.
      Our team is committed to delivering fast, reliable, and affordable service to every customer.
      Whether it's an emergency or a scheduled job, we're the team you can trust.
    </p>
  </section>

  <section class="contact">
    <h2>Get In Touch</h2>
    ${phone ? `<div class="contact-item">📞 <a href="tel:${phone.replace(/\D/g, '')}">${phone}</a></div>` : ''}
    ${address ? `<div class="contact-item">📍 ${address}</div>` : ''}
    ${mapsUrl ? `<div class="contact-item" style="margin-top:20px"><a href="${mapsUrl}" style="background:white;color:${color};padding:12px 24px;border-radius:50px;font-weight:700;text-decoration:none">View on Google Maps →</a></div>` : ''}
  </section>

  <footer class="footer">
    <p>© ${new Date().getFullYear()} ${name} · All rights reserved</p>
  </footer>

</body>
</html>`;
}
