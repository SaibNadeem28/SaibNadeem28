import { useEffect, useState } from 'react';
import StatsPanel from '../components/StatsPanel.jsx';
import StatusPill from '../components/StatusPill.jsx';

const API = import.meta.env.VITE_API_BASE_URL || '';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, new: 0, pitched: 0, paid: 0, fulfilled: 0, revenue: 0 });
  const [recentPaid, setRecentPaid] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const res = await fetch(`${API}/api/leads`);
      const data = await res.json();
      setStats(data.stats || stats);
      const paid = (data.leads || []).filter((l) => l.paid === 'true').slice(-5).reverse();
      setRecentPaid(paid);
    } catch (_) {}
    setLoading(false);
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
        Loading dashboard...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#f1f5f9' }}>LeadGen Command Center</h1>
        <p style={{ color: '#94a3b8', fontSize: 14, marginTop: 4 }}>
          Auto-refreshes every 30s · Powered by Claude AI
        </p>
      </div>

      <StatsPanel stats={stats} />

      <div style={{
        background: '#1e293b',
        border: '1px solid #334155',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
      }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: '#f1f5f9' }}>
          💰 Recent Payments
        </div>
        {recentPaid.length === 0 ? (
          <p style={{ color: '#475569', fontSize: 14 }}>No payments yet. Send pitches to get started.</p>
        ) : (
          recentPaid.map((lead, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 0',
              borderBottom: i < recentPaid.length - 1 ? '1px solid #334155' : 'none',
            }}>
              <div>
                <div style={{ fontWeight: 600, color: '#f1f5f9', fontSize: 14 }}>{lead.name}</div>
                <div style={{ color: '#94a3b8', fontSize: 12 }}>{lead.city} · {lead.category}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: '#22c55e', fontWeight: 700 }}>$49</div>
                {lead.siteUrl && (
                  <a href={lead.siteUrl} target="_blank" rel="noreferrer"
                    style={{ color: '#3b82f6', fontSize: 11 }}>View site ↗</a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{
        background: '#1a2035',
        border: '1px solid #1e3a5f',
        borderRadius: 12,
        padding: 20,
      }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8, color: '#60a5fa' }}>
          🤖 How it works
        </div>
        <ol style={{ color: '#94a3b8', fontSize: 13, lineHeight: 1.8, paddingLeft: 20 }}>
          <li><strong style={{ color: '#cbd5e1' }}>Leads page</strong> → scrape Google Maps for businesses with no website</li>
          <li><strong style={{ color: '#cbd5e1' }}>Send Pitch</strong> → Claude writes a personalized email + Stripe link is auto-created</li>
          <li><strong style={{ color: '#cbd5e1' }}>Business pays $49</strong> → Stripe webhook triggers auto-fulfillment</li>
          <li><strong style={{ color: '#cbd5e1' }}>Landing page goes live</strong> → welcome email sent automatically</li>
        </ol>
      </div>
    </div>
  );
}
