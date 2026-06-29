import { useState } from 'react';
import ThreeBackground from './components/3DBackground';
import { Navbar } from './components/navbar';
import { Footer } from './components/footer';
import { Chatbot } from './sections/chatbot';
import { Home } from './sections/home';
import { CatalogSection } from './sections/catalog';
import { Messages } from './sections/messages';
import './App.css';


function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [catalogFilter, setCatalogFilter] = useState<string>('todas');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPageChange={setCurrentPage} />;
      case 'catalog':
        return (
          <CatalogSection filter={catalogFilter} onFilter={setCatalogFilter} />
        );
      case 'messages':
        return <Messages />;
      case 'support':
        return <div className="section" style={{textAlign: 'center'}}>💬 Chatbot de soporte activo en la esquina inferior derecha.</div>;
      default:
        return <Home onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <ThreeBackground />
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="container">
        {renderPage()}
      </main>
      <Footer onPageChange={setCurrentPage} />
      <Chatbot />
    </div>
  );
}

export default App;

