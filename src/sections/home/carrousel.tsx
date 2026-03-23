import { useState, useEffect } from 'react';

export function Carrousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = ['Oferta Semana', 'Productos Frescos', 'Minimercado Calidad'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section fade-in">
      <div className="container">
        <h2>Destacado</h2>
        <div className="carousel">
          <div className="carousel-inner" style={{transform: `translateX(-${currentSlide * 100}%)`}}>
            {slides.map((slide, index) => (
              <div key={index} className="carousel-slide">
                <div className="card" style={{width: '100%'}}>
                  <h3>{slide}</h3>
                  <p>¡Visítanos hoy!</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
