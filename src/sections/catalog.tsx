import { ProductFilter } from './catalog/productfilter';
import { Catalog } from './catalog/catalog';

interface CatalogSectionProps {
  filter: string;
  onFilter: (filter: string) => void;
}

export function CatalogSection({ filter, onFilter }: CatalogSectionProps) {
  return (
    <>
      <ProductFilter currentFilter={filter} onFilter={onFilter} />
      <Catalog filter={filter} />
    </>
  );
}

