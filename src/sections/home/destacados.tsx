export function Destacados() {
  const features = [
    {
      id: '01',
      title: 'Envíos Rápidos',
      desc: 'Entregamos tus pedidos en tiempo récord en todo Obispo Trejo. Eficiencia garantizada en cada entrega.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
    },
    {
      id: '02',
      title: 'Variedad Única',
      desc: 'Desde productos frescos del día hasta artículos de primera necesidad y las mejores marcas del mercado.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
    },
    {
      id: '03',
      title: 'Precios Justos',
      desc: 'Equilibrio perfecto entre calidad y ahorro. Precios competitivos para cuidar la economía de tu hogar.',
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      ),
    }
  ];

  return (
    <section className="section fade-in" id="destacados" style={{ padding: '8rem 0', background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          textAlign: 'center',
          marginBottom: '5rem',
        }}>
          <span className="tag" style={{ marginBottom: '1.5rem', letterSpacing: '0.2em' }}>Propuesta de Valor</span>
          <h2 style={{
            fontFamily: 'var(--logo-font)',
            fontSize: 'clamp(3rem, 10vw, 5.5rem)',
            lineHeight: 0.85,
            margin: 0,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase'
          }}>
            Lo que nos <br /> define
          </h2>
        </div>

        <div className="features-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          alignItems: 'stretch',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {features.map((item, index) => (
            <div 
              key={index} 
              className="feature-card"
              style={{
                padding: '4rem 2.5rem',
                background: 'var(--bg-light)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
                position: 'relative',
                overflow: 'hidden',
                height: '100%'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-bright)';
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                color: 'var(--text)',
                opacity: 0.9,
                background: 'rgba(255,255,255,0.03)',
                width: '80px',
                height: '80px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                {item.icon}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    fontWeight: 600
                  }}>{item.id}</span>
                  <h3 style={{
                    fontSize: '1.75rem',
                    margin: 0,
                    fontFamily: 'var(--body-font)',
                    fontWeight: 600,
                    letterSpacing: '-0.02em',
                    color: 'var(--text)'
                  }}>
                    {item.title}
                  </h3>
                </div>
                
                <p style={{
                  fontSize: '1.05rem',
                  lineHeight: 1.6,
                  color: 'var(--text-muted)',
                  margin: 0,
                  fontWeight: 300
                }}>
                  {item.desc}
                </p>
              </div>

              <div style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, transparent 60%, rgba(255,255,255,0.02) 40%)',
                pointerEvents: 'none'
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
