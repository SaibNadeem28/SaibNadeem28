import { useState, useEffect } from 'react';
import ScrapeForm from '../components/ScrapeForm.jsx';
import LeadsTable from '../components/LeadsTable.jsx';

const API = import.meta.env.VITE_API_BASE_URL || '';

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  async function loadLeads() {
    try {
      const res = await fetch(`${API}/api/leads`);
      const data = await res.json();
      setLeads(data.leads || []);
    } catch (_) {}
    setLoading(false);
  }

  useEffect(() => { loadLeads(); }, []);

  function handleNewLeads(newLeads) {
    setLeads((prev) => [...newLeads, ...prev]);
  }

  const filters = ['all', 'new', 'pitched', 'paid', 'fulfilled'];
  const filtered = filter === 'all' ? leads : leads.filter((l) => l.status === filter);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9', marginBottom: 20 }}>
        🎯 Leads
      </h2>

      <ScrapeForm onResults={handleNewLeads} />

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
        <span style={{ marginLeft: 'auto', color: '#475569', fontSize: 13, alignSelf: 'center' }}>
          {filtered.length} lead{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', color: '#94a3b8', padding: 40 }}>Loading leads...</div>
      ) : (
        <LeadsTable leads={filtered} onRefresh={loadLeads} />
      )}
    </div>
  );
}
