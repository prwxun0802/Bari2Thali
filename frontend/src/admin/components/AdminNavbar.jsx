export default function AdminNavbar({ name, onMenu }) {
  return (
    <header className="adm-navbar">
      <button type="button" className="adm-menu" aria-label="Open menu" onClick={onMenu}>
        ☰
      </button>
      <span className="adm-sample">Sample data, not a live database</span>
      <div className="adm-user">
        <span className="adm-avatar">{name.charAt(0).toUpperCase() || 'A'}</span>
        {name}
      </div>
    </header>
  )
}
