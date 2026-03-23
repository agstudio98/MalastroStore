interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'catalog', label: 'Catálogo' },
    { id: 'messages', label: 'Contáctanos' },
  ];

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <h1 className="logo" onClick={() => onPageChange('home')}>MalastroStore</h1>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a 
                href="#"
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
