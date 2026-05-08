import { config } from '../config.js';

const PLACES_BASE = 'https://maps.googleapis.com/maps/api/place';

async function textSearch(query) {
  const url = `${PLACES_BASE}/textsearch/json?query=${encodeURIComponent(query)}&key=${config.googlePlaces.apiKey}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places API error: ${data.status} - ${data.error_message || ''}`);
  }
  return data.results || [];
}

async function getPlaceDetails(placeId) {
  const fields = 'name,formatted_address,formatted_phone_number,website,business_status,types,url';
  const url = `${PLACES_BASE}/details/json?place_id=${placeId}&fields=${fields}&key=${config.googlePlaces.apiKey}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.result || {};
}

function extractCity(address) {
  if (!address) return '';
  const parts = address.split(',');
  return parts.length >= 2 ? parts[parts.length - 2].trim() : parts[0].trim();
}

function getCategoryFromTypes(types = []) {
  const map = {
    plumber: 'Plumber',
    electrician: 'Electrician',
    painter: 'Painter',
    roofing_contractor: 'Roofer',
    locksmith: 'Locksmith',
    car_repair: 'Auto Repair Shop',
    dentist: 'Dentist',
    beauty_salon: 'Salon',
    restaurant: 'Restaurant',
    bakery: 'Bakery',
    gym: 'Gym',
    lawyer: 'Law Firm',
  };
  for (const t of types) {
    if (map[t]) return map[t];
  }
  return types[0]?.replace(/_/g, ' ') || 'Local Business';
}

export async function scrapeLeads({ niche, city, maxResults = 20 }) {
  const query = `${niche} in ${city}`;
  const places = await textSearch(query);
  const leads = [];

  for (const place of places.slice(0, maxResults)) {
    const details = await getPlaceDetails(place.place_id);

    // Only target businesses with no website (primary filter)
    const hasWebsite = Boolean(details.website);
    // "Claim this business" shows as no user_ratings_total or low confidence — approximate with no website
    if (hasWebsite) continue;

    leads.push({
      placeId: place.place_id,
      name: details.name || place.name,
      address: details.formatted_address || place.vicinity || '',
      city: extractCity(details.formatted_address || place.vicinity || ''),
      phone: details.formatted_phone_number || '',
      website: details.website || '',
      hasWebsite,
      category: getCategoryFromTypes(details.types || place.types || []),
      mapsUrl: details.url || '',
      status: 'new',
      emailSent: false,
      paid: false,
      siteGenerated: false,
      scrapedAt: new Date().toISOString(),
    });
  }

  return leads;
}
