const paths = {
  sprout: 'M12 21v-9M12 12C12 8 9 5 4 5c0 4 3 7 8 7zM12 14c0-3 3-6 8-6 0 4-3 6-8 6z',
  basket: 'M3 10h18l-2 10H5L3 10zM8 10l4-6 4 6M9 14v2M15 14v2',
  shield: 'M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6l8-3zM9 12l2 2 4-4',
  link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
  tag: 'M3 12V4h8l10 10-8 8L3 12zM7.500 8.500h.01',
}

export default function Icon({ name }) {
  return (
    <span className="lp-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={paths[name]} />
      </svg>
    </span>
  )
}
