// TopBar.jsx — BankingBridge Admin App Top Bar
// Exports: TopBar component to window

function TopBar({ title, subtitle, onAddNew }) {
  const s = {
    bar: { height: 56, background: '#fff', borderBottom: '1px solid #E4E4E4', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 16, flexShrink: 0 },
    searchWrap: { flex: 1, maxWidth: 320, position: 'relative' },
    searchIcon: { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#A3A3A9' },
    searchInput: { width: '100%', height: 36, border: '1px solid #E4E4E4', borderRadius: 4, padding: '0 12px 0 36px', fontFamily: 'Roboto', fontSize: 14, color: '#232227', background: '#FAFAFA', outline: 'none' },
    inviteBtn: { background: '#63C7C4', color: '#fff', border: 'none', borderRadius: 4, height: 36, padding: '0 16px', fontFamily: 'Roboto', fontWeight: 500, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 },
    iconBtn: { background: 'transparent', border: 'none', color: '#232227', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'Roboto', fontSize: 14, padding: '0 8px', height: 36 },
    avatar: { width: 32, height: 32, borderRadius: '50%', background: '#786FF6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer' },
  };

  return (
    <div style={s.bar}>
      <div style={s.searchWrap}>
        <span style={s.searchIcon}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </span>
        <input style={s.searchInput} placeholder="Search for anything" />
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
        <button style={s.iconBtn}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          Recent activity
        </button>
        <button style={{ ...s.iconBtn, color: '#63C7C4' }} onClick={onAddNew}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          Add New
        </button>
        <div style={s.avatar}>JK</div>
      </div>
    </div>
  );
}

function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ padding: '24px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: 'Roboto', fontWeight: 500, fontSize: 20, color: '#232227' }}>{title}</span>
        {subtitle && <><span style={{ color: '#A3A3A9', fontSize: 14 }}>·</span><span style={{ fontFamily: 'Roboto', fontSize: 14, color: '#A3A3A9' }}>{subtitle}</span></>}
      </div>
      {action}
    </div>
  );
}

Object.assign(window, { TopBar, PageHeader });
