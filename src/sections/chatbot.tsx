import { useState, useEffect, useRef } from 'react';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{text: string, isUser: boolean}[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setMessages([{ text: '¡Hola! Soy el asistente virtual de MalastroStore. ¿En qué puedo ayudarte hoy?', isUser: false }]);
      }, 500);
    }
    scrollToBottom();
  }, [messages, isOpen]);

  const botResponses: {[key: string]: string} = {
    'hola': '¡Hola! Qué bueno tenerte por aquí. ¿Buscas algún producto en particular?',
    'precio': 'Nuestros precios están actualizados en el catálogo. ¿Te interesa algún rubro específico como Limpieza o Alimentos?',
    'horario': 'Estamos disponibles las 24hs para pedidos online. Las entregas se realizan de Lunes a Sábados de 9 a 20hs.',
    'envio': 'Hacemos envíos a todo el país. El costo depende de tu ubicación.',
    'pago': 'Aceptamos transferencias, tarjetas de débito/crédito y Mercado Pago.',
    'limpieza': 'Tenemos stock de las mejores marcas: Skip, Magistral, Ayudín y más.',
    'alimentos': 'Contamos con una amplia variedad de productos de almacén, frescos y congelados.',
    'default': 'Interesante... ¿Podrías darme más detalles? También puedes preguntar por "precios", "envíos", "horarios" o "formas de pago".',
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, isUser: true };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input.toLowerCase();
    setInput('');

    setTimeout(() => {
      let response = botResponses['default'];
      for (const key in botResponses) {
        if (currentInput.includes(key) && key !== 'default') {
          response = botResponses[key];
          break;
        }
      }
      const botMsg = { text: response, isUser: false };
      setMessages(prev => [...prev, botMsg]);
    }, 800);
  };

  return (
    <>
      {/* Botón Flotante para abrir el Chat */}
      {!isOpen && (
        <button 
          className="btn fade-in" 
          onClick={() => setIsOpen(true)} 
          style={{
            position: 'fixed', 
            bottom: '24px', 
            right: '24px',
            zIndex: 1000,
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            border: '1px solid var(--border-bright)'
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      )}

      {/* Ventana de Chat */}
      {isOpen && (
        <div className="chatbot scale-in" style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '360px',
          height: '500px',
          backgroundColor: 'var(--bg-light)',
          border: '1px solid var(--border-bright)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: '0 12px 48px rgba(0,0,0,0.6)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1000,
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div className="chat-header" style={{
            padding: '1rem 1.5rem',
            background: 'var(--bg-mid)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
              <div style={{width: '10px', height: '10px', background: '#4CAF50', borderRadius: '50%'}}></div>
              <span style={{fontSize: '0.9rem', fontWeight: '600', letterSpacing: '0.02em'}}>Soporte Malastro</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '1.2rem'
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div className="chat-messages" style={{
            flex: 1,
            padding: '1.5rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: 'linear-gradient(to bottom, var(--bg-light), var(--bg))'
          }}>
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className="fade-in"
                style={{
                  alignSelf: msg.isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '85%'
                }}
              >
                <div style={{
                  background: msg.isUser ? 'var(--secondary)' : 'var(--bg-mid)',
                  color: msg.isUser ? 'var(--text)' : 'var(--text-light)',
                  padding: '0.75rem 1rem',
                  borderRadius: msg.isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  fontSize: '0.875rem',
                  lineHeight: '1.4',
                  border: '1px solid var(--border)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="chat-input" style={{
            padding: '1rem',
            background: 'var(--bg-mid)',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            gap: '0.5rem'
          }}>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escribe un mensaje..."
              style={{
                flex: 1,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text)',
                padding: '0.6rem 1rem',
                fontSize: '0.875rem',
                outline: 'none'
              }}
            />
            <button 
              onClick={handleSend}
              className="btn"
              style={{
                padding: '0.5rem 1rem',
                minWidth: 'auto'
              }}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
