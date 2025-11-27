import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>Raj Krishan</h3>
          <p>Software Engineer</p>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Me</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/experience">Experience</a></li>
            <li><a href="/achievements">Achievements</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li>📍 Salzburg, Austria</li>
            <li>📧 <a href="mailto:krishan@gmx.at">krishan@gmx.at</a></li>
            <li>💻 <a href="https://www.github.com/Krishan1902" target="_blank">Visit Me on Github</a></li>
            <li>🕸️ <a href="https://www.linkedin.com/in/raj-krishan-a2b9b0340/" target="_blank">Connect on LinkedIn</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Raj Krishan — All rights reserved.
      </div>
    </footer>
  );
}
