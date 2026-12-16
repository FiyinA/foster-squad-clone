import { toHash } from './links';
const FAMILY = (ff) => {
  const f = (ff || '').toLowerCase();
  if (f.includes('oswald')) return 'Oswald, sans-serif';
  if (f.includes('open sans')) return '"Open Sans", sans-serif';
  if (f.includes('avenir')) return '"Avenir LT", sans-serif';
  if (f.includes('inter')) return 'Inter, sans-serif';
  if (f.includes('helvetica') || f.includes('arial')) return '"Helvetica Neue", Helvetica, Arial, sans-serif';
  if (f.includes('georgia') || (f.includes('serif') && !f.includes('sans'))) return 'Georgia, serif';
  if (f.includes('courier')) return 'monospace';
  return 'Arial, sans-serif';
};

// All layout and typography is expressed as Tailwind arbitrary-property classes bound to
// CSS variables, because per-page coordinates are data-driven at runtime.
function Item({ it }) {
  if (it.k === 'bg') {
    const style = {
      '--x': `${it.x}px`,
      '--y': `${it.y}px`,
      '--w': `${it.w}px`,
      '--h': `${it.h}px`,
      '--c': it.bg,
      '--r': it.rad || '0px',
      '--bt': it.bw && it.bw !== '0px' ? `${it.bw} solid ${it.bc}` : '0px solid transparent',
      '--bb': it.bb && it.bb !== '0px' ? `${it.bb} solid ${it.bbc}` : '0px solid transparent',
    };
    return (
      <div
        style={style}
        className="absolute box-border [left:var(--x)] [top:var(--y)] [width:var(--w)] [height:var(--h)] [background-color:var(--c)] [border-radius:var(--r)] [border-top:var(--bt)] [border-bottom:var(--bb)]"
      />
    );
  }
  if (it.k === 'img') {
    const style = {
      '--x': `${it.x}px`,
      '--y': `${it.y}px`,
      '--w': `${it.w}px`,
      '--h': `${it.h}px`,
      '--r': it.rad || '0px',
      '--of': it.fit === 'cover' ? 'cover' : it.fit === 'contain' ? 'contain' : 'fill',
    };
    return (
      <img
        src={it.local || it.src}
        alt={it.alt || ''}
        draggable={false}
        style={style}
        className="absolute block max-w-none [left:var(--x)] [top:var(--y)] [width:var(--w)] [height:var(--h)] [object-fit:var(--of)] [border-radius:var(--r)]"
      />
    );
  }
  if (it.k === 'text') {
    const style = {
      '--x': `${it.x}px`,
      '--y': `${it.y}px`,
      '--w': `${it.w}px`,
      '--h': `${it.h}px`,
      '--ff': FAMILY(it.ff),
      '--fs': it.fs,
      '--fw': it.fw,
      '--fst': it.fst === 'italic' ? 'italic' : 'normal',
      '--c': it.col,
      '--ls': it.ls && it.ls !== 'normal' ? it.ls : 'normal',
      '--tt': it.tt && it.tt !== 'none' ? it.tt : 'none',
      '--td': it.td && it.td !== 'none' ? it.td : 'none',
      '--op': it.op,
    };
    return (
      <div
        style={style}
        className="absolute whitespace-nowrap [left:var(--x)] [top:var(--y)] [width:var(--w)] [height:var(--h)] [line-height:var(--h)] [font-family:var(--ff)] [font-size:var(--fs)] [font-weight:var(--fw)] [font-style:var(--fst)] [color:var(--c)] [letter-spacing:var(--ls)] [text-transform:var(--tt)] [text-decoration:var(--td)] [opacity:var(--op)]"
      >
        {it.t}
      </div>
    );
  }
  return null;
}

export default function PageRender({ data }) {
  if (!data) return null;
  const links = data.items.filter((i) => i.k === 'link');
  const body = data.items.filter((i) => i.k !== 'link');
  const bullets = body.filter((it) => it.bullet);
  return (
    <div style={{ width: data.width, height: data.height }} className="relative overflow-hidden bg-white">
      {body.map((it, i) => (
        <Item key={i} it={it} />
      ))}
      {bullets.map((it, i) => (
        <div
          key={`b${i}`}
          style={{
            '--x': `${it.x - 13}px`,
            '--y': `${it.y + it.h / 2 - 3}px`,
            '--c': it.col,
          }}
          className="absolute h-[6px] w-[6px] rounded-full [left:var(--x)] [top:var(--y)] [background-color:var(--c)]"
        />
      ))}
      {links.map((l, i) => (
        <a
          key={`l${i}`}
          href={toHash(l.href)}
          target={toHash(l.href).startsWith('#') ? undefined : '_blank'}
          rel="noreferrer"
          style={{ '--x': `${l.x}px`, '--y': `${l.y}px`, '--w': `${l.w}px`, '--h': `${l.h}px` }}
          className="absolute block [left:var(--x)] [top:var(--y)] [width:var(--w)] [height:var(--h)]"
        />
      ))}
    </div>
  );
}
