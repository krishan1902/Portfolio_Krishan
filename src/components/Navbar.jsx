// import { useState, useEffect } from 'react';

// export default function Navbar() {
//   const [theme, setTheme] = useState('dark');

//   useEffect(() => {
//     // Theme aus localStorage laden
//     const savedTheme = localStorage.getItem('theme') || 'dark';
//     setTheme(savedTheme);
//     document.documentElement.setAttribute('data-theme', savedTheme);
//   }, []);

//   const toggleTheme = () => {
//     const newTheme = theme === 'dark' ? 'light' : 'dark';
//     setTheme(newTheme);
//     document.documentElement.setAttribute('data-theme', newTheme);
//     localStorage.setItem('theme', newTheme);
//   };

//   return (
//     <nav>
//       <div className="nav-container">
//         <div className="flex items-center">
//           <img src="/images/rk.jpg" alt="Logo" width="100"/>
//           <a href="/"><h1 style={{ fontWeight: '700', fontSize: '2.5rem', marginLeft: '0.5rem', color: 'var(--primary)' }}>Raj Krishan</h1></a>
//         </div>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
//           <a href="/experience" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>🧰 Experience</a>
//           <a href="/skills" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>⚒️ Skills</a>
//           <a href="/projects" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>🚀 Projects</a>
//           <a href="/achievements" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>🏆 Achievements</a>
//           <a href="/about" style={{ fontWeight: '600', fontSize: '1.25rem', marginLeft: '1rem' }}>👤 About Me</a>
          
//           <button 
//             onClick={toggleTheme} 
//             className="theme-toggle"
//             aria-label="Toggle theme"
//           >
//             {theme === 'dark' ? (
//               // Sun Icon für Light Mode
//               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
//               </svg>
//             ) : (
//               // Moon Icon für Dark Mode
//               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
//               </svg>
//             )}
//           </button>
//         </div>
//       </div>
//     </nav> 
//   );
// }

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <nav>
      <div className="nav-container">
        <div className="flex items-center" style={{ gap: '1rem' }}>
          <img src="/images/rk.jpg" alt="Logo" width="100" style={{ maxWidth: '80px' }}/>
          <a href="/" style={{ textDecoration: 'none' }}>
            <h1 style={{ fontWeight: '700', fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', color: 'var(--primary)', margin: 0 }}>
              Raj Krishan
            </h1>
          </a>
          
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
          <a href="/experience" style={{ fontWeight: '600', fontSize: '1.25rem' }}>🧰 Experience</a>
          <a href="/skills" style={{ fontWeight: '600', fontSize: '1.25rem' }}>⚒️ Skills</a>
          <a href="/projects" style={{ fontWeight: '600', fontSize: '1.25rem' }}>🚀 Projects</a>
          <a href="/achievements" style={{ fontWeight: '600', fontSize: '1.25rem' }}>🏆 Achievements</a>
          <a href="/about" style={{ fontWeight: '600', fontSize: '1.25rem' }}>👤 About Me</a>
          <button 
            onClick={toggleTheme} 
            className="theme-toggle"
            aria-label="Toggle theme"
            style={{ marginLeft: 'auto' }}
          >
            {theme === 'dark' ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>

        
      </div>
    </nav> 
  );
}