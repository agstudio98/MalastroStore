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
        <div className="section-header" style={{ textAlign: 'left', margin: '0 0 3rem 0', maxWidth: '100%' }}>
          <span className="tag">Selección Especial</span>
          <h2 style={{ marginTop: '0.75rem' }}>Productos Destacados</h2>
          <p>Primeras marcas al mejor precio del barrio, siempre disponibles.</p>
        </div>

        <div className="product-grid">
          {offers.map((offer, index) => (
            <div key={index} className="product-card-modern">
              <div className="image-wrapper">
                <img
                  src={offer.img}
                  alt={offer.name}
                  className="product-image"
                />
                <span className="category-tag">
                  {offer.badge}
                </span>
              </div>

              <div className="card-body">
                <span className="product-brand">{offer.brand}</span>
                <h3 className="product-name">{offer.name}</h3>
                <p className="product-desc">{offer.desc}</p>
                
                <div className="card-footer">
                  <div className="price-container">
                    <span className="price">{offer.price}</span>
                  </div>
                  <button className="btn btn-ghost" style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}>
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