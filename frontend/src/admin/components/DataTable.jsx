import { useState } from 'react'

// One table used by every list page: search box, optional dropdown filter, rows.
export default function DataTable({ columns, rows, searchKeys, filterKey, filterLabel }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const options = filterKey ? ['All', ...new Set(rows.map((r) => r[filterKey]))] : []
  const visible = rows.filter((row) => {
    const text = searchKeys.map((k) => row[k]).join(' ').toLowerCase()
    const matchesSearch = text.includes(search.trim().toLowerCase())
    const matchesFilter = filter === 'All' || row[filterKey] === filter
    return matchesSearch && matchesFilter
  })

  return (
    <section className="adm-card">
      <div className="adm-toolbar">
        <input
          type="search"
          placeholder="Search..."
          aria-label="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {filterKey && (
          <select aria-label={filterLabel} value={filter} onChange={(e) => setFilter(e.target.value)}>
            {options.map((o) => (
              <option key={o} value={o}>
                {o === 'All' ? `All (${filterLabel})` : o}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="adm-scroll">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.label}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.id}>
                {columns.map((c) => (
                  <td key={c.label}>{c.render ? c.render(row) : row[c.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {visible.length === 0 && <p className="adm-empty">Nothing matches your search.</p>}
      <p className="adm-muted">
        Showing {visible.length} of {rows.length}
      </p>
    </section>
  )
}
