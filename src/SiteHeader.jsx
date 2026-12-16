import { NAV_ITEMS } from './links';

export default function SiteHeader({ slug = '', absolute = false }) {
  return (
    <header className={absolute ? 'absolute left-0 top-0 z-50 h-[65px] w-[1265px]' : 'sticky top-0 z-50 h-[65px] w-full shrink-0'}>
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.62)]" />
      <div className="relative mx-auto flex h-full w-[980px] items-start justify-start pl-[17.5px] pt-[13px]">
        {NAV_ITEMS.map((item) => {
          const active = (item.slug || '') === (slug || '');
          return (
            <a
              key={item.label}
              href={item.slug === 'more' ? '#' : `#/${item.slug}`}
              className="flex h-[45px] items-center px-[5px] font-avenir text-[16px] leading-[45px]"
              style={{ color: active ? '#ebc03e' : '#ffffff' }}
            >
              <span className="px-[10px] leading-[45px]">{item.label}</span>
            </a>
          );
        })}
      </div>
    </header>
  );
}
