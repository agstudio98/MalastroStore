export function About() {
  return (
    <section className="section fade-in" id="fundador" style={{padding: '6rem 0'}}>
      <div className="container">
        <div className="about-layout" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Columna de Imagen */}
          <div className="about-image-side" style={{ position: 'relative' }}>
            <div style={{
              position: 'relative',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              aspectRatio: '4 / 5',
              boxShadow: 'var(--shadow-hover)',
              border: '1px solid var(--border-bright)',
              background: 'var(--bg-light)'
            }}>
              <img 
                src="https://img.freepik.com/foto-gratis/hombre-que-tiene-videollamada-su-familia_23-2149120895.jpg?w=740" 
                alt="Agustín Malastro - Fundador"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(0.2) contrast(1.1)'
                }} 
              />
            </div>
            
            {/* Elemento Decorativo: Año de Fundación */}
            <div style={{
              position: 'absolute',
              bottom: '-20px',
              right: '-20px',
              background: 'var(--bg-light)',
              padding: '1.25rem 1.75rem',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-bright)',
              boxShadow: 'var(--shadow)',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.1rem',
              backdropFilter: 'blur(10px)'
            }}>
              <span style={{ 
                fontSize: '1.5rem', 
                fontWeight: 700, 
                color: 'var(--text)',
                lineHeight: 1 
              }}>2023</span>
              <span style={{ 
                fontSize: '0.65rem', 
                textTransform: 'uppercase', 
                color: 'var(--text-muted)',
                letterSpacing: '0.1em'
              }}>Establecido</span>
            </div>
            
            {/* Acento decorativo detrás */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              left: '-20px',
              width: '100px',
              height: '100px',
              borderLeft: '2px solid var(--border-bright)',
              borderTop: '2px solid var(--border-bright)',
              zIndex: -1
            }} />
          </div>

          {/* Columna de Texto */}
          <div className="about-text-side">
            <span className="tag" style={{ marginBottom: '1.5rem' }}>Fundador & Director</span>
            
            <h2 style={{
              fontFamily: 'var(--logo-font)',
              fontSize: 'clamp(3rem, 8vw, 4.5rem)',
              lineHeight: 0.9,
              marginBottom: '1.5rem',
              background: 'var(--accent)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '0.02em'
            }}>
              Agustín <br /> Malastro
            </h2>

            <div style={{
              width: '40px',
              height: '2px',
              background: 'var(--border-bright)',
              marginBottom: '2rem'
            }} />

            <p style={{
              fontSize: '1.1rem',
              lineHeight: 1.8,
              color: 'var(--text-light)',
              marginBottom: '2.5rem',
              fontWeight: 300
            }}>
              Fundador de <strong>MalastroStore</strong> en 2023. Con la visión de transformar el comercio local, 
              Agustín ha liderado el proyecto hacia la creación de un espacio que no solo ofrece productos de 
              alta calidad, sino que también sirve como un pilar de confianza y eficiencia para toda la 
              comunidad de Obispo Trejo.
            </p>
            
            <div style={{ display: 'grid', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.25rem' }}>
                <div style={{ 
                  color: 'var(--text-muted)', 
                  fontSize: '1.5rem',
                  marginTop: '-4px'
                }}>—</div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Compromiso Local
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Dedicado al desarrollo y bienestar de nuestra querida comunidad.
                  </p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1.25rem' }}>
                <div style={{ 
                  color: 'var(--text-muted)', 
                  fontSize: '1.5rem',
                  marginTop: '-4px'
                }}>—</div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Excelencia en Servicio
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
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
