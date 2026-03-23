import { Main } from './home/main';
import { Destacados } from './home/destacados';
import { About } from './home/about';
import { Timeline } from './home/timeline';
import { Offerts } from './home/offerts';
import { Sales } from './home/sales';
import { Pays } from './home/pays';

export function Home() {
  return (
    <>
      <Main />
  <Destacados />
      <About />
      <Timeline />
      <Offerts />
      <Sales />
      <Pays />
    </>
  );
}

