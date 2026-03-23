import React, { useState } from 'react';

export function Messages() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'consulta', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      alert(`¡Gracias ${formData.name}! Hemos recibido tu mensaje.`);
      setFormData({ name: '', email: '', subject: 'consulta', message: '' });
      setIsSent(false);
    }, 1500);
  };

  const IconWrapper = ({ children }: { children: React.ReactNode }) => (
    <div style={{
      width: '50px', 
      height: '50px', 
      background: 'var(--bg-light)', 
      border: '1px solid var(--border)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-light)'
    }}>
      {children}
    </div>
  );

  return (
    <section className="section">
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '4rem',
          alignItems: 'start'
        }}>
          {/* Info Column */}
          <div className="fade-in">
            <h1 style={{fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1'}}>
              Hablemos <br />
              <span style={{color: 'var(--text-muted)'}}>de tu pedido.</span>
            </h1>
            <p style={{fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '3rem', maxWidth: '400px'}}>
              ¿Tenés dudas sobre envíos, productos o querés una cotización personalizada? Nuestro equipo está listo para ayudarte.
            </p>

            <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
              <div className="fade-in-2" style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                <IconWrapper>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </IconWrapper>
                <div>
                  <h4 style={{margin: '0', fontSize: '0.9rem', color: 'var(--text-muted)'}}>Ubicación</h4>
                  <p style={{fontSize: '1rem'}}>Buenos Aires, Argentina</p>
                </div>
              </div>

              <div className="fade-in-2" style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                <IconWrapper>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </IconWrapper>
                <div>
                  <h4 style={{margin: '0', fontSize: '0.9rem', color: 'var(--text-muted)'}}>Email</h4>
                  <p style={{fontSize: '1rem'}}>contacto@malastrostore.com.ar</p>
                </div>
              </div>

              <div className="fade-in-3" style={{display: 'flex', gap: '1.5rem', alignItems: 'center'}}>
                <IconWrapper>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </IconWrapper>
                <div>
                  <h4 style={{margin: '0', fontSize: '0.9rem', color: 'var(--text-muted)'}}>Teléfono</h4>
                  <p style={{fontSize: '1rem'}}>+54 11 1234-5678</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="scale-in">
            <div className="glass-card" style={{position: 'relative'}}>
              {isSent && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.8)',
                  backdropFilter: 'blur(8px)',
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--radius-xl)',
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  color: 'var(--text)'
                }}>
                  Enviando mensaje...
                </div>
              )}
              
              <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                <div className="form-group">
                  <label style={{color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em'}}>Nombre Completo</label>
                  <input 
                    type="text" 
                    placeholder="Tu nombre aquí"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    style={{marginTop: '0.5rem'}}
                  />
                </div>

                <div className="form-group">
                  <label style={{color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em'}}>Email Electrónico</label>
                  <input 
                    type="email" 
                    placeholder="hola@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    style={{marginTop: '0.5rem'}}
                  />
                </div>

                <div className="form-group">
                  <label style={{color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em'}}>Motivo de Contacto</label>
                  <select 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    style={{marginTop: '0.5rem'}}
                  >
                    <option value="consulta">Consulta General</option>
                    <option value="pedido">Estado de mi Pedido</option>
                    <option value="reclamo">Reclamo o Sugerencia</option>
                    <option value="mayorista">Ventas Mayoristas</option>
                  </select>
                </div>

                <div className="form-group">
                  <label style={{color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em'}}>Tu Mensaje</label>
                  <textarea 
                    rows={4}
                    placeholder="¿En qué podemos ayudarte?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    style={{marginTop: '0.5rem'}}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn" 
                  style={{
                    width: '100%', 
                    padding: '1rem', 
                    marginTop: '1rem',
                    fontSize: '1rem'
                  }}
                >
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
