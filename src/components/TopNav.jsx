const pad2 = (n) => String(n).padStart(2, '0')

export default function TopNav({ bkk, pages, activePage, onNavigate }) {
  const timeStr = `${pad2(bkk.hour)}:${pad2(bkk.minute)}:${pad2(bkk.second)}`

  return (
    <nav className="topbar">
      <div className="topbar__brand">
        <span aria-hidden="true">🔔</span> ม.5/2 <span className="topbar__brand-sub">เดลี่แดชบอร์ด</span>
      </div>
      <div className="topbar__tabs">
        {pages.map((p) => (
          <button
            key={p.id}
            className={`topbar__tab${activePage === p.id ? ' is-active' : ''}`}
            onClick={() => onNavigate(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="topbar__clock" aria-label="เวลาประเทศไทยตอนนี้">
        {timeStr} <span className="topbar__clock-tz">น. (ไทย)</span>
      </div>
    </nav>
  )
}
