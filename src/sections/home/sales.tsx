const sales = [
  {
    name: 'Coca-Cola 1.75 L',
    brand: 'Coca-Cola',
    desc: 'Sabor original · Pack x2',
    originalPrice: '$7.600',
    salePrice: '$5.700',
    discount: '2ª al 50%',
    badge: 'Bebidas',
    img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80',
  },
  {
    name: 'Jamón Cocido',
    brand: 'La Paulina',
    desc: 'Selecto · precio por kg',
    originalPrice: '$9.000',
    salePrice: '$6.000',
    discount: '-33%',
    badge: 'Fiambres',
    img: 'https://images.unsplash.com/photo-1606851091851-e8c8c0fca5ba?w=400&q=80',
  },
  {
    name: 'Queso Cheddar',
    brand: 'La Paulina',
    desc: 'Horma · precio por kg',
    originalPrice: '$11.125',
    salePrice: '$9.000',
    discount: '-19%',
    badge: 'Lácteos',
    img: 'https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&q=80',
  },
  {
    name: 'Capeletis Pollo',
    brand: 'Luchetti',
    desc: 'Con verdura · 2 kg',
    originalPrice: '$8.200',
    salePrice: '$6.700',
    discount: '-18%',
    badge: 'Pastas',
    img: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&q=80',
  },
  {
    name: 'Suprema de Pollo',
    brand: 'Sadia',
    desc: 'Congelada · 3 kg',
    originalPrice: '$32.490',
    salePrice: '$24.040',
    discount: '-26%',
    badge: 'Carnes',
    img: 'https://images.unsplash.com/photo-1604503468506-a8da13d11d36?w=400&q=80',
  },
  {
    name: 'Galletitas Surtido',
    brand: 'Variedad',
    desc: 'Mix selecto · 300 g — Llevando 3',
    originalPrice: '$2.100',
    salePrice: '$1.525',
    discount: '-27%',
    badge: 'Snacks',
    img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80',
  },
];

export function Sales() {
  return (
    <section className="section fade-in">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="tag" style={{ borderColor: 'var(--border-bright)', color: 'var(--text-light)' }}>
            Promociones
          </span>
          <h2 style={{ marginTop: '0.75rem', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
            Ofertas de la Semana
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Precios reales · Aprovechá antes que se agoten
          </p>
        </div>

        <div className="product-grid">
          {sales.map((sale, index) => (
            <div
              key={index}
              className="card product-card fade-in"
              style={{ animationDelay: `${index * 0.07}s`, padding: '0', overflow: 'hidden' }}
            >
              {/* Imagen */}
              <div style={{
                height: '180px',
                overflow: 'hidden',
                borderRadius: '14px 14px 0 0',
                position: 'relative',
              }}>
                <img
                  src={sale.img}
                  alt={sale.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                />

                {/* Badge categoría */}
                <span
                  className="tag"
                  style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    background: 'rgba(10,10,10,0.75)',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  {sale.badge}
                </span>

                {/* Badge descuento */}
                <span style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'var(--secondary)',
                  border: '1px solid var(--border-bright)',
                  color: 'var(--text)',
                  padding: '0.25rem 0.6rem',
                  borderRadius: '100px',
                  fontSize: '0.7rem',
                  fontFamily: 'var(--mono)',
                  fontWeight: '700',
                  letterSpacing: '0.04em',
                }}>
                  {sale.discount}
                </span>
              </div>

              {/* Info */}
              <div style={{ padding: '1.25rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                  {sale.brand}
                </p>
                <h3 style={{ fontSize: '1rem', margin: '0 0 0.25rem', color: 'var(--text)', textTransform: 'none', letterSpacing: 'normal' }}>
                  {sale.name}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '1rem' }}>
                  {sale.desc}
                </p>

                {/* Precios */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                  <span style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'line-through',
                  }}>
                    {sale.originalPrice}
                  </span>
                  <span style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '1.2rem',
                    color: 'var(--text)',
                    fontWeight: '700',
                  }}>
                    {sale.salePrice}
                  </span>
                </div>

                <button className="btn" style={{ width: '100%', justifyContent: 'center' }}>
                  Aprovechar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}