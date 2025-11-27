export default function TimeLine({ title, year }) {
  return (
    <div className="timeline-item">
      <div className="timeline-year">{year}</div>
      <div className="timeline-content">
        <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--secondary)' }}>{title}</h3>
      </div>
    </div>
  );
}
