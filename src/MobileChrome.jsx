import { useEffect, useState } from 'react';
import { NAV_ITEMS, toHash } from './links';

function QuickIcon({ type }) {
  if (type === 'phone') {
    return (
      <svg width="28" height="17" viewBox="17.052 7.009 15.938 16.944" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M21.886 7.46c-.265-.483-.827-.599-1.271-.247l-1.74 1.38c-2.164 1.718-2.44 4.79-.618 6.86l5.96 6.772c1.822 2.07 5.011 2.316 7.13.542l1.313-1.1c.428-.357.444-.946.028-1.322l-2.904-2.63c-.412-.373-1.105-.404-1.54-.076l-1.714 1.296-4.843-5.353 1.743-1.259c.446-.321.595-.97.327-1.457l-1.87-3.406z"
          fill="rgb(99, 201, 86)"
          fillRule="evenodd"
        />
      </svg>
    );
  }
  if (type === 'email') {
    return (
      <svg width="28" height="17" viewBox="15 8 20 15" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M15 9.992C15 8.892 15.898 8 16.99 8h16.02C34.108 8 35 8.893 35 9.992v11.016c0 1.1-.898 1.992-1.99 1.992H16.99A1.992 1.992 0 0 1 15 21.008V9.992zm3.1.867a1.004 1.004 0 0 0 .236 1.396l4.56 3.257c1.185.847 3.02.848 4.208 0l4.56-3.257c.45-.322.554-.95.235-1.396l.202.282a1.004 1.004 0 0 0-1.398-.23l-4.56 3.257c-.612.437-1.675.437-2.286 0l-4.56-3.257a1.004 1.004 0 0 0-1.398.23l.202-.282z"
          fill="rgb(190, 24, 103)"
          fillRule="evenodd"
        />
      </svg>
    );
  }
  return (
    <svg width="28" height="17" viewBox="17 6 17 17" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M33.062 23H17.938a.938.938 0 0 1-.938-.938V6.938c0-.518.42-.938.938-.938h15.124c.518 0 .938.42.938.938v15.124c0 .518-.42.938-.938.938zm-4.547 0v-6.462h2.228l.334-2.518h-2.562v-1.608c0-.73.208-1.227 1.282-1.227h1.37V8.933c-.237-.031-1.05-.1-1.996-.1-1.974 0-3.326 1.174-3.326 3.329v1.858H23.61v2.518h2.234V23h2.67z"
        fill="rgb(60, 90, 153)"
        fillRule="evenodd"
      />
    </svg>
  );
}

// Mobile menu + quick action bar shared by every page (header bars come from each page's own layout)
export default function MobileChrome({ scale = 1, open, setOpen, slug = '' }) {
  const [vh, setVh] = useState(typeof window === 'undefined' ? 700 : window.innerHeight);
  useEffect(() => {
    const on = () => setVh(window.innerHeight);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const menuH = Math.max(vh / scale, 600);
  const nav = [
    { label: 'Home', slug: '' },
    { label: 'About', slug: 'about', chevron: true },
    { label: 'eQuipHub', slug: 'equiphub' },
    { label: 'Resources', slug: 'resources', chevron: true },
    { label: 'Operation Santa', slug: 'santa' },
    { label: 'Support Us', slug: 'support-us', chevron: true },
    { label: 'Swag Store', slug: 'swag', external: 'https://onecrazymama.com/collections/foster-squad' },
    { label: 'Events', slug: 'events', chevron: true },
    { label: 'Contact', slug: 'copy-of-contact' },
  ];
  const inner = {
    width: 320,
    transform: `scale(${scale})`,
    transformOrigin: 'top left',
    position: 'absolute',
    top: 0,
    left: 0,
  };
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[70]">
          <div style={{ width: 320 * scale, height: menuH * scale, margin: '0 auto', position: 'relative' }}>
            <div style={{ ...inner, height: menuH }} className="bg-[rgba(255,255,255,0.94)]">
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="absolute left-[264px] top-[10px] h-[50px] w-[50px] cursor-pointer border-0 bg-white p-0"
              >
                <span className="absolute left-[13px] top-[24px] h-[2px] w-[24px] rotate-45 bg-black" />
                <span className="absolute left-[13px] top-[24px] h-[2px] w-[24px] -rotate-45 bg-black" />
              </button>
              <ul className="absolute left-[90px] top-[10px] m-0 w-[188px] list-none p-0">
                {nav.map((item) => (
                  <li key={item.label} className="relative h-[56px]">
                    <a
                      href={item.external || `#/${item.slug}`}
                      onClick={() => setOpen(false)}
                      className="block h-[56px] px-[10px] pt-[18px] font-inter text-[15px] leading-[21px]"
                      style={{ color: item.slug === slug ? '#ebc03e' : '#000000' }}
                    >
                      {item.label}
                    </a>
                    {item.chevron && (
                      <svg className="absolute right-[4px] top-[22px]" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M1.5 3.5 6 8.5l4.5-5" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
      <div
        className="fixed inset-x-0 bottom-0 z-[60] bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.12)]"
        style={{ height: 59 * scale }}
      >
        <div style={{ width: 320 * scale, height: 59 * scale, margin: '0 auto', position: 'relative' }}>
          <div style={{ ...inner, height: 59 }} className="flex w-[320px]">
            <a
              href="tel:+15155160403"
              className="flex h-[59px] w-[106.67px] flex-col items-center bg-white no-underline"
              aria-label="Phone"
            >
              <div className="flex h-[38px] items-end justify-center">
                <QuickIcon type="phone" />
              </div>
              <div className="mt-[2px] font-avenir text-[12px] leading-[16px] text-black">Phone</div>
            </a>
            <a
              href="mailto:fosterSQUADiowa@gmail.com"
              className="flex h-[59px] w-[106.67px] flex-col items-center bg-white no-underline"
              aria-label="Email"
            >
              <div className="flex h-[38px] items-end justify-center">
                <QuickIcon type="email" />
              </div>
              <div className="mt-[2px] font-avenir text-[12px] leading-[16px] text-black">Email</div>
            </a>
            <a
              href="https://www.facebook.com/FosterSQUADiowa"
              target="_blank"
              rel="noreferrer"
              className="flex h-[59px] w-[106.67px] flex-col items-center bg-white no-underline"
              aria-label="Facebook"
            >
              <div className="flex h-[38px] items-end justify-center">
                <QuickIcon type="facebook" />
              </div>
              <div className="mt-[2px] font-avenir text-[12px] leading-[16px] text-black">Facebook</div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
