export function Pays() {
  const payments = [
    { 
      name: 'MercadoPago', 
      logo: 'https://http2.mlstatic.com/D_NQ_NP_774991-MLA74959264979_032024-F.jpg', 
      color: '#00BCFF',
      desc: 'Pagá con QR o tu tarjeta prepaga'
    },
    { 
      name: 'Naranja', 
      logo: 'https://d31dn7nfpuwjnm.cloudfront.net/images/valoraciones/0035/2864/como-obtener-resument-tarjeta-naranja.jpg?1569845516', 
      color: '#FF6B00',
      desc: 'Planes Zeta y cuotas sin interés'
    },
    { 
      name: 'Bancor', 
      logo: 'https://prensa.cba.gov.ar/wp-content/uploads/2020/03/GRAFcordobesaRGBok-01-prensa-gob-1-1.jpg', 
      color: '#004BA0',
      desc: 'Cordobesa y todos los beneficios'
    }
  ];

  return (
    <section className="section fade-in" id="pagos" style={{padding: '6rem 0'}}>
      <div className="container">
        <div style={{textAlign: 'center', marginBottom: '4rem'}}>
          <span className="tag" style={{marginBottom: '1rem'}}>Financiación</span>
          <h2 style={{
            fontFamily: 'var(--logo-font)', 
            fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
            letterSpacing: '0.02em'
          }}>
            Medios de Pago
          </h2>
          <p style={{color: 'var(--text-muted)', maxWidth: '600px', margin: '1rem auto 0'}}>
            Aceptamos las principales tarjetas y billeteras virtuales para que realices tus compras con total comodidad.
          </p>
        </div>

        <div className="pays-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2.5rem',
        }}>
          {payments.map((payment, index) => (
            <div key={index} className="card" style={{
              textAlign: 'center',
              padding: '2.5rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--bg-light)',
              border: '1px solid var(--border)',
              transition: 'all var(--transition)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '4px',
                background: payment.color,
                opacity: 0.8
              }} />

              <div style={{
                height: '160px',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '2rem',
                overflow: 'hidden',
                borderRadius: 'var(--radius-md)',
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)'
              }}>
                <img 
                  src={payment.logo} 
                  alt={payment.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform var(--transition)'
                  }}
                  className="card-img"
                />
              </div>

              <h3 style={{
                fontSize: '1.25rem',
                margin: '0 0 0.75rem',
                color: 'var(--text)',
                textTransform: 'none',
                fontFamily: 'var(--body-font)',
                fontWeight: 600
              }}>
                {payment.name}
              </h3>
              
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                lineHeight: 1.5
              }}>
                {payment.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
