import { useEffect, useLayoutEffect, useState } from 'react';
import PageRender from './PageRender';
import SiteHeader from './SiteHeader';
import MobileChrome from './MobileChrome';
import { pages } from './pages.generated';
import { NAV_ITEMS } from './links';

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash || '#/');
  useEffect(() => {
    const on = () => setHash(window.location.hash || '#/');
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return (hash.replace(/^#/, '') || '/').replace(/^\/+|\/+$/g, '');
}

function useFitScale() {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const update = () => setScale(Math.min(window.innerWidth, 480) / 320);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return scale;
}

function MobileScaled({ data, slug }) {
  const scale = useFitScale();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMenuOpen(false), [slug]);
  if (!data) return null;
  return (
    <div style={{ width: 320 * scale, height: data.height * scale, margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
      <div style={{ width: 320, height: data.height, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>
        <PageRender data={data} />
        <button
          type="button"
          aria-label="Open navigation menu"
          onClick={() => setMenuOpen(true)}
          style={{ position: 'absolute', left: 264, top: 10, width: 50, height: 50, background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}
        />
      </div>
      <MobileChrome scale={scale} open={menuOpen} setOpen={setMenuOpen} slug={slug} />
    </div>
  );
}

export default function GenericApp({ slug }) {
  const [d, setD] = useState(null);
  const [m, setM] = useState(null);
  const [missing, setMissing] = useState(false);
  const entry = pages[slug];
  useEffect(() => {
    let alive = true;
    setD(null); setM(null); setMissing(false);
    if (!entry) { setMissing(true); return; }
    Promise.all([entry.d(), entry.m()]).then(([dm, mm]) => {
      if (!alive) return;
      setD(dm.default || dm);
      setM(mm.default || mm);
    }).catch(() => alive && setMissing(true));
    return () => { alive = false; };
  }, [slug]);
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (missing) {
    return (
      <div style={{ padding: 40, fontFamily: 'Inter, sans-serif' }}>
        <p>Page not found: /{slug}</p>
        <a href="#/">Back to homepage</a>
      </div>
    );
  }
  return (
    <>
      <div className="hidden w-full bg-white xl:block">
        <div style={{ position: 'relative', width: 1265, margin: '0 auto' }}>
          <SiteHeader slug={slug} absolute />
          <PageRender data={d} />
        </div>
      </div>
      <div className="w-full bg-white xl:hidden">
        <MobileScaled data={m} slug={slug} />
      </div>
    </>
  );
}

export function useRouteSlug() {
  return useHashRoute();
}

export { NAV_ITEMS };
