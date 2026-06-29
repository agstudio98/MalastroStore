import React from 'react';

export function Pays() {
  const payments = [
    { 
      name: 'MercadoPago', 
      logo: 'https://http2.mlstatic.com/D_NQ_NP_774991-MLA74959264979_032024-F.jpg', 
      color: '#00BCFF',
      desc: 'Pagá con QR o tu tarjeta prepaga de MercadoPago.'
    },
    { 
      name: 'Naranja', 
      logo: 'https://d31dn7nfpuwjnm.cloudfront.net/images/valoraciones/0035/2864/como-obtener-resument-tarjeta-naranja.jpg?1569845516', 
      color: '#FF6B00',
      desc: 'Planes Zeta y cuotas sin interés con tu tarjeta Naranja.'
    },
    { 
      name: 'Bancor', 
      logo: 'https://prensa.cba.gov.ar/wp-content/uploads/2020/03/GRAFcordobesaRGBok-01-prensa-gob-1-1.jpg', 
      color: '#004BA0',
      desc: 'Cordobesa Bancor y todos los beneficios y promociones provinciales.'
    }
  ];

  return (
    <section className="section fade-in" id="pagos">
      <div className="container">
        <div className="section-header">
          <span className="tag">Financiación</span>
          <h2>Medios de Pago</h2>
          <p>Aceptamos las principales tarjetas y billeteras virtuales para realizar tus compras con total comodidad.</p>
        </div>

        <div className="pays-grid">
          {payments.map((payment, index) => (
            <div 
              key={index} 
              className="pay-card glass-card"
              style={{ '--brand-color': payment.color } as React.CSSProperties}
            >
              <div className="pay-logo-wrapper">
                <img 
                  src={payment.logo} 
                  alt={payment.name}
                />
              </div>

              <h3 className="pay-title">
                {payment.name}
              </h3>
              
              <p className="pay-desc">
                {payment.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
