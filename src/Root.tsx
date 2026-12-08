import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { HeadSync, useReveal } from './components/Bits';
import Home from './pages/Home';
import About from './pages/About';
import { Services, Service } from './pages/Services';
import Training from './pages/Training';
import { Policies, Approach, Sectors } from './pages/Info';
import { Gallery, News } from './pages/Media';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const PAGES: [string, React.ReactNode][] = [
  ['', <Home />], ['/about', <About />], ['/approach', <Approach />], ['/sectors', <Sectors />],
  ['/services', <Services />], ['/services/:slug', <Service />], ['/training', <Training />], ['/policies', <Policies />],
  ['/gallery', <Gallery />], ['/announcement', <News />], ['/contact', <Contact />],
];

export default function Root() {
  useReveal();
  return (
    <>
      <HeadSync />
      <Header />
      <main id="main">
        <Routes>
          {PAGES.flatMap(([p, el]) => [
            <Route key={`en${p}`} path={p || '/'} element={el} />,
            <Route key={`fr${p}`} path={`/fr${p}`} element={el} />,
          ])}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
