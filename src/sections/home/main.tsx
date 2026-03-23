import { useState, useEffect } from 'react';

export function Main() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      img: 'https://www.sistar.com.ar/wp-content/uploads/sistema-de-gestion-para-minimercados.webp',
      alt: 'Sistema de gestión para minimercados'
    },
    {
      img: 'https://i.pinimg.com/736x/54/17/e0/5417e06befc81d16d8c491a16ca00d21.jpg',
      alt: 'Estantería de productos mini mercado'
    },
    {
      img: 'https://img.freepik.com/foto-gratis/supermercado-borroso-abstracto-tienda-departamentos_1203-8782.jpg?semt=ais_hybrid&w=740&q=80',
      alt: 'Interior de supermercado moderno'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero fade-in">
      <div className="container">
        <div className="carousel" style={{ height: '500px', marginBottom: '2rem' }}>
          <div className="carousel-inner" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {slides.map((slide, index) => (
              <div key={index} className="carousel-slide">
                <img 
                  src={slide.img} 
                  alt={slide.alt}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-lg)'
                  }} 
                />
                <div style={{
                  position: 'absolute',
                  bottom: '2rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'rgba(10,10,10,0.85)',
                  backdropFilter: 'blur(12px)',
                  padding: '1rem 2rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-bright)',
                  maxWidth: '90%',
                  textAlign: 'center'
                }}>
                  <h1>MalastroStore</h1>
                  <p>Minimercado Obispo Trejo 375. Productos de calidad desde 2023. MercadoPago, Naranja, Bancor.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

