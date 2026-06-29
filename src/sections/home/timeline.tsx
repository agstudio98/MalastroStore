export function Timeline() {
  const events = [
    { year: '2023', title: 'Inicio de MalastroStore', desc: 'Apertura del minimercado en Obispo Trejo 375.' },
    { year: '2024', title: 'Expansión de Catálogo', desc: 'Incorporación de nuevas categorías: Carnes y Bebidas.' },
  ];

  return (
    <section className="section fade-in">
      <div className="container">
        <div className="section-header">
          <span className="tag">Nuestra Historia</span>
          <h2>Trayectoria</h2>
          <p>Cómo fuimos creciendo para ofrecerte el mejor servicio.</p>
        </div>
        
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {events.map((event, index) => (
            <div key={index} className="timeline-row">
              <div className="timeline-node"></div>
              <div className="timeline-card glass-card">
                <span className="timeline-year">{event.year}</span>
                <h3 className="timeline-title">{event.title}</h3>
                <p className="timeline-desc">{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
