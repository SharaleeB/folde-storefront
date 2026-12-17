type Props = { cover?: string; elastic?: string; count?: number; compact?: boolean };
export function JournalArt({ cover = '#642b3b', elastic = '#a8cce1', count = 5, compact = false }: Props) {
  return <div className={`journal-stage${compact ? ' journal-stage-compact' : ''}`} aria-label="Illustration of a refillable folde journal" role="img">
    <div className="journal-shadow" />
    <div className="journal-book" style={{ background: cover }}>
      <div className="journal-spine" />
      <div className="journal-seam" />
      <div className="journal-word">folde<span>.</span></div>
      <div className="journal-elastics">{Array.from({ length: count }, (_, i) => <i key={i} style={{ background: elastic, left: `${19 + i * 13}%` }} />)}</div>
      <div className="journal-bottom-stamp">YOUR EVERYDAY SIDEKICK</div>
    </div>
    <div className="journal-insert"><span>NOTES &amp; THOUGHTS</span><div /><div /><div /></div>
    <div className="journal-charm" />
  </div>;
}
