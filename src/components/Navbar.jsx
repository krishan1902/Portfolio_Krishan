export default function Navbar() {
  return (
    <nav>
      <div className="nav-container">
        <div className="flex items-center">
          <img src="/images/rk.jpg" alt="Logo" width="100"/>
          <a href="/"><h1 style={{ fontWeight: '700', fontSize: '2.5rem', marginLeft: '0.5rem', color: 'var(--primary)' }}>Raj Krishan</h1></a>
        </div>
        <div>
          <a href="/experience" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>🧰 Experience</a>
          <a href="/skills" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>⚒️ Skills</a>
          <a href="/projects" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>🚀 Projects</a>
          <a href="/achievements" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>🏆 Achievements</a>
          <a href="/about" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>👤 About Me</a>
        </div>
      </div>
    </nav> 
  );
}
