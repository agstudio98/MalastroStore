const offers = [
  {
    name: 'Fideos Matarazzo',
    brand: 'Matarazzo',
    desc: 'Tallarín N°5 · 500 g',
    price: '$1.750',
    badge: 'Almacén',
    img: 'https://images.unsplash.com/photo-1551462147-37885acc36f1?w=400&q=80',
  },
  {
    name: 'Aceite Cocinero',
    brand: 'Cocinero',
    desc: 'Girasol premium · 900 cc',
    price: '$3.200',
    badge: 'Aceites',
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
  },
  {
    name: 'Yerba Mañanita',
    brand: 'Mañanita',
    desc: 'Selección especial · 500 g',
    price: '$2.900',
    badge: 'Infusiones',
    img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80',
  },
  {
    name: 'Harina San Remo',
    brand: 'San Remo',
    desc: 'Tipo 000 · 1 kg',
    price: '$1.490',
    badge: 'Harinas',
    img: 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=400&q=80',
  },
  {
    name: 'Arroz Gallo',
    brand: 'Gallo',
    desc: 'Doble carolina · 1 kg',
    price: '$2.150',
    badge: 'Granos',
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
  },
  {
    name: 'Detergente CIF',
    brand: 'CIF',
    desc: 'Bio Active limón · 300 ml',
    price: '$1.850',
    badge: 'Limpieza',
    img: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&q=80',
  },
];

export function Offerts() {
  return (
    <section className="section fade-in">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="tag">Catálogos</span>
          <h2 style={{ marginTop: '0.75rem', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
            Productos Destacados
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Primeras marcas al mejor precio del barrio
          </p>
        </div>

        <div className="product-grid">
          {offers.map((offer, index) => (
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
                  src={offer.img}
                  alt={offer.name}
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
                  {offer.badge}
                </span>
              </div>

              {/* Info */}
              <div style={{ padding: '1.25rem' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                  {offer.brand}
                </p>
                <h3 style={{ fontSize: '1rem', margin: '0 0 0.25rem', color: 'var(--text)', textTransform: 'none', letterSpacing: 'normal' }}>
                  {offer.name}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                  {offer.desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '1.15rem',
                    color: 'var(--text)',
                    fontWeight: '600',
                  }}>
                    {offer.price}
                  </span>
                  <button className="btn btn-ghost" style={{ padding: '0.45rem 0.9rem', fontSize: '0.78rem' }}>
                    Ver más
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