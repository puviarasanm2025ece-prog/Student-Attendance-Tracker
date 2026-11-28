// One card per class session. The strip shows one cell per student.
export default function SessionCard({ session: s }) {
  const unmarked = s.total - s.present - s.late - s.absent;
  const marked = unmarked === 0;
  const cells = [
    ...Array(s.present).fill('p'),
    ...Array(s.late).fill('l'),
    ...Array(s.absent).fill('a'),
    ...Array(unmarked).fill(''),
  ];

  return (
    <article className="card">
      <span className={`tag ${marked ? 'tag--marked' : 'tag--open'}`}>
        {marked ? 'Marked' : `${unmarked} not marked`}
      </span>
      <h3>{s.course}</h3>
      <div className="meta">{s.time}, Room {s.room}</div>
      <div
        className="strip"
        role="img"
        aria-label={`${s.present} present, ${s.late} late, ${s.absent} absent of ${s.total}`}
      >
        {cells.map((c, i) => <span key={i} className={`cell${c ? ` cell--${c}` : ''}`} />)}
      </div>
      <div className="tally">
        <span>Present {s.present}</span>
        <span>Late {s.late}</span>
        <span>Absent {s.absent}</span>
      </div>
      <button type="button" className="btn">{marked ? 'Review attendance' : 'Mark attendance'}</button>
    </article>
  );
}
