import { useState, useEffect } from 'react';

interface MainProps {
  onPageChange: (page: string) => void;
}

export function Main({ onPageChange }: MainProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      img: 'https://www.sistar.com.ar/wp-content/uploads/sistema-de-gestion-para-minimercados.webp',
      title: 'Tu Minimercado de Confianza',
      subtitle: 'Obispo Trejo 375',
      desc: 'Productos frescos, almacén y bebidas seleccionados con la mejor calidad desde 2023.',
    },
    {
      img: 'https://i.pinimg.com/736x/54/17/e0/5417e06befc81d16d8c491a16ca00d21.jpg',
      title: 'Calidad que se Nota',
      subtitle: 'Variedad y Frescura',
      desc: 'Trabajamos con las mejores marcas y productores locales para llevar lo mejor a tu mesa.',
    },
    {
      img: 'https://img.freepik.com/foto-gratis/supermercado-borroso-abstracto-tienda-departamentos_1203-8782.jpg?semt=ais_hybrid&w=740&q=80',
      title: 'Comodidad en tus Compras',
      subtitle: 'Envíos Rápidos',
      desc: 'Aceptamos MercadoPago, Naranja Plan Z, Bancor y realizamos entregas rápidas a domicilio.',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero-section fade-in">
      <div className="container hero-container">
        <div className="modern-carousel">
          {/* Slides */}
          <div className="carousel-wrapper">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`modern-slide ${index === currentSlide ? 'active' : ''}`}
              >
                <div className="slide-image-container">
                  <img
                    src={slide.img}
                    alt={slide.title}
                    className="slide-image"
                  />
                  <div className="slide-overlay"></div>
                </div>

                <div className="slide-content-card glass-card">
                  <span className="slide-subtitle">{slide.subtitle}</span>
                  <h2 className="slide-title">{slide.title}</h2>
                  <p className="slide-desc">{slide.desc}</p>
                  <div className="slide-actions">
                    <button
                      className="btn btn-primary btn-glow"
                      onClick={() => onPageChange('catalog')}
                    >
                      Explorar Catálogo
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                    <button
                      className="btn btn-ghost"
                      onClick={() => onPageChange('messages')}
                    >
                      Contáctanos
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button className="carousel-arrow prev" onClick={prevSlide} aria-label="Previous slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button className="carousel-arrow next" onClick={nextSlide} aria-label="Next slide">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          {/* Indicators */}
          <div className="carousel-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
