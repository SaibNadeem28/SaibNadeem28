import { useState, useEffect } from 'react';
import StatusPill from '../components/StatusPill.jsx';

const API = import.meta.env.VITE_API_BASE_URL || '';

export default function Emails() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  async function load() {
    try {
      const res = await fetch(`${API}/api/leads`);
      const data = await res.json();
      // Only show leads that have been pitched
      setLeads((data.leads || []).filter((l) => l.emailSent === 'true'));
    } catch (_) {}
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const filters = ['all', 'sent', 'opened', 'replied'];
  const filtered = filter === 'all' ? leads : leads.filter((l) => {
    if (filter === 'sent') return l.status === 'pitched';
    if (filter === 'opened') return l.status === 'opened';
    if (filter === 'replied') return l.status === 'replied';
    return true;
  });

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9', marginBottom: 20 }}>
        ✉️ Email Campaigns
      </h2>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              fontSize: 13,
              fontWeight: filter === f ? 700 : 400,
              background: filter === f ? '#2563eb' : '#1e293b',
              color: filter === f ? '#fff' : '#94a3b8',
              border: '1px solid ' + (filter === f ? '#3b82f6' : '#334155'),
            }}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', color: '#94a3b8', padding: 40 }}>Loading...</div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#475569', padding: 40 }}>
          No emails sent yet. Go to Leads and send your first pitch!
        </div>
      ) : (
        <div style={{ overflowX: 'auto', borderRadius: 12, border: '1px solid #1e293b' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#1e293b', color: '#94a3b8' }}>
                {['Business', 'City', 'Status', 'Sent At', 'Payment'].map((h) => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead, i) => (
                <tr key={i} style={{
                  borderTop: '1px solid #1e293b',
                  background: i % 2 === 0 ? '#0f172a' : '#111827',
                }}>
                  <td style={{ padding: '10px 14px', fontWeight: 600, color: '#f1f5f9' }}>{lead.name}</td>
                  <td style={{ padding: '10px 14px', color: '#94a3b8' }}>{lead.city}</td>
                  <td style={{ padding: '10px 14px' }}><StatusPill status={lead.status} /></td>
                  <td style={{ padding: '10px 14px', color: '#64748b', fontSize: 12 }}>
                    {lead.emailSentAt ? new Date(lead.emailSentAt).toLocaleDateString() : '—'}
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    <StatusPill status={lead.paid === 'true' ? 'paid' : 'false'} />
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
