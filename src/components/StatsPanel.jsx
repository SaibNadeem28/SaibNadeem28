export default function StatsPanel({ stats }) {
  const items = [
    { label: 'Total Leads', value: stats.total, color: '#3b82f6' },
    { label: 'Pitched', value: stats.pitched, color: '#eab308' },
    { label: 'Paid', value: stats.paid, color: '#22c55e' },
    { label: 'Revenue', value: `$${stats.revenue}`, color: '#a78bfa' },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 12,
      marginBottom: 24,
    }}>
      {items.map((item) => (
        <div key={item.label} style={{
          background: '#1e293b',
          border: '1px solid #334155',
          borderRadius: 12,
          padding: '16px 14px',
        }}>
          <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>{item.label}</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: item.color }}>{item.value}</div>
        </div>
      ))}
    </div>
  );
}
