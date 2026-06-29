import { useState, useEffect, useRef } from 'react';

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        setMessages([
          {
            text: '¡Hola! Soy el asistente virtual de MalastroStore. ¿En qué puedo ayudarte hoy?',
            isUser: false,
          },
        ]);
      }, 500);
    }
    scrollToBottom();
  }, [messages, isOpen]);

  const botResponses: { [key: string]: string } = {
    hola: '¡Hola! Qué bueno tenerte por aquí. ¿Buscas algún producto en particular?',
    precio: 'Nuestros precios están actualizados en la sección de Catálogo. ¿Te interesa algún rubro específico como Alimentos o Limpieza?',
    horario: 'Estamos disponibles las 24hs para pedidos online. Las entregas en Obispo Trejo se realizan de Lunes a Sábados de 9:00 a 20:00 hs.',
    envio: 'Hacemos envíos rápidos en Obispo Trejo y zonas aledañas. Al hacer tu pedido coordinamos el envío.',
    pago: 'Aceptamos MercadoPago (QR y transferencia), tarjeta Naranja (Plan Zeta y cuotas) y tarjetas Bancor.',
    limpieza: 'Tenemos stock de excelentes marcas de limpieza: Skip, Ayudín, Cif y más. ¡Buscalas en el Catálogo!',
    alimentos: 'Contamos con una amplia variedad de productos de almacén: yerbas, fideos, aceites, harinas y más.',
    default: 'Entendido. ¿Podrías darme más detalles? También podés preguntarme sobre "precios", "envíos", "horarios" o "formas de pago".',
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { text: input, isUser: true };
    setMessages((prev) => [...prev, userMsg]);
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
      setMessages((prev) => [...prev, botMsg]);
    }, 800);
  };

  return (
    <>
      {/* Floating Button to open Chat */}
      {!isOpen && (
        <button
          className="chatbot-btn"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir chat de soporte"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-status">
              <div className="status-dot"></div>
              <span className="chat-title">Soporte Malastro</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="chat-close-btn"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-bubble ${msg.isUser ? 'user' : 'bot'}`}
              >
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="chat-input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Escribí un mensaje..."
              className="chat-input-field"
            />
            <button
              onClick={handleSend}
              className="chat-send-btn"
              aria-label="Enviar mensaje"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
