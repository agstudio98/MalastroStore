interface ProductFilterProps {
  currentFilter: string;
  onFilter: (cat: string) => void;
}

export function ProductFilter({ currentFilter, onFilter }: ProductFilterProps) {
  const categories = ['Todas', 'Limpieza', 'Alimentos', 'Carnes', 'Bebidas'];

  return (
    <section className="section" style={{paddingBottom: '0'}}>
      <div className="container" style={{textAlign: 'center'}}>
        <h2 className="fade-in">Nuestras Categorías</h2>
        <div style={{
          display: 'flex', 
          gap: '0.75rem', 
          flexWrap: 'wrap', 
          justifyContent: 'center',
          marginTop: '2rem'
        }}>
          {categories.map((cat) => {
            const isActive = currentFilter === cat.toLowerCase();
            return (
              <button 
                key={cat}
                className={`btn ${!isActive ? 'btn-ghost' : ''} fade-in`}
                style={{
                  minWidth: '120px',
                  borderColor: isActive ? 'var(--text-light)' : 'var(--border)',
                  background: isActive ? 'var(--secondary)' : 'transparent'
                }}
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
