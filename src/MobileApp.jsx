import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { toHash } from './links';

const PHONE_HREF = 'tel:+15155160403';
const EMAIL_HREF = 'mailto:fosterSQUADiowa@gmail.com';
const FB_HREF = 'https://www.facebook.com/FosterSQUADiowa';

const M_NAV = [
  { label: 'Home', href: 'https://www.fostersquad.org/', active: true },
  { label: 'About', href: 'https://www.fostersquad.org/about', chevron: true },
  { label: 'eQuipHub', href: 'https://www.fostersquad.org/equiphub' },
  { label: 'Resources', href: 'https://www.fostersquad.org/resources', chevron: true },
  { label: 'Operation Santa', href: 'https://www.fostersquad.org/santa' },
  { label: 'Support Us', href: 'https://www.fostersquad.org/support-us', chevron: true },
  { label: 'Swag Store', href: 'https://onecrazymama.com/collections/foster-squad' },
  { label: 'Events', href: 'https://www.fostersquad.org/events', chevron: true },
  { label: 'Contact', href: 'https://www.fostersquad.org/copy-of-contact' },
];

const M_PANELS = [
  {
    title: 'Who Are We?',
    sub: 'Our Goal, Vision & Commitment',
    href: 'https://www.fostersquad.org/about',
    bg: '#66cdec',
    color: '#333333',
    h: 121,
    subW: 238,
  },
  {
    title: 'How We Can Help!',
    sub: 'Assess the need - Access the resources',
    href: 'https://www.fostersquad.org/resources',
    bg: '#66cdec',
    color: '#333333',
    h: 141,
    subW: 226,
  },
  {
    title: 'Support Us!',
    sub: 'Help Foster Squad Help Families',
    href: 'https://www.fostersquad.org/support-us',
    bg: '#3a57a6',
    color: '#ffffff',
    h: 121,
    subW: 245,
  },
];

const M_CARDS = [
  {
    img: '/images/img01.jpg',
    alt: 'B01A7608_edited.jpg',
    title: 'STORY BEHIND THE FOSTER SQUAD',
    href: 'https://www.fostersquad.org/inspired',
    target: '_self',
    lh: '23px',
  },
  {
    img: '/images/img02.jpg',
    alt: 'andre-hunter-107089-unsplash.jpg',
    title: 'NEWLY LICENSED FOSTER\u00a0PARENTS',
    href: 'https://www.fostersquad.org/new-foster-families',
    target: '_self',
    lh: '22px',
  },
  {
    img: '/images/img03.jpg',
    alt: 'jordan-whitt-145327-unsplash.jpg',
    title: 'INTERESTED\u00a0IN FOSTER CARE?',
    href: 'https://iowafosterandadoption.org/',
    target: '_blank',
    lh: '22px',
  },
];

const M_LOGOS = [
  { src: '/images/img04.png', alt: 'Slamon.png', top: 10, left: 10, w: 260, h: 68 },
  { src: '/images/img05.png', alt: 'Google Cloud Logo.png', top: 88, left: 0, w: 280, h: 49 },
  { src: '/images/img06.png', alt: 'AAA logo.png', top: 147, left: 60, w: 160, h: 101 },
  { src: '/images/img07.jpg', alt: 'hvlogo-485 (002).jpg', top: 258, left: 50, w: 180, h: 60 },
  { src: '/images/img08.png', alt: 'Prairie Ridge Church logo.png', top: 328, left: 0, w: 280, h: 91 },
  { src: '/images/img09.png', alt: 'prairie meadows', top: 429, left: 60, w: 160, h: 160 },
  { src: '/images/img11.png', alt: 'Wellpoint Logo.png', top: 599, left: 35, w: 210, h: 78 },
  { src: '/images/img12.jpg', alt: 'Accel Foundation Logo.jpg', top: 687, left: 40, w: 200, h: 90 },
  { src: '/images/img13.jpg', alt: 'Ankeny First United Church.jpg', top: 787, left: 55, w: 170, h: 103 },
];

