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
        <div className="section-header" style={{ textAlign: 'left', margin: '0 0 3rem 0', maxWidth: '100%' }}>
          <span className="tag tag-cyan">Promociones</span>
          <h2 style={{ marginTop: '0.75rem' }}>Ofertas de la Semana</h2>
          <p>Precios reales y transparentes. ¡Aprovechá antes de que se agoten!</p>
        </div>

        <div className="product-grid">
          {sales.map((sale, index) => (
            <div key={index} className="product-card-modern">
              <div className="image-wrapper">
                <img
                  src={sale.img}
                  alt={sale.name}
                  className="product-image"
                />
                <span className="category-tag">
                  {sale.badge}
                </span>
                <span className="discount-tag">
                  {sale.discount}
                </span>
              </div>

              <div className="card-body">
                <span className="product-brand">{sale.brand}</span>
                <h3 className="product-name">{sale.name}</h3>
                <p className="product-desc">{sale.desc}</p>
                
                <div className="card-footer">
                  <div className="price-container">
                    <span className="original-price">{sale.originalPrice}</span>
                    <span className="price" style={{ color: '#ec4899' }}>{sale.salePrice}</span>
                  </div>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}>
                    Aprovechar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}