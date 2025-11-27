export default function ProjectCard({ title, desc, image, fallback, repo, tags, stars, updated }) {
  return (
    <div className="card">
      <img src={image} onError={(e) => { e.currentTarget.src = fallback; }} alt={title} style={{ borderRadius: '0.75rem', marginBottom: '1rem' }} />
      <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ color: '#ccc', marginBottom: '0.75rem' }}>{desc}</p>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        {tags.map(tag => <span style={{ background: 'var(--primary)', color: '#fff', padding: '0.25rem 0.5rem', borderRadius: '0.5rem', fontSize: '0.75rem' }}>{tag}</span>)}
      </div>
      <a href={repo} target="_blank" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'underline' }}>Check out the GitHub-repo</a>
    </div>
  );
}
