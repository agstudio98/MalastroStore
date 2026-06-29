interface FooterProps {
  onPageChange: (page: string) => void;
}

export function Footer({ onPageChange }: FooterProps) {
  const handleLinkClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          {/* Brand Column */}
          <div className="footer-brand">
            <h3 className="logo" onClick={(e) => handleLinkClick('home', e)} style={{ cursor: 'pointer', marginBottom: '1.25rem' }}>
              MalastroStore
            </h3>
            <p>
              Tu minimercado de confianza en Obispo Trejo. Calidad, frescura y excelente atención desde 2023.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="footer-title">Navegación</h4>
            <ul className="footer-links">
              <li>
                <a href="#" className="footer-link" onClick={(e) => handleLinkClick('home', e)}>
                  Inicio
                </a>
              </li>
              <li>
                <a href="#" className="footer-link" onClick={(e) => handleLinkClick('catalog', e)}>
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#" className="footer-link" onClick={(e) => handleLinkClick('messages', e)}>
                  Contáctanos
                </a>
              </li>
            </ul>
          </div>

          {/* Location Column */}
          <div>
            <h4 className="footer-title">Contacto</h4>
            <ul className="footer-links" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>Obispo Trejo 375</li>
              <li>Córdoba, Argentina</li>
              <li>Lunes a Sábados: 9 a 20hs</li>
              <li>contacto@malastrostore.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MalastroStore. Todos los derechos reservados.</p>
          <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>
            Aceptamos MercadoPago · Tarjeta Naranja · Bancor
          </p>
        </div>
      </div>
    </footer>
  );
}
