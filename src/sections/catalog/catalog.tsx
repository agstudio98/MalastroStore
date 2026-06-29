import React, { useState, useEffect } from 'react';

const products = [
  // LIMPIEZA
  { 
    name: 'Lavandina Ayudín Triple Acción 1L', 
    price: '$1.100', 
    cat: 'limpieza', 
    img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
    description: 'Elimina el 99.9% de bacterias y virus en superficies.'
  },
  { 
    name: 'Jabón Líquido Skip Bio-Enzimas 3L', 
    price: '$12.800', 
    cat: 'limpieza', 
    img: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&q=80&w=400',
    description: 'Limpieza profunda y cuidado de las fibras de tu ropa.'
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
    description: 'Puro girasol, el más elegido para cocinar sano.'
  },
  { 
    name: 'Fideos Tallarines Matarazzo 500g', 
    price: '$1.450', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400',
    description: 'Trigo candeal seleccionado para la mejor consistencia.'
  },
  { 
    name: 'Arroz Lucchetti Largo Fino 1kg', 
    price: '$1.950', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
    description: 'No se pasa ni se pega. El arroz perfecto.'
  },
  { 
    name: 'Galletitas Oreo Original 118g', 
    price: '$1.250', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400',
    description: 'La galletita de chocolate favorita de todos.'
  },
  
  // LACTEOS / OTROS
  { 
    name: 'Dulce de Leche La Serenísima Estilo Colonial 400g', 
    price: '$2.800', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=400',
    description: 'El clásico dulce de leche argentino con la mejor textura.'
  },
  { 
    name: 'Café Instantáneo Nescafé Dolca 170g', 
    price: '$5.400', 
    cat: 'alimentos', 
    img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400',
    description: 'Café instantáneo con el aroma y sabor de siempre.'
  },
];

interface CatalogProps {
  filter: string;
}

export function Catalog({ filter }: CatalogProps) {
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  // Filter by category and ensure image exists
  const filtered = products.filter(p => {
    const matchesCat = filter === 'todas' || p.cat === filter;
    const hasImage = p.img && p.img.trim() !== '';
    return matchesCat && hasImage;
  });

  const handleBuyClick = (product: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setToast({
      show: true,
      message: `¡${product.name} se agregó al carrito! (${product.price})`
    });
  };

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="catalog-header">
          <h2 className="fade-in">
            <span className="gradient-text">
              {filter === 'todas' ? 'CATÁLOGO DE PRODUCTOS' : filter.toUpperCase()}
            </span>
          </h2>
          <p className="fade-in">
            {filtered.length} productos esenciales seleccionados para vos
          </p>
        </div>
        
        <div className="product-grid">
          {filtered.map((product, index) => (
            <div 
              key={index} 
              className="product-card-modern fade-in" 
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="image-wrapper">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="product-image"
                />
                <div className="category-tag">
                  {product.cat}
                </div>
              </div>
              
              <div className="card-body">
                <span className="product-brand">{product.cat}</span>
                <h3 className="product-name">
                  {product.name}
                </h3>
                <p className="product-desc">
                  {product.description}
                </p>
                <div className="card-footer">
                  <span className="price">
                    {product.price}
                  </span>
                  <button 
                    className="btn btn-primary" 
                    onClick={(e) => handleBuyClick(product, e)}
                    style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
                  >
                    COMPRAR
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Premium Toast Notification */}
      {toast.show && (
        <div className="toast-notification">
          <div className="toast-content">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </section>
  );
}
