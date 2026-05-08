import { useState } from 'react';

const API = import.meta.env.VITE_API_BASE_URL || '';

export default function ScrapeForm({ onResults }) {
  const [niche, setNiche] = useState('Plumbers');
  const [city, setCity] = useState('');
  const [maxResults, setMaxResults] = useState(20);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleScrape(e) {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch(`${API}/api/scrape`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche, city, maxResults }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setMessage(`Found ${data.count} leads with no website in "${niche}, ${city}"`);
      onResults(data.leads || []);
    } catch (err) {
      setMessage('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    background: '#1e293b',
    border: '1px solid #334155',
    color: '#f1f5f9',
    borderRadius: 8,
    padding: '10px 14px',
    fontSize: 14,
    width: '100%',
  };

  return (
    <form onSubmit={handleScrape} style={{
      background: '#1e293b',
      border: '1px solid #334155',
      borderRadius: 12,
      padding: 20,
      marginBottom: 24,
    }}>
      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: '#f1f5f9' }}>
        🔍 Scrape New Leads
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <div>
          <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>Niche</label>
          <input
            style={inputStyle}
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            placeholder="e.g. Plumbers"
            required
          />
        </div>
        <div>
          <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>City</label>
          <input
            style={inputStyle}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Dallas, TX"
            required
          />
        </div>
      </div>
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 12, color: '#94a3b8', display: 'block', marginBottom: 6 }}>
          Max Results: {maxResults}
        </label>
        <input
          type="range" min="5" max="60" step="5"
          value={maxResults}
          onChange={(e) => setMaxResults(Number(e.target.value))}
          style={{ width: '100%', accentColor: '#3b82f6' }}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        style={{
          background: loading ? '#1e3a5f' : '#2563eb',
          color: '#fff',
          padding: '12px 24px',
          borderRadius: 10,
          fontWeight: 700,
          fontSize: 15,
          width: '100%',
          opacity: loading ? 0.7 : 1,
          transition: 'opacity 0.2s',
        }}
      >
        {loading ? '⏳ Scraping Google Maps...' : '🚀 Find Leads'}
      </button>
      {message && (
        <div style={{
          marginTop: 12,
          padding: '10px 14px',
          background: message.startsWith('Error') ? '#2d1515' : '#0f2d1a',
          color: message.startsWith('Error') ? '#ef4444' : '#22c55e',
          borderRadius: 8,
          fontSize: 13,
        }}>
          {message}
        </div>
      )}
    </form>
  );
}
