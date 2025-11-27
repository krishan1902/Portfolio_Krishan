import React from 'react';
import Navbar from '../components/Navbar.jsx';
import '../styles/global.css';

export default function MainLayout({ children }) {
  return (
    <div>
      <Navbar />
      <main className="container">{children}</main>
    </div>
  );
}
