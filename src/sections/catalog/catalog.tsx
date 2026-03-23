import React from 'react';

const products = [
  // LIMPIEZA
  { 
    name: 'Lavandina Ayudín Triple Acción 1L', 
    price: '$1.100', 
    cat: 'limpieza', 
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
    description: 'Elimina el 99.9% de bacterias y virus.'
  },
  { 
    name: 'Jabón Líquido Skip Bio-Enzimas 3L', 
    price: '$12.800', 
    cat: 'limpieza', 
    img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&q=80&w=400',
    description: 'Limpieza profunda y cuidado de las fibras.'
  },
  
  // ALIMENTOS
  { 
    name: 'Yerba Mate Playadito 1kg', 
    price: '$4.200', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=400',
    description: 'Sabor suave y duradero, ideal para mates largos.'
  },
  { 
    name: 'Aceite de Girasol Natura 1.5L', 
    price: '$3.100', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400',
    description: 'Puro girasol, el más elegido por los argentinos.'
  },
  { 
    name: 'Fideos Tallarines Matarazzo 500g', 
    price: '$1.450', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400',
    description: 'Trigo candeal seleccionado para la mejor pasta.'
  },
  { 
    name: 'Arroz Lucchetti Largo Fino 1kg', 
    price: '$1.950', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    description: 'No se pasa ni se pega. El arroz de la mamá.'
  },
  { 
    name: 'Galletitas Oreo Original 118g', 
    price: '$1.250', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400',
    description: 'La galletita favorita de la leche.'
  },
  
  // LACTEOS / OTROS
  { 
    name: 'Dulce de Leche La Serenísima Estilo Colonial 400g', 
    price: '$2.800', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=400',
    description: 'El clásico sabor argentino en tu mesa.'
  },
  { 
    name: 'Café Instantáneo Nescafé Dolca 170g', 
    price: '$5.400', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400',
    description: 'El café con el aroma que más te gusta.'
  },
];

interface CatalogProps {
  filter: string;
}

export function Catalog({ filter }: CatalogProps) {
  // Filter by category and ensure image exists
  const filtered = products.filter(p => {
    const matchesCat = filter === 'todas' || p.cat === filter;
    const hasImage = p.img && p.img.trim() !== '';
    return matchesCat && hasImage;
  });

  const handleBuyClick = (product: any, e: React.MouseEvent) => {
    e.stopPropagation();
    alert(`Has añadido ${product.name} al carrito por ${product.price}`);
  };

  return (
    <section className="section" style={{paddingTop: '2rem'}}>
      <div className="container">
        <div className="catalog-header" style={{marginTop: '-40vh', borderBottom: '1px solid var(--border)', paddingBottom: '2rem'}}>
          <h2 className="fade-in" style={{
            fontFamily: 'var(--logo-font)', 
            fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', 
            textTransform: 'uppercase', 
            letterSpacing: '0.05em',
            margin: '0',
            background: 'var(--accent)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: '1.1'
          }}>
            {filter === 'todas' ? 'CATÁLOGO' : filter}
          </h2>
          <p className="fade-in-2" style={{
            fontSize: '0.8rem', 
            marginTop: '1rem', 
            letterSpacing: '0.3em', 
            textTransform: 'uppercase', 
            color: 'var(--text-muted)',
            fontWeight: '600'
          }}>
            {filtered.length} productos esenciales seleccionados
          </p>
        </div>
        
        <div className="product-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '2.5rem'
        }}>
          {filtered.map((product, index) => (
            <div 
              key={index} 
              className="product-card-modern scale-in" 
              style={{ 
                animationDelay: `${index * 0.05}s`,
                background: 'var(--bg-light)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}
            >
              <div className="image-wrapper" style={{height: '240px', overflow: 'hidden', position: 'relative'}}>
                <img 
                  src={product.img} 
                  alt={product.name} 
                  style={{width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease'}}
                />
                <div className="category-tag" style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(0,0,0,0.7)',
                  backdropFilter: 'blur(8px)',
                  padding: '5px 12px',
                  borderRadius: '100px',
                  fontSize: '0.65rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--text-light)'
                }}>
                  {product.cat}
                </div>
              </div>
              
              <div className="card-body" style={{padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column'}}>
                <h3 style={{
                  fontSize: '1rem', 
                  margin: '0 0 0.75rem 0', 
                  fontWeight: '600', 
                  lineHeight: '1.4',
                  height: '2.8rem', 
                  overflow: 'hidden', 
                  display: '-webkit-box', 
                  WebkitLineClamp: 2, 
                  WebkitBoxOrient: 'vertical',
                  color: 'var(--text)'
                }}>
                  {product.name}
                </h3>
                <p style={{fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1, lineHeight: '1.6'}}>
                  {product.description}
                </p>
                <div className="card-footer" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', gap: '1rem'}}>
                  <span className="price" style={{fontSize: '1.35rem', fontWeight: '700', color: 'var(--text)'}}>
                    {product.price}
                  </span>
                  <button 
                    className="btn" 
                    onClick={(e) => handleBuyClick(product, e)}
                    style={{padding: '0.6rem 1.2rem', fontSize: '0.75rem', fontWeight: '600'}}
                  >
                    COMPRAR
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
