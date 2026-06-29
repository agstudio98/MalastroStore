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

  return (
    <section className="section fade-in">
      <div className="container">
        <div className="contact-grid">
          {/* Info Column */}
          <div className="contact-info-panel">
            <span className="tag">Contacto</span>
            <h1 style={{ marginTop: '1rem' }}>
              Hablemos <br />
              <span className="gradient-text">de tu pedido.</span>
            </h1>
            <p>
              ¿Tenés dudas sobre envíos, productos o querés una cotización personalizada? Nuestro equipo está listo para ayudarte en lo que necesites.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div>
                  <h4 className="detail-label">Ubicación</h4>
                  <p className="detail-value">Obispo Trejo 375, Córdoba, Argentina</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div>
                  <h4 className="detail-label">Email</h4>
                  <p className="detail-value">contacto@malastrostore.com.ar</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrapper">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="detail-label">Teléfono</h4>
                  <p className="detail-value">+54 351 123-4567</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-wrapper">
            <div className="glass-card" style={{ padding: '2.5rem 2rem' }}>
              {isSent && (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(10, 12, 32, 0.9)',
                  backdropFilter: 'blur(12px)',
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: 'var(--primary)'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem', animation: 'spin 2s linear infinite' }}>
                      <line x1="12" y1="2" x2="12" y2="6"></line>
                      <line x1="12" y1="18" x2="12" y2="22"></line>
                      <line x1="4.93" y1="4.93" x2="7.76" y2="7.59"></line>
                      <line x1="16.24" y1="17.66" x2="19.07" y2="20.31"></line>
                      <line x1="2" y1="12" x2="6" y2="12"></line>
                      <line x1="18" y1="12" x2="22" y2="12"></line>
                      <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                      <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                    </svg>
                    <p>Enviando mensaje...</p>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="form-input-group">
                  <label className="form-label">Nombre Completo</label>
                  <input 
                    type="text" 
                    className="form-control"
                    placeholder="Tu nombre y apellido"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-input-group">
                  <label className="form-label">Correo Electrónico</label>
                  <input 
                    type="email" 
                    className="form-control"
                    placeholder="ejemplo@correo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>

                <div className="form-input-group">
                  <label className="form-label">Motivo de Contacto</label>
                  <select 
                    className="form-control"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option value="consulta">Consulta General</option>
                    <option value="pedido">Estado de mi Pedido</option>
                    <option value="reclamo">Reclamo o Sugerencia</option>
                    <option value="mayorista">Ventas Mayoristas</option>
                  </select>
                </div>

                <div className="form-input-group">
                  <label className="form-label">Tu Mensaje</label>
                  <textarea 
                    className="form-control"
                    rows={4}
                    placeholder="Escribí aquí tu mensaje detallado..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-glow" 
                  style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}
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
