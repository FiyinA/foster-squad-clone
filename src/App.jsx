import MobileApp from './MobileApp';

const NAV = [
  { label: 'Home', href: 'https://www.fostersquad.org/', active: true },
  { label: 'About', href: 'https://www.fostersquad.org/about' },
  { label: 'eQuipHub', href: 'https://www.fostersquad.org/equiphub' },
  { label: 'Operation Santa', href: 'https://www.fostersquad.org/santa' },
  { label: 'Foster Care Kits', href: 'https://www.fostersquad.org/foster-care-kits' },
  { label: 'Teen Support', href: 'https://www.fostersquad.org/general-6' },
  { label: 'Resources', href: 'https://www.fostersquad.org/resources' },
  { label: 'Support Us', href: 'https://www.fostersquad.org/support-us' },
  { label: 'More...', href: '#' },
];

const PANELS = [
  {
    title: 'Who Are We?',
    sub: 'Our Goal, Vision & Commitment',
    href: 'https://www.fostersquad.org/about',
    bg: '#66cdec',
    color: '#333333',
    w: 334,
  },
  {
    title: 'How We Can Help!',
    sub: 'Assess the need - Access the resources',
    href: 'https://www.fostersquad.org/resources',
    bg: '#66cdec',
    color: '#333333',
  },
  {
    title: 'Support Us!',
    sub: 'Help Foster Squad Help Families',
    href: 'https://www.fostersquad.org/support-us',
    bg: '#3a57a6',
    color: '#ffffff',
  },
];

const CARDS = [
  {
    img: '/images/img01.jpg',
    alt: 'B01A7608_edited.jpg',
    title: 'STORY BEHIND THE FOSTER SQUAD',
    href: 'https://www.fostersquad.org/inspired',
    target: '_self',
  },
  {
    img: '/images/img02.jpg',
    alt: 'andre-hunter-107089-unsplash.jpg',
    title: 'NEWLY LICENSED FOSTER\u00a0PARENTS',
    href: 'https://www.fostersquad.org/new-foster-families',
    target: '_self',
  },
  {
    img: '/images/img03.jpg',
    alt: 'jordan-whitt-145327-unsplash.jpg',
    title: 'INTERESTED\u00a0IN FOSTER CARE?',
    href: 'https://iowafosterandadoption.org/',
    target: '_blank',
  },
];

// Sponsor logos positioned inside the 1361 x 582 white panel (offsets from panel top-left)
const LOGOS = [
  { src: '/images/img04.png', alt: 'Slamon.png', left: 118, top: 20, w: 346, h: 91 },
  { src: '/images/img05.png', alt: 'Google Cloud Logo.png', left: 539, top: 20, w: 668, h: 116 },
  { src: '/images/img06.png', alt: 'AAA logo.png', left: 15, top: 161, w: 215, h: 133 },
  { src: '/images/img07.jpg', alt: 'hvlogo-485 (002).jpg', left: 293, top: 184, w: 299, h: 98 },
  { src: '/images/img08.png', alt: 'Prairie Ridge Church logo.png', left: 632, top: 143, w: 407, h: 133 },
  { src: '/images/img09.png', alt: 'prairie meadows', left: 1089, top: 143, w: 199, h: 133 },
  { src: '/images/img10.png', alt: 'PCEC.png', left: 15, top: 346, w: 327, h: 67 },
  { src: '/images/img11.png', alt: 'Wellpoint Logo.png', left: 395, top: 313, w: 299, h: 111 },
  { src: '/images/img12.jpg', alt: 'Accel Foundation Logo.jpg', left: 741, top: 315, w: 281, h: 126 },
  { src: '/images/img13.jpg', alt: 'Ankeny First United Church.jpg', left: 1058, top: 297, w: 237, h: 144 },
];

const SPONSOR_COLS = [
  {
    left: 68,
    width: 359,
    links: [
      { label: 'Burlington Bees', href: 'https://gobees.com/landing/index' },
      {
        label: 'Iowa Economic Development Authority',
        href: 'https://opportunityiowa.gov/about/iowa-economic-development-authority',
      },
      { label: 'Turner Construction', href: 'https://www.turnerconstruction.com/' },
    ],
  },
  {
    left: 531,
    width: 359,
    links: [
      { label: 'Peoples Company', href: 'https://peoplescompany.com/' },
      { label: 'Members 1st Community Credit Union', href: 'https://www.members1st.com/' },
      { label: 'Iowa Department of Health & Human Services', href: 'https://hhs.iowa.gov/' },
    ],
  },
  {
    left: 1075,
    width: 187,
    links: [
      { label: 'Vesel Technology Principal - Matt Sunde', href: 'https://www.principal.com/' },
      { label: 'BrownWinick', href: 'https://www.brownwinick.com/' },
    ],
  },
];