const M_SPONSORS = [
  { top: 0, lines: ['Burlington Bees'], href: 'https://gobees.com/landing/index' },
  {
    top: 24,
    lines: ['Iowa Economic Development Authority'],
    href: 'https://opportunityiowa.gov/about/iowa-economic-development-authority',
  },
  { top: 47, lines: ['Turner Construction'], href: 'https://www.turnerconstruction.com/' },
  { top: 81, lines: ['Vesel Technology', 'Principal - Matt Sunde'], href: 'https://www.principal.com/' },
  { top: 129, lines: ['BrownWinick'], href: 'https://www.brownwinick.com/' },
  { top: 163, lines: ['Peoples Company'], href: 'https://peoplescompany.com/' },
  { top: 186, lines: ['Members 1st Community Credit Union'], href: 'https://www.members1st.com/' },
  { top: 210, lines: ['Iowa Department of Health & Human', 'Services'], href: 'https://hhs.iowa.gov/' },
];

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

function Chevron() {
  return (
    <svg className="absolute right-[4px] top-[22px]" width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M1.5 3.5 6 8.5l4.5-5" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The original Wix mobile page is a fixed 320px layout scaled to the screen width.
function useFitScale(maxWidth = 480) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const update = () => {
      const w = Math.min(window.innerWidth, maxWidth);
      setScale(w / 320);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [maxWidth]);
  return scale;
}

export default function MobileApp() {
  const scale = useFitScale();
  const [menuOpen, setMenuOpen] = useState(false);
  const [vh, setVh] = useState(typeof window === 'undefined' ? 700 : window.innerHeight);
  const contentRef = useRef(null);
  const [contentH, setContentH] = useState(4254);

  useEffect(() => {
    const onResize = () => setVh(window.innerHeight);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => setContentH(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const t = setTimeout(measure, 800);
    window.addEventListener('load', measure);
    return () => {
      ro.disconnect();
      clearTimeout(t);
      window.removeEventListener('load', measure);
    };
  }, []);

  const scaledBox = (h) => ({
    width: 320 * scale,
    height: h * scale,
    margin: '0 auto',
    position: 'relative',
  });
  const scaledInner = {
    width: 320,
    transform: `scale(${scale})`,
    transformOrigin: 'top left',
    position: 'absolute',
    top: 0,
    left: 0,
  };
  const menuH = Math.max(vh / scale, 600);

  return (
    <div className="relative w-full bg-white xl:hidden">
      {/* Fixed translucent header over the page */}
      <div className="fixed inset-x-0 top-0 z-50" style={{ height: 85 * scale }}>
        <div style={scaledBox(85)}>
          <div style={{ ...scaledInner, height: 85 }} className="bg-[rgba(0,0,0,0.62)]">
            <a href="#/" className="absolute left-[10px] top-[12px] block">
              <img src="/images/mob-logo.png" alt="Foster SQUAD" className="block h-[48px] w-[104px] object-cover" />
            </a>
            {!menuOpen && (
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMenuOpen(true)}
                className="absolute left-[264px] top-[10px] block h-[50px] w-[50px] cursor-pointer border-0 bg-transparent p-0"
              >
                <span className="absolute left-[14px] top-[15px] h-[2px] w-[22px] bg-white" />
                <span className="absolute left-[14px] top-[24px] h-[2px] w-[22px] bg-white" />
                <span className="absolute left-[14px] top-[33px] h-[2px] w-[22px] bg-white" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Slide-in mobile navigation */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60]">
          <div style={scaledBox(menuH)}>
            <div style={{ ...scaledInner, height: menuH }} className="bg-[rgba(255,255,255,0.86)]">
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="absolute left-[264px] top-[10px] h-[50px] w-[50px] cursor-pointer border-0 bg-white p-0"
              >
                <span className="absolute left-[13px] top-[24px] h-[2px] w-[24px] rotate-45 bg-black" />
                <span className="absolute left-[13px] top-[24px] h-[2px] w-[24px] -rotate-45 bg-black" />
              </button>
              <ul className="absolute left-[90px] top-[10px] m-0 w-[188px] list-none p-0">
                {M_NAV.map((item) => (
                  <li key={item.label} className="relative h-[56px]">
                    <a
                      href={toHash(item.href)}
                      onClick={() => setMenuOpen(false)}
                      className="block h-[56px] px-[10px] pt-[18px] font-inter text-[15px] leading-[21px]"
                      style={{ color: item.active ? '#ebc03e' : '#000000' }}
                    >
                      {item.label}
                    </a>
                    {item.chevron && <Chevron />}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Scaled 320px page content */}
      <div style={scaledBox(contentH)}>
        <div ref={contentRef} style={scaledInner} className="bg-white">
          <div className="h-[85px] w-full" />
          <div className="relative h-[50px] w-full bg-[#242323]">
            <img src="/images/mob-hero.png" alt="" className="absolute inset-0 block h-full w-full object-cover" />
          </div>
          <div className="h-[10px] w-full bg-white" />

          <div className="w-full">
            {M_PANELS.map((p) => (
              <div key={p.title} className="relative w-full" style={{ backgroundColor: p.bg, height: p.h }}>
                <a
                  href={toHash(p.href)}
                  className="absolute left-0 top-[28px] block w-full text-center leading-[39px]"
                  style={{ color: p.color }}
                >
                  <span className="font-oswald text-[28px] font-normal leading-[39px]">{p.title}</span>
                </a>
                <p
                  className="absolute left-1/2 top-[71px] m-0 -translate-x-1/2 text-center font-inter text-[16px] leading-[20px]"
                  style={{ color: p.color, width: p.subW }}
                >
                  {p.sub}
                </p>
              </div>
            ))}
          </div>

          <section className="w-full bg-white pt-[51px]">
            <h2 className="m-0 mb-[10px] w-full text-center font-oswald text-[30px] font-normal leading-[45px] text-[#333333]">
              FOSTER CARE
            </h2>
            <div className="flex w-full flex-col items-start">
              {M_CARDS.map((c) => (
                <div key={c.title} className="mb-[40px] w-full px-[12px] pt-[10px]">
                  <a href={toHash(c.href)} target={c.target} rel={c.target === '_blank' ? 'noreferrer' : undefined} className="block w-[297px]">
                    <img src={c.img} alt={c.alt} className="block h-[231px] w-[297px] object-cover" />
                    <div className="relative -mt-[32px] w-[164px] bg-white pb-[25px] pl-[7px] pr-[8px] pt-[7px] shadow-[0_4px_10px_rgba(0,0,0,0.1)]">
                      <h4
                        className="m-0 font-opensans text-[15px] font-bold tracking-[1.2px] text-[#577083]"
                        style={{ lineHeight: c.lh }}
                      >
                        {c.title}
                      </h4>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section className="relative h-[271px] w-full bg-[#66cdec]">
            <p className="absolute left-[41px] top-[52px] m-0 w-[237px] text-center font-inter text-[22px] font-normal italic leading-[26px] text-[#333333]">
              Foster care means choosing the pain of a great loss if it means a child has received the
              gain of great love.&quot;
            </p>
            <p className="absolute left-[80px] top-[199px] m-0 w-[161px] text-center font-inter text-[15px] leading-[19px]">
              <a
                href="https://jasonjohnsonblog.com/"
                target="_blank"
                rel="noreferrer"
                className="italic text-[#2b345f] underline"
              >
                jasonjohnsonblog.com
              </a>
            </p>
          </section>

          <section className="relative h-[276px] w-full bg-[#2f5085]">
            <h3 className="absolute left-[34px] top-[47px] m-0 w-[252px] text-center font-oswald text-[60px] font-normal leading-[89px] text-white">
              Thank You!
            </h3>
            <h5 className="absolute left-[29px] top-[118px] m-0 w-[263px] text-center font-oswald text-[18px] font-bold leading-[25.5px] text-white">
              We are incredibly grateful to the companies and organizations whose generosity and
              commitment make our mission possible.
            </h5>
          </section>

          <div className="mx-[20px] mb-[20px] h-[1225px] w-[280px] bg-white">
            <div className="relative h-[1225px] w-[280px]">
              {M_LOGOS.map((l) => (
                <img
                  key={l.alt}
                  src={l.src}
                  alt={l.alt}
                  className="absolute block"
                  style={{ left: l.left, top: l.top, width: l.w, height: l.h, objectFit: 'cover' }}
                />
              ))}

              {M_SPONSORS.map((sp) => (
                <a
                  key={sp.lines[0]}
                  href={toHash(sp.href)}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute left-[10px] block whitespace-nowrap font-oswald text-[17px] font-normal leading-[23.5px] text-black underline"
                  style={{ top: 899 + sp.top }}
                >
                  {sp.lines.map((ln) => (
                    <span key={ln} className="block">
                      {ln}
                    </span>
                  ))}
                </a>
              ))}

              <img
                src="/images/img10.png"
                alt="PCEC.png"
                className="absolute left-[25px] top-[1168px] block h-[47px] w-[230px] object-cover"
              />
            </div>
          </div>

          <section className="relative h-[788px] w-full bg-white">
            <img
              src="/images/img14.png"
              alt="foster squad logo"
              className="absolute left-[71px] top-[55px] block h-[70px] w-[150px] object-cover"
            />

            <div className="absolute left-[20px] top-[163px] font-inter text-[15px] leading-[25px] text-black">
              <p className="m-0 h-[26px] leading-[25px]">
                <span className="font-avenir text-[15px] font-extrabold">Email:</span>
                <a href={EMAIL_HREF} className="ml-[6px] text-black no-underline">
                  fosterSQUADiowa@gmail.com
                </a>
              </p>
              <p className="m-0 h-[26px] leading-[25px]">
                <span className="font-avenir text-[15px] font-extrabold">Phone:</span> <span className="ml-[3px]">515.516.0403</span>
              </p>
              <p className="m-0 h-[26px] leading-[25px]">
                <span className="font-avenir text-[15px] font-extrabold">Facebook:</span>
                <a href={FB_HREF} target="_blank" rel="noreferrer" className="ml-[6px] text-black no-underline">
                  FosterSQUADiowa
                </a>
              </p>
            </div>

            <div className="absolute left-[20px] top-[272px] h-[433px] w-[280px] bg-white">
              <form onSubmit={(e) => e.preventDefault()} className="pl-[24px] pr-[24px] pt-[24px]">
                <h1 className="m-0 font-oswald text-[20px] font-normal leading-[30px] text-black">
                  Sign up for our mailing list
                </h1>
                <div className="mt-[36px]">
                  <label className="mb-[8px] block font-inter text-[14px] leading-[19.6px] text-black">
                    First name <span className="ml-[1px]">*</span>
                  </label>
                  <input
                    type="text"
                    className="mb-[24px] block h-[41px] w-[232px] border-0 border-b border-[rgba(0,0,0,0.6)] bg-white px-0 py-[8px] font-inter text-[16px] text-black outline-none"
                  />

                  <label className="mb-[8px] block font-inter text-[14px] leading-[19.6px] text-black">
                    Last name <span className="ml-[1px]">*</span>
                  </label>
                  <input
                    type="text"
                    className="mb-[24px] block h-[41px] w-[232px] border-0 border-b border-[rgba(0,0,0,0.6)] bg-white px-0 py-[8px] font-inter text-[16px] text-black outline-none"
                  />

                  <label className="mb-[8px] block font-inter text-[14px] leading-[19.6px] text-black">
                    Email <span className="ml-[1px]">*</span>
                  </label>
                  <input
                    type="email"
                    className="mb-[24px] block h-[41px] w-[232px] border-0 border-b border-[rgba(0,0,0,0.6)] bg-white px-0 py-[8px] font-inter text-[16px] text-black outline-none"
                  />

                  <button
                    type="submit"
                    className="block h-[41px] w-[232px] border-0 bg-[#ebc03e] px-[15px] py-[11px] text-center font-inter text-[16px] font-normal leading-[19px] text-white"
                  >
                    Sign Up
                  </button>
                </div>
              </form>
            </div>

            <div className="absolute left-0 top-[720px] flex h-[68px] w-full items-start bg-[#2b345f] pl-[26px] pt-[22px]">
              <a href={FB_HREF} target="_blank" rel="noreferrer" aria-label="Facebook">
                <img src="/images/mob-fb.png" alt="Facebook" className="block h-[35px] w-[35px]" />
              </a>
            </div>
          </section>

          <div className="h-[40px] w-full bg-white" />
        </div>
      </div>

      {/* Fixed bottom quick action bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.12)]"
        style={{ height: 59 * scale }}
      >
        <div style={scaledBox(59)}>
          <div style={{ ...scaledInner, height: 59 }} className="flex w-[320px]">
            <a
              href={PHONE_HREF}
              className="flex h-[59px] w-[106.67px] flex-col items-center bg-white no-underline"
              aria-label="Phone"
            >
              <div className="flex h-[38px] items-end justify-center">
                <QuickIcon type="phone" />
              </div>
              <div className="mt-[2px] font-avenir text-[12px] leading-[16px] text-black">Phone</div>
            </a>
            <a
              href={EMAIL_HREF}
              className="flex h-[59px] w-[106.67px] flex-col items-center bg-white no-underline"
              aria-label="Email"
            >
              <div className="flex h-[38px] items-end justify-center">
                <QuickIcon type="email" />
              </div>
              <div className="mt-[2px] font-avenir text-[12px] leading-[16px] text-black">Email</div>
            </a>
            <a
              href={FB_HREF}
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
    </div>
  );
}
