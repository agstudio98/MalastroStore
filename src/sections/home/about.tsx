export function About() {
  return (
    <section className="section fade-in" id="fundador">
      <div className="container">
        <div className="about-layout">
          {/* Column 1: Image */}
          <div className="about-image-side">
            <div className="about-image-wrapper">
              <img 
                src="https://img.freepik.com/foto-gratis/hombre-que-tiene-videollamada-su-familia_23-2149120895.jpg?w=740" 
                alt="Agustín Malastro - Fundador"
              />
            </div>
            
            {/* Founding Year Badge */}
            <div className="founder-badge">
              <span className="badge-year">2023</span>
              <span className="badge-text">Establecido</span>
            </div>
          </div>

          {/* Column 2: Text */}
          <div className="about-text-side">
            <span className="tag">Fundador & Director</span>
            
            <h2 style={{ marginTop: '1rem', marginBottom: '1.5rem', fontSize: 'clamp(2.5rem, 6vw, 3.5rem)' }}>
              Agustín <span className="gradient-text">Malastro</span>
            </h2>

            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '2rem', fontWeight: 300 }}>
              Fundador de <strong>MalastroStore</strong> en 2023. Con la visión de transformar el comercio local, 
              Agustín ha liderado el proyecto hacia la creación de un espacio que no solo ofrece productos de 
              alta calidad, sino que también sirve como un pilar de confianza y eficiencia para toda la 
              comunidad de Obispo Trejo.
            </p>
            
            <div className="about-info-list">
              <div className="about-info-item">
                <span className="info-bullet">—</span>
                <div>
                  <h4 className="info-title">Compromiso Local</h4>
                  <p className="info-desc">
                    Dedicado al desarrollo y bienestar de nuestra querida comunidad.
                  </p>
                </div>
              </div>
              
              <div className="about-info-item">
                <span className="info-bullet">—</span>
                <div>
                  <h4 className="info-title">Excelencia en Servicio</h4>
                  <p className="info-desc">
                    Buscando siempre la perfección en cada detalle de la experiencia de compra.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