const QUICK_LINKS = [
  { label: 'About', href: 'https://www.fostersquad.org/about' },
  { label: 'Support Us', href: 'https://www.fostersquad.org/support-us' },
  { label: 'Events', href: 'https://www.fostersquad.org/events', underline: true },
  { label: 'Contact', href: 'https://www.fostersquad.org/copy-of-contact' },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 h-[65px] w-full shrink-0">
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.62)]" />
      <div className="relative mx-auto flex h-full w-[980px] items-start justify-start pl-[17.5px] pt-[13px]">
        {NAV.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex h-[45px] items-center px-[5px] font-avenir text-[16px] leading-[45px]"
            style={{ color: item.active ? '#ebc03e' : '#ffffff' }}
          >
            <span className="px-[10px] leading-[45px]">{item.label}</span>
          </a>
        ))}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="h-[614px] w-full shrink-0 overflow-hidden bg-[#242323]">
      <img
        src="/images/img00.png"
        alt=""
        className="block h-full w-full object-cover"
      />
    </section>
  );
}

function Panels() {
  return (
    <section className="flex h-[234px] w-full shrink-0 bg-[#333333]">
      {PANELS.map((p) => (
        <div
          key={p.title}
          className="relative h-full flex-1"
          style={{ backgroundColor: p.bg }}
        >
          <a
            href={p.href}
            className="absolute left-0 right-0 top-[63px] block text-center leading-[56px]"
            style={{ color: p.color }}
          >
            <span className="font-oswald text-[40px] font-normal leading-[56px]">
              {p.title}
            </span>
          </a>
          <p
            className="absolute top-[120px] text-center font-inter text-[18px] leading-[normal]"
            style={{ color: p.color, left: 47.4, width: p.w || 324 }}
          >
            {p.sub}
          </p>
        </div>
      ))}
    </section>
  );
}

