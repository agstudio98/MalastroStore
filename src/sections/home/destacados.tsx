export function Destacados() {
  const features = [
    {
      id: '01',
      title: 'Envíos Rápidos',
      desc: 'Entregamos tus pedidos en tiempo récord en todo Obispo Trejo. Eficiencia garantizada en cada entrega.',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
      ),
    }
  ];

  return (
    <section className="section fade-in" id="destacados">
      <div className="container">
        <div className="section-header">
          <span className="tag">Propuesta de Valor</span>
          <h2>Lo que nos define</h2>
          <p>Ofrecemos el mejor servicio de cercanía para tu día a día.</p>
        </div>

        <div className="features-grid">
          {features.map((item, index) => (
            <div key={index} className="feature-card glass-card">
              <div className="feature-icon-wrapper">
                {item.icon}
              </div>

              <div className="feature-title-row">
                <span className="feature-number">{item.id}</span>
                <h3 className="feature-title">{item.title}</h3>
              </div>
              
              <p className="feature-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
