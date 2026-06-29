interface ProductFilterProps {
  currentFilter: string;
  onFilter: (cat: string) => void;
}

export function ProductFilter({ currentFilter, onFilter }: ProductFilterProps) {
  const categories = ['Todas', 'Limpieza', 'Alimentos', 'Carnes', 'Bebidas'];

  return (
    <section className="section fade-in" style={{ paddingBottom: '0' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <span className="tag">Explorar</span>
        <h2 style={{ marginTop: '0.75rem' }}>Nuestras Categorías</h2>
        
        <div className="filter-container">
          {categories.map((cat) => {
            const isActive = currentFilter === cat.toLowerCase();
            return (
              <button
                key={cat}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => onFilter(cat.toLowerCase())}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
