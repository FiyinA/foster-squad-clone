import { NAV_ITEMS } from './links';
import { toHash } from './links';

const MORE_LINKS = [
  { label: 'Events', href: 'https://www.fostersquad.org/events' },
  { label: 'Calendar', href: 'https://www.fostersquad.org/calendar' },
  { label: 'Contact', href: 'https://www.fostersquad.org/copy-of-contact' },
];

export default function SiteHeader({ slug = '', absolute = false }) {
  return (
    <header className={absolute ? 'absolute left-0 top-0 z-50 h-[65px] w-[1265px]' : 'sticky top-0 z-50 h-[65px] w-full shrink-0'}>
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.62)]" />
      <div className="relative mx-auto flex h-full w-[980px] items-start justify-start pl-[17.5px] pt-[13px]">
        {NAV_ITEMS.map((item) => {
          const active = (item.slug || '') === (slug || '');
          if (item.label === 'More...') {
            return (
              <div key={item.label} className="group relative flex h-[45px] items-center">
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-[45px] items-center px-[5px] font-avenir text-[16px] leading-[45px]"
                  style={{ color: '#ffffff' }}
                >
                  <span className="px-[10px] leading-[45px]">{item.label}</span>
                </a>
                <div className="absolute left-0 top-[45px] hidden w-[91px] pt-[7px] group-hover:block">
                  <ul className="m-0 list-none bg-[#101f46] p-0">
                    {MORE_LINKS.map((m) => (
                      <li key={m.label} className="h-[31px]">
                        <a
                          href={toHash(m.href)}
                          target={toHash(m.href).startsWith('#') ? undefined : '_blank'}
                          rel="noreferrer"
                          className="block h-[31px] whitespace-nowrap pl-[11px] font-avenir text-[16px] leading-[31px] text-white"
                        >
                          {m.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          }
          return (
            <a
              key={item.label}
              href={`#/${item.slug}`}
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
