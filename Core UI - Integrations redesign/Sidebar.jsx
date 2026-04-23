// Sidebar.jsx — BankingBridge Admin App Sidebar
// Exports: Sidebar component to window

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Org Dashboard', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
    </svg>
  )},
  { id: 'brands', label: 'Brands', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  )},
  { id: 'loan-officers', label: 'Loan officers', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )},
  { id: 'integrations', label: 'Integrations', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  )},
  { id: 'loan-programs', label: 'Loan programs', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/>
      <line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/>
      <line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  )},
  { id: 'pricing-logs', label: 'Pricing logs', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  )},
  { id: 'engagements', label: 'Engagements', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  )},
  { id: 'stats', label: 'Stats', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  )},
];

function Sidebar({ activeScreen, onNavigate }) {
  const s = {
    sidebar: { background: '#281D57', width: 260, minHeight: '100vh', display: 'flex', flexDirection: 'column', flexShrink: 0 },
    logoRow: { padding: '20px 20px 16px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(255,255,255,0.08)' },
    logoIcon: { width: 36, height: 36, background: '#63C7C4', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    logoText: { color: '#fff', fontWeight: 500, fontSize: 16, fontFamily: 'Roboto' },
    nav: { flex: 1, padding: '12px 0' },
    navItem: (active) => ({
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px', cursor: 'pointer',
      position: 'relative', background: active ? 'rgba(255,255,255,0.10)' : 'transparent',
      transition: 'background 0.15s',
    }),
    activeBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: '#63C7C4', borderRadius: '0 2px 2px 0' },
    navIcon: (active) => ({ color: active ? '#fff' : 'rgba(255,255,255,0.55)', display: 'flex', alignItems: 'center' }),
    navLabel: (active) => ({ fontSize: 14, fontWeight: active ? 500 : 400, color: active ? '#fff' : 'rgba(255,255,255,0.6)', fontFamily: 'Roboto' }),
    footer: { padding: '16px 16px', borderTop: '1px solid rgba(255,255,255,0.08)' },
    downloadCard: { background: 'rgba(255,255,255,0.10)', borderRadius: 8, padding: 12 },
    downloadTitle: { fontSize: 12, fontWeight: 500, color: '#fff', marginBottom: 2 },
    downloadSub: { fontSize: 11, color: 'rgba(255,255,255,0.55)', lineHeight: 1.4, marginBottom: 8 },
    downloadBtn: { fontSize: 12, fontWeight: 500, color: '#63C7C4', cursor: 'pointer' },
    sectionLabel: { padding: '12px 20px 4px', fontSize: 10, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.3)' },
  };

  return (
    <div style={s.sidebar}>
      <div style={s.logoRow}>
        <div style={s.logoIcon}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          </svg>
        </div>
        <span style={s.logoText}>BankingBridge</span>
      </div>
      <div style={s.nav}>
        {NAV_ITEMS.map(item => {
          const active = activeScreen === item.id;
          return (
            <div key={item.id} style={s.navItem(active)} onClick={() => onNavigate(item.id)}>
              {active && <div style={s.activeBar} />}
              <span style={s.navIcon(active)}>{item.icon}</span>
              <span style={s.navLabel(active)}>{item.label}</span>
            </div>
          );
        })}
        <div style={s.sectionLabel}>OTHER RESOURCES</div>
        <div style={{ ...s.navItem(false), gap: 8 }}>
          <span style={s.navIcon(false)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          </span>
          <span style={s.navLabel(false)}>Help Articles ↗</span>
        </div>
        <div style={{ ...s.navItem(false), gap: 8 }}>
          <span style={s.navIcon(false)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 3 21 3 21 9"/><path d="M10 14L21 3"/><path d="M21 16v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>
          </span>
          <span style={s.navLabel(false)}>Collapse view</span>
        </div>
      </div>
      <div style={s.footer}>
        <div style={s.downloadCard}>
          <div style={s.downloadTitle}>Download Mobile App</div>
          <div style={s.downloadSub}>Your Mortgage Lead Command Center—Now in Your Pocket</div>
          <div style={s.downloadBtn}>Download Now</div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Sidebar });
