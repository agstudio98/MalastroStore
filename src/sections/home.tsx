import { Main } from './home/main';
import { Destacados } from './home/destacados';
import { About } from './home/about';
import { Timeline } from './home/timeline';
import { Offerts } from './home/offerts';
import { Sales } from './home/sales';
import { Pays } from './home/pays';

interface HomeProps {
  onPageChange: (page: string) => void;
}

export function Home({ onPageChange }: HomeProps) {
  return (
    <>
      <Main onPageChange={onPageChange} />
  <Destacados />
      <About />
      <Timeline />
      <Offerts />
      <Sales />
      <Pays />
    </>
  );
}

