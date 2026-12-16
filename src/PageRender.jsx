const FAMILY = (ff) => {
  const f = (ff || '').toLowerCase();
  if (f.includes('oswald')) return 'Oswald, sans-serif';
  if (f.includes('open sans')) return '"Open Sans", sans-serif';
  if (f.includes('avenir')) return '"Avenir LT", sans-serif';
  if (f.includes('inter')) return 'Inter, sans-serif';
  if (f.includes('helvetica') || f.includes('arial')) return '"Helvetica Neue", Helvetica, Arial, sans-serif';
  if (f.includes('georgia') || f.includes('serif') && !f.includes('sans')) return 'Georgia, serif';
  if (f.includes('courier')) return 'monospace';
  return 'Arial, sans-serif';
};

function Item({ it, idx }) {
  if (it.k === 'bg') {
    return (
      <div
        key={idx}
        style={{
          position: 'absolute',
          left: it.x,
          top: it.y,
          width: it.w,
          height: it.h,
          backgroundColor: it.bg,
          borderRadius: it.rad,
          borderTop: it.bw && it.bw !== '0px' ? `${it.bw} solid ${it.bc}` : undefined,
          borderBottom: it.bb && it.bb !== '0px' ? `${it.bb} solid ${it.bbc}` : undefined,
          boxSizing: 'border-box',
        }}
      />
    );
  }
  if (it.k === 'img') {
    return (
      <img
        key={idx}
        src={it.local || it.src}
        alt={it.alt || ''}
        draggable={false}
        style={{
          position: 'absolute',
          left: it.x,
          top: it.y,
          width: it.w,
          height: it.h,
          objectFit: it.fit === 'cover' ? 'cover' : it.fit === 'contain' ? 'contain' : 'fill',
          borderRadius: it.rad,
          maxWidth: 'none',
        }}
      />
    );
  }
  if (it.k === 'text') {
    return (
      <div
        key={idx}
        style={{
          position: 'absolute',
          left: it.x,
          top: it.y,
          height: it.h,
          lineHeight: `${it.h}px`,
          whiteSpace: 'nowrap',
          fontFamily: FAMILY(it.ff),
          fontSize: it.fs,
          fontWeight: it.fw,
          fontStyle: it.fst === 'italic' ? 'italic' : 'normal',
          color: it.col,
          letterSpacing: it.ls,
          textTransform: it.tt,
          textDecoration: it.td && it.td !== 'none' ? it.td : undefined,
          opacity: it.op,
        }}
      >
        {it.t}
      </div>
    );
  }
  return null;
}

export default function PageRender({ data, base = 0 }) {
  if (!data) return null;
  const links = data.items.filter((i) => i.k === 'link');
  const body = data.items.filter((i) => i.k !== 'link');
  return (
    <div style={{ position: 'relative', width: data.width, height: data.height, overflow: 'hidden', background: '#fff' }}>
      {body.map((it, i) => (
        <Item key={i} it={it} idx={i} />
      ))}
      {body.filter((it) => it.bullet).map((it, i) => (
        <div
          key={`b${i}`}
          style={{
            position: 'absolute',
            left: it.x - 12,
            top: it.y + it.h / 2 - 3,
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: it.col,
          }}
        />
      ))}
      {links.map((l, i) => (
        <a
          key={`l${i}`}
          href={l.href}
          target={l.href.startsWith('#') ? undefined : '_blank'}
          rel="noreferrer"
          style={{ position: 'absolute', left: l.x, top: l.y, width: l.w, height: l.h, display: 'block' }}
        />
      ))}
    </div>
  );
}
