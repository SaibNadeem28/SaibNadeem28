import { useState, useEffect } from 'react';

const API = import.meta.env.VITE_API_BASE_URL || '';

export default function Payments() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await fetch(`${API}/api/leads`);
      const data = await res.json();
      setLeads((data.leads || []).filter((l) => l.paid === 'true'));
    } catch (_) {}
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const revenue = leads.length * 49;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9' }}>💰 Payments</h2>
        <div style={{
          background: '#14532d',
          color: '#4ade80',
          padding: '8px 18px',
          borderRadius: 20,
          fontWeight: 700,
          fontSize: 18,
        }}>
          ${revenue} total
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', color: '#94a3b8', padding: 40 }}>Loading...</div>
      ) : leads.length === 0 ? (
        <div style={{
          textAlign: 'center',
          color: '#475569',
          padding: 60,
          background: '#1e293b',
          borderRadius: 12,
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>💸</div>
          <div style={{ fontSize: 16 }}>No payments yet</div>
          <div style={{ fontSize: 13, marginTop: 8 }}>Send pitches from the Leads page to get started</div>
        </div>
      ) : (
        <div style={{ overflowX: 'auto', borderRadius: 12, border: '1px solid #1e293b' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#1e293b', color: '#94a3b8' }}>
                {['Business', 'City', 'Category', 'Amount', 'Paid At', 'Site'].map((h) => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.map((lead, i) => (
                <tr key={i} style={{
                  borderTop: '1px solid #1e293b',
                  background: i % 2 === 0 ? '#0f172a' : '#111827',
                }}>
                  <td style={{ padding: '10px 14px', fontWeight: 600, color: '#f1f5f9' }}>{lead.name}</td>
                  <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{lead.city}</td>
                  <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{lead.category}</td>
                  <td style={{ padding: '10px 14px', color: '#22c55e', fontWeight: 700 }}>$49</td>
                  <td style={{ padding: '10px 14px', color: '#64748b', fontSize: 12 }}>
                    {lead.paidAt ? new Date(lead.paidAt).toLocaleDateString() : '—'}
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    {lead.siteUrl ? (
                      <a href={lead.siteUrl} target="_blank" rel="noreferrer"
                        style={{ color: '#3b82f6', fontSize: 12, fontWeight: 600 }}>
                        View ↗
                      </a>
                    ) : (
                      <span style={{ color: '#475569', fontSize: 12 }}>Generating...</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
