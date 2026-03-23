export function Timeline() {
  const events = [
    { year: '2023', title: 'Inicio de MalastroStore', desc: 'Apertura del minimercado en Obispo Trejo 375.' },
    { year: '2024', title: 'Expansión de Catálogo', desc: 'Incorporación de nuevas categorías: Carnes y Bebidas.' },
  ];

  return (
    <section className="section fade-in">
      <div className="container">
        <h2>Cronología</h2>
        <div className="timeline">
          {events.map((event, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="card">
                <h3>{event.year}</h3>
                <h4>{event.title}</h4>
                <p>{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
