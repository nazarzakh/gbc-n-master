import React from 'react';
import './header.css';

export default function Header() {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'News', path: '/news' },
    { name: 'Football 2027', path: '/football-2027' },
    { name: 'Business', path: '/business' },
    { name: 'Technology', path: '/technology' },
    { name: 'Health', path: '/health' },
    { name: 'Culture', path: '/culture' },
    { name: 'Arts', path: '/arts' },
    { name: 'Travel', path: '/travel' },
    { name: 'Earth', path: '/earth' },
    { name: 'Sport', path: '/sport' },
    { name: 'Audio', path: '/audio' },
    { name: 'Video', path: '/video' },
    { name: 'Live', path: '/live' }
  ];

  return (
    <header className="gbc-header">
      <div className="header-top-bar">
        <div className="logo-container">
          <div className="logo-box"><span className="logo-letter">G</span></div>
          <div className="logo-box"><span className="logo-letter">B</span></div>
          <div className="logo-box"><span className="logo-letter">C</span></div>
        </div>
      </div>

      <div className="header-nav-bar-container">
        <nav className="header-nav-bar">
          {navLinks.map((link) => (
            <a key={link.name} href={link.path} className="nav-link">
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}