import { useState } from 'react';
import StatusPill from './StatusPill.jsx';

const API = import.meta.env.VITE_API_BASE_URL || '';

async function sendPitch(placeId, email, setLoading, onDone) {
  const toEmail = prompt(`Enter email for this business (or skip to just preview):`);
  if (!toEmail) return;
  setLoading(placeId);
  try {
    const res = await fetch(`${API}/api/pitch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placeId, toEmail }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    alert(`Email sent! Stripe payment link created.\n\nEmail preview:\n\n${data.preview?.slice(0, 300)}...`);
    onDone();
  } catch (err) {
    alert('Error: ' + err.message);
  } finally {
    setLoading(null);
  }
}

export default function LeadsTable({ leads = [], onRefresh }) {
  const [loading, setLoading] = useState(null);

  if (leads.length === 0) {
    return (
      <div style={{ textAlign: 'center', color: '#94a3b8', padding: '48px 0' }}>
        No leads yet. Use the scraper above to find businesses.
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'auto', borderRadius: 12, border: '1px solid #1e293b' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: '#1e293b', color: '#94a3b8' }}>
            {['Business', 'City', 'Phone', 'Category', 'Status', 'Action'].map((h) => (
              <th key={h} style={{ padding: '10px 14px', textAlign: 'left', whiteSpace: 'nowrap' }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {leads.map((lead, i) => (
            <tr
              key={lead.placeId || i}
              style={{
                borderTop: '1px solid #1e293b',
                background: i % 2 === 0 ? '#0f172a' : '#111827',
              }}
            >
              <td style={{ padding: '10px 14px', fontWeight: 600, color: '#f1f5f9' }}>
                {lead.name}
                {lead.mapsUrl && (
                  <a href={lead.mapsUrl} target="_blank" rel="noreferrer"
                    style={{ marginLeft: 6, fontSize: 11, color: '#3b82f6' }}>↗</a>
                )}
              </td>
              <td style={{ padding: '10px 14px', color: '#cbd5e1' }}>{lead.city}</td>
              <td style={{ padding: '10px 14px', color: '#cbd5e1' }}>
                {lead.phone
                  ? <a href={`tel:${lead.phone}`} style={{ color: '#22c55e', textDecoration: 'none' }}>{lead.phone}</a>
                  : <span style={{ color: '#475569' }}>—</span>}
              </td>
              <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{lead.category}</td>
              <td style={{ padding: '10px 14px' }}>
                <StatusPill status={lead.status || 'new'} />
              </td>
              <td style={{ padding: '10px 14px' }}>
                {(lead.status === 'new' || lead.status === 'pitched') && (
                  <button
                    onClick={() => sendPitch(lead.placeId, lead.email, setLoading, onRefresh)}
                    disabled={loading === lead.placeId}
                    style={{
                      background: '#2563eb',
                      color: '#fff',
                      padding: '6px 14px',
                      borderRadius: 8,
                      fontSize: 12,
                      fontWeight: 600,
                      opacity: loading === lead.placeId ? 0.6 : 1,
                    }}
                  >
                    {loading === lead.placeId ? '...' : lead.status === 'pitched' ? 'Re-send' : 'Send Pitch'}
                  </button>
                )}
                {lead.status === 'fulfilled' && lead.siteUrl && (
                  <a href={lead.siteUrl} target="_blank" rel="noreferrer"
                    style={{ color: '#22c55e', fontSize: 12 }}>View Site ↗</a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
