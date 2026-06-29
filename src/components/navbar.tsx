import { useState } from 'react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'catalog', label: 'Catálogo' },
    { id: 'messages', label: 'Contáctanos' },
  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <h1 className="logo" onClick={() => handleNavClick('home')}>
          MalastroStore
        </h1>

        {/* Desktop Navigation */}
        <ul className="nav-links desktop-only">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href="#"
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger Menu Button */}
        <button
          className={`nav-toggle ${isMenuOpen ? 'open' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Mobile Navigation Drawer */}
        <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-links">
            {navItems.map((item, index) => (
              <li 
                key={item.id} 
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                  opacity: isMenuOpen ? 1 : 0,
                  transition: `transform 0.4s ease ${index * 0.05}s, opacity 0.4s ease ${index * 0.05}s`
                }}
              >
                <a
                  href="#"
                  className={`mobile-nav-link ${currentPage === item.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Drawer Overlay */}
        {isMenuOpen && (
          <div 
            className="drawer-overlay" 
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </div>
    </nav>
  );
}
