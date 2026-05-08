const STATUS_STYLES = {
  new:       { bg: '#1e293b', color: '#94a3b8', label: 'New' },
  pitched:   { bg: '#1e3a5f', color: '#60a5fa', label: 'Pitched' },
  paid:      { bg: '#14532d', color: '#4ade80', label: 'Paid' },
  fulfilled: { bg: '#1a2e1a', color: '#22c55e', label: 'Live' },
  sent:      { bg: '#1e3a5f', color: '#60a5fa', label: 'Sent' },
  opened:    { bg: '#3b2a00', color: '#fbbf24', label: 'Opened' },
  replied:   { bg: '#2d1b69', color: '#a78bfa', label: 'Replied' },
  true:      { bg: '#14532d', color: '#4ade80', label: 'Yes' },
  false:     { bg: '#1e293b', color: '#94a3b8', label: 'No' },
};

export default function StatusPill({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES.new;
  return (
    <span style={{
      display: 'inline-block',
      background: s.bg,
      color: s.color,
      borderRadius: 20,
      padding: '3px 10px',
      fontSize: 12,
      fontWeight: 600,
      whiteSpace: 'nowrap',
    }}>
      {s.label}
    </span>
  );
}