function Cards() {
  return (
    <section className="relative h-[451px] w-full shrink-0 bg-white">
      <h2 className="absolute left-[248px] top-[9px] w-[768px] text-center font-oswald text-[70px] font-normal leading-[normal] text-[#333333]">
        FOSTER CARE
      </h2>
      <div className="absolute left-1/2 top-[113px] flex -translate-x-1/2 gap-[30px]">
        {CARDS.map((c) => (
          <a
            key={c.title}
            href={c.href}
            target={c.target}
            rel={c.target === '_blank' ? 'noreferrer' : undefined}
            className="relative block h-[328px] w-[306px] shrink-0 overflow-hidden bg-white shadow-[0_4px_10px_rgba(0,0,0,0.1)]"
          >
            <img
              src={c.img}
              alt={c.alt}
              className="block h-[227px] w-[307px] object-cover"
            />
            <div className="relative -mt-[30px] h-[131px] w-[229px] bg-white pt-[11px]">
              <h4 className="m-0 w-[219px] font-opensans text-[20px] font-bold leading-[28px] tracking-[1.6px] text-[#577083]">
                {c.title}
              </h4>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative mt-[40px] h-[225px] w-full shrink-0 bg-[#66cdec]">
      <p className="absolute left-[142px] top-[52px] w-[982px] text-center font-inter text-[34px] font-normal italic leading-[56.5px] text-[#333333]">
        Foster care means choosing the pain of a great loss if it means a child
        has received the gain of great love.&quot;
      </p>
      <p className="absolute left-0 top-[151px] w-full text-center font-inter text-[18px] leading-[27px] italic text-[#2b345f]">
        <a
          href="https://jasonjohnsonblog.com/"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          jasonjohnsonblog.com
        </a>
      </p>
    </section>
  );
}

function ThankYou() {
  return (
    <section className="relative h-[703px] w-full shrink-0 overflow-hidden bg-[#2f5085]">
      <h3 className="absolute left-[34px] top-[153px] m-0 w-[244px] text-center font-oswald text-[105px] font-normal leading-[94.5px] text-white">
        Thank You!
      </h3>
      <h5 className="absolute left-[40px] top-[374px] m-0 w-[234px] text-center font-oswald text-[20px] font-bold leading-[28px] text-white">
        We are incredibly grateful to the companies and organizations whose
        generosity and commitment make our mission possible.
      </h5>

      {/* White sponsor panel, overflowing to the right */}
      <div className="absolute left-[166px] top-[66px] h-[582px] w-[1361px] bg-white">
        {LOGOS.map((l) => (
          <img
            key={l.alt}
            src={l.src}
            alt={l.alt}
            className="absolute block"
            style={{ left: l.left, top: l.top, width: l.w, height: l.h, objectFit: 'cover' }}
          />
        ))}
        {SPONSOR_COLS.map((col) => (
          <div
            key={col.left}
            className="absolute top-[467px]"
            style={{ left: col.left, width: col.width }}
          >
            {col.links.map((lnk) => (
              <a
                key={lnk.label}
                href={lnk.href}
                target="_blank"
                rel="noreferrer"
                className="block font-oswald text-[20px] font-normal leading-[28px] text-black underline"
              >
                {lnk.label}
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <section className="relative h-[567px] w-full shrink-0 overflow-hidden bg-white">
      <div className="relative ml-[80px] h-full w-[1105px]">
        {/* Logo */}
        <img
          src="/images/img14.png"
          alt="foster squad logo"
          className="absolute left-[40px] top-[61px] block h-[98px] w-[211px] object-cover"
        />

        {/* Contact details */}
        <div className="absolute left-[7px] top-[172px] font-inter text-[15px] text-black">
          <p className="m-0 h-[27px] leading-[25.5px]">
            <span className="font-avenir text-[15px] font-extrabold">Email:</span>{' '}
            <a
              href="mailto:fosterSQUADiowa@gmail.com"
              className="text-black no-underline"
            >
              fosterSQUADiowa@gmail.com
            </a>
          </p>
          <p className="m-0 mt-[1px] h-[27px] leading-[25.5px]">
            <span className="font-avenir text-[15px] font-extrabold">Phone:</span>{' '}
            515.516.0403
          </p>
          <p className="m-0 mt-[1px] h-[27px] leading-[25.5px]">
            <span className="font-avenir text-[15px] font-extrabold">Facebook:</span>
            &nbsp;FosterSQUADiowa
          </p>
        </div>

        {/* Mailing list form */}
        <div className="absolute left-[318px] top-[22px] h-[433px] w-[402px] bg-white pl-[24px] pr-[24px] pt-[24px]">
          <form onSubmit={(e) => e.preventDefault()}>
            <h1 className="m-0 mb-[36px] font-oswald text-[20px] font-normal leading-[30px] text-black">
              Sign up for our mailing list
            </h1>

            <label className="mb-[8px] block font-inter text-[14px] leading-[19.6px] text-black">
              First name <span>*</span>
            </label>
            <input
              type="text"
              className="mb-[24px] block h-[41px] w-[354px] border-0 border-b border-[rgba(0,0,0,0.6)] bg-white px-0 py-[8px] font-inter text-[16px] text-black outline-none"
            />

            <label className="mb-[8px] block font-inter text-[14px] leading-[19.6px] text-black">
              Last name <span>*</span>
            </label>
            <input
              type="text"
              className="mb-[24px] block h-[41px] w-[354px] border-0 border-b border-[rgba(0,0,0,0.6)] bg-white px-0 py-[8px] font-inter text-[16px] text-black outline-none"
            />

            <label className="mb-[8px] block font-inter text-[14px] leading-[19.6px] text-black">
              Email <span>*</span>
            </label>
            <input
              type="email"
              className="mb-[24px] block h-[41px] w-[354px] border-0 border-b border-[rgba(0,0,0,0.6)] bg-white px-0 py-[8px] font-inter text-[16px] text-black outline-none"
            />

            <button
              type="submit"
              className="block h-[41px] w-[354px] border-0 bg-[#ebc03e] px-[15px] py-[11px] text-center font-inter text-[16px] font-normal leading-[20.8px] text-white"
            >
              Sign Up
            </button>
          </form>
        </div>

        {/* Quick links */}
        <div className="absolute left-[862px] top-[44px] w-[478px]">
          <h6 className="m-0 font-oswald text-[20px] font-normal leading-[30px] text-black">
            Quick Links
          </h6>
          <div className="mt-[26px] ml-[6px]">
            {QUICK_LINKS.map((q) => (
              <p key={q.label} className="m-0 h-[39px] font-inter text-[15px] leading-[39px] text-black">
                <a
                  href={q.href}
                  className={`text-black ${q.underline ? 'underline' : 'no-underline'}`}
                >
                  {q.label}
                </a>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <div className="hidden min-h-screen w-full overflow-x-hidden bg-white xl:block">
        <div className="w-[1265px]">
          <Header />
          <Hero />
          <Panels />
          <Cards />
          <Quote />
          <ThankYou />
          <Footer />
        </div>
      </div>
      <MobileApp />
    </>
  );
}
