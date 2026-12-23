import { useEffect, useState } from 'react';

const LOGO = '/Kijana%20Motors%20Sports%20Car%20Logo.png';
const img = (id) => `https://images.unsplash.com/photo-${id}?w=1200&auto=format&fit=crop&q=80`;
const FALLBACK = img('1585503418537-88331351ad99');
const onError = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; };
const PROFILE = '1552519507-da3b142c6e3d', CABIN = '1503376780353-7e6692767b70', REAR = '1542362567-b07e54358753';
const ugx = (n) => `UGX ${Math.round(n).toLocaleString('en-UG')}`;

// Replace these with your real details
const PHONE = '256700000000'; // digits only, starting with 256
const PHONE_SHOWN = '+256 700 000 000';
const EMAIL = 'sales@example.com';
const ADDRESS = 'Your showroom address';
const HOURS = 'Your opening hours';
const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;600&family=Barlow+Condensed:wght@600;800&display=swap');

:root { --brand: #1d4ed8; --ink: #101820; --bg: #e9edf0; --card: #fff; --muted: #52606d; --sun: #ffc400; }
* { box-sizing: border-box; }
#root { width: 100%; max-width: none; margin: 0; padding: 0; text-align: left; border: 0; display: block; }
html { scroll-behavior: smooth; }
body { display: block; margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.5 Barlow, system-ui, sans-serif; }
h1, h2, h3, .figure, dd { font-family: 'Barlow Condensed', sans-serif; line-height: 1; margin: 0; }
h1 { font-size: clamp(3rem, 10vw, 8rem); font-weight: 800; }
h2 { font-size: clamp(2rem, 5vw, 3.5rem); margin-bottom: 16px; }
h3 { font-size: 1.8rem; }
a { color: inherit; text-decoration: none; }
button, input { font: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 3px solid var(--sun); outline-offset: 2px; }

.nav { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 14px 5vw; background: var(--ink); color: #fff; }
.nav nav { display: flex; flex-wrap: wrap; align-items: center; gap: 22px; }
.brand { display: flex; align-items: center; gap: 10px; font: 800 1.5rem 'Barlow Condensed', sans-serif; }
.brand img { height: 36px; }

.btn { padding: 10px 18px; border: 2px solid currentColor; background: none; color: inherit; font-weight: 600; }
.btn.solid, .btn[aria-pressed='true'] { background: var(--sun); border-color: var(--sun); color: var(--ink); }

/* The chosen paint floods the whole hero */
.hero { background: var(--paint); color: #fff; padding: 40px 5vw; transition: background .4s; }
.hero-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 12px; margin-bottom: 20px; }
.hero-head p { margin: 0; font-size: 1.2rem; }
/* Silver is light, so darken it enough for white text */
.hero { box-shadow: inset 0 0 0 100vmax rgb(0 0 0 / .18); }
.stage { position: relative; aspect-ratio: 16 / 8; min-height: 260px; overflow: hidden; }
.stage img { width: 100%; height: 100%; object-fit: cover; }
.tint { position: absolute; inset: 0; background: var(--paint); mix-blend-mode: color; opacity: .75; }
.divider { position: absolute; top: 0; bottom: 0; width: 3px; background: var(--sun); }
.wipe { position: absolute; left: 0; bottom: 8px; width: 100%; margin: 0; accent-color: var(--sun); }
.pin { position: absolute; translate: -50% -50%; width: 32px; height: 32px; border: 0; border-radius: 50%; background: var(--sun); font-weight: 600; }
.callout { position: absolute; top: 12px; left: 12px; max-width: 260px; display: grid; padding: 12px; background: var(--card); color: var(--ink); }

.controls { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; margin: 18px 0; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chips button { padding: 6px 16px; border: 1px solid currentColor; border-radius: 99px; background: none; color: inherit; }
.chips .on { background: var(--ink); border-color: var(--ink); color: #fff; }
.swatches { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.swatches button { width: 34px; height: 34px; border-radius: 50%; border: 2px solid #fff; }
.swatches .on { outline: 3px solid var(--sun); outline-offset: 2px; }
.specs { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; margin: 0; border-top: 2px solid #fff; padding-top: 16px; }
.specs dd { font-size: 2rem; }

.section { padding: 72px 5vw; }
.row { display: grid; grid-template-columns: 220px 1fr auto auto; align-items: center; gap: 24px; margin-top: 14px; padding-right: 20px; background: var(--card); }
.row img { width: 100%; height: 140px; object-fit: cover; }
.row p { margin: 6px 0 0; color: var(--muted); }
.actions { display: flex; gap: 8px; }

.details { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 20px; padding-top: 0; }
.details figure { margin: 0; }
.details img { width: 100%; height: 340px; object-fit: cover; margin-bottom: 10px; }

.finance { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; padding: 72px 5vw; background: var(--sun); }
.finance label { display: block; margin-top: 20px; }
.finance input { display: block; width: 100%; accent-color: var(--ink); }
.figure { font-size: clamp(2.5rem, 6vw, 5rem); font-weight: 800; }

.tray { position: fixed; bottom: 16px; left: 50%; translate: -50%; display: flex; align-items: center; gap: 12px; width: max-content; max-width: 94vw; flex-wrap: wrap; padding: 12px 16px; background: var(--ink); color: #fff; }
.backdrop { position: fixed; inset: 0; z-index: 10; display: grid; place-items: center; padding: 16px; background: rgb(0 0 0 / .65); }
.modal { width: min(560px, 100%); max-height: 90vh; overflow: auto; padding: 28px; background: var(--card); }
.modal label { display: block; margin-bottom: 14px; }
.modal label input { display: block; width: 100%; padding: 10px; border: 1px solid var(--muted); }
.modal form .btn { margin-right: 10px; }
table { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
th, td { padding: 8px; text-align: left; border-bottom: 1px solid var(--bg); }

.info { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.info a:not(.btn) { text-decoration: underline; }
.info .btn { display: inline-block; }
.info iframe { width: 100%; height: 320px; border: 0; }

.nav a[aria-current] { color: var(--sun); }
.gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; }
.gallery img { width: 100%; height: 240px; object-fit: cover; }

.booking { max-width: 640px; margin: 0 auto; }
.booking label { display: block; margin-bottom: 14px; }
.booking input, .booking select { display: block; width: 100%; padding: 10px; font: inherit; border: 1px solid var(--muted); }

.cars { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.car { border: 0; padding: 0 0 14px; background: var(--card); color: var(--ink); text-align: left; }
.car img, .ph { display: block; width: 100%; height: 200px; object-fit: cover; background: #cbd5e1; margin-bottom: 8px; }
.car b, .car span { display: block; padding: 0 14px; }
.ph { display: grid; place-items: center; }
.banner { background: var(--ink); color: #fff; padding: 72px 5vw; }
.modal .ph, .modal > img { width: 100%; height: 240px; object-fit: cover; }

.banner { background: linear-gradient(120deg, var(--ink), color-mix(in srgb, var(--brand) 75%, black)); }
.banner h1 { max-width: 14ch; }
.banner.home { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 32px; }
.banner.home img, .banner.home .ph { width: 100%; height: 360px; object-fit: cover; border-bottom: 8px solid var(--sun); color: var(--ink); }
h2 { color: color-mix(in srgb, var(--brand) 80%, black); }
.finance h2 { color: var(--ink); }
.band { background: var(--brand); color: #fff; text-shadow: 0 1px 2px #0008; }
.band h2 { color: #fff; }
.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.tiles > * { background: var(--card); color: var(--ink); text-shadow: none; padding: 20px; border-top: 6px solid var(--brand); }
.car { border-bottom: 5px solid var(--brand); }
.car span { font-weight: 600; color: color-mix(in srgb, var(--brand) 80%, black); }
details { background: var(--card); padding: 14px 18px; margin-bottom: 8px; }
summary { cursor: pointer; font-weight: 600; }
.filters { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.filters input, .filters select { padding: 10px; font: inherit; }
.filters label input { display: block; }

.slide { opacity: 0; transition: translate .7s ease, opacity .7s ease, scale .25s, box-shadow .25s; }
.from-left { translate: -80px 0; }
.from-right { translate: 80px 0; }
.slide.in { opacity: 1; translate: 0 0; }
#top { overflow-x: clip; }

.car, .tiles > *, details, .btn, .nav a { transition: translate .7s ease, opacity .7s ease, scale .25s, box-shadow .25s, background-color .25s, color .25s; }
.car { overflow: hidden; }
.car img { transition: transform .4s; }
.car:hover, .car:focus-visible, .tiles > *:hover { scale: 1.04; box-shadow: 0 14px 30px #0004; }
.car:hover img { transform: scale(1.12); }
.tiles > a:hover, details:hover { background: var(--sun); color: var(--ink); }
.btn:hover { scale: 1.06; box-shadow: 0 6px 16px #0004; }
.nav nav a:not(.btn):hover { color: var(--sun); }

@media (max-width: 760px) {
  .banner.home { grid-template-columns: 1fr; }
  .info { grid-template-columns: 1fr; }
  .row { grid-template-columns: 1fr; padding: 0 0 16px; gap: 10px; }
  .row > :not(img) { padding: 0 16px; }
  .row img { height: 200px; }
  .details, .finance { grid-template-columns: 1fr; }
  .stage { aspect-ratio: 4 / 3; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .hero { transition: none; } }
`;

// Sample stock: change these to the cars you actually have
// name|year|price in millions|type|engine cc. Sample prices: change to your real stock.
const CARS = `Toyota Vitz|2014|22|Hatchback|1000
Toyota Passo|2014|20|Hatchback|1000
Toyota IST|2010|24|Hatchback|1500
Toyota Ractis|2012|25|Hatchback|1300
Toyota Raum|2008|19|Hatchback|1500
Toyota Spacio|2006|21|Hatchback|1500
Toyota Runx|2005|20|Hatchback|1500
Toyota Auris|2012|33|Hatchback|1500
Honda Fit|2013|27|Hatchback|1300
Nissan Note|2013|25|Hatchback|1200
Mazda Demio|2014|27|Hatchback|1300
Suzuki Swift|2013|26|Hatchback|1200
Volkswagen Golf|2013|40|Hatchback|1400
Toyota Premio|2012|38|Sedan|1500
Toyota Allion|2012|37|Sedan|1500
Toyota Corolla|2013|35|Sedan|1500
Toyota Mark X|2011|40|Sedan|2500
Toyota Crown|2010|45|Sedan|2500
Toyota Camry|2012|48|Sedan|2400
Toyota Belta|2009|23|Sedan|1300
Mazda Axela|2014|36|Sedan|1500
Subaru Legacy|2012|40|Sedan|2000
Mercedes-Benz C-Class|2012|60|Sedan|1800
BMW 3 Series|2012|58|Sedan|2000
Toyota Fielder|2013|34|Wagon|1500
Toyota Probox|2012|24|Wagon|1500
Toyota Succeed|2012|25|Wagon|1500
Subaru Outback|2012|50|Wagon|2500
Toyota Wish|2012|32|Van|1800
Toyota Noah|2014|39|Van|2000
Toyota Voxy|2014|40|Van|2000
Toyota Sienta|2013|29|Van|1500
Toyota Ipsum|2007|24|Van|2400
Toyota Alphard|2012|60|Van|2400
Toyota HiAce|2012|65|Van|2700
Nissan Serena|2013|36|Van|2000
Honda Stepwgn|2012|35|Van|2000
Toyota RAV4|2013|62|SUV|2000
Toyota Harrier|2014|75|SUV|2000
Toyota Kluger|2009|48|SUV|2400
Toyota Vanguard|2010|52|SUV|2400
Toyota Rush|2011|38|SUV|1500
Toyota Fortuner|2012|90|SUV|2700
Toyota Land Cruiser Prado|2012|120|SUV|2700
Toyota Land Cruiser|2010|160|SUV|4500
Nissan X-Trail|2013|50|SUV|2000
Nissan Dualis|2011|38|SUV|2000
Nissan Patrol|2010|110|SUV|3000
Honda CR-V|2012|55|SUV|2000
Mazda CX-5|2013|55|SUV|2000
Subaru Forester|2013|52|SUV|2000
Suzuki Escudo|2011|36|SUV|2000
Mitsubishi Outlander|2012|42|SUV|2000
Mitsubishi Pajero|2011|75|SUV|3000
Volkswagen Tiguan|2012|48|SUV|1400
Toyota Hilux|2012|85|Pickup|2500
Isuzu D-Max|2013|75|Pickup|2500
Ford Ranger|2013|80|Pickup|2200
Nissan Navara|2012|65|Pickup|2500
Mitsubishi Triton|2012|60|Pickup|2500`.split('\n').map((line) => {
  const [name, year, m, type, cc] = line.split('|');
  const price = m * 1000000;
  return { id: name, name, year, type, price, down: price * 0.3, engine: `${cc} cc`, condition: 'Foreign used', mileage: 'Check on viewing' };
});

const TYPES = ['Hatchback', 'Sedan', 'Wagon', 'Van', 'SUV', 'Pickup'];
const STEPS = [['Pick a car', 'Filter by type and price, then open a photo for details.'], ['See it in person', 'Book a viewing and test drive at a time that suits you.'], ['Check the papers', 'Confirm the logbook, number plate and tax status before paying.'], ['Pay and drive', 'Agree the price, sign a sale agreement and transfer ownership.']];
const CHECKS = [['Body', 'Look for uneven paint, rust and mismatched panel gaps.'], ['Engine', 'Start it cold and watch for smoke, leaks and odd noises.'], ['Drive', 'Test the brakes, steering and gear changes on a rough road.'], ['Papers', 'Match the chassis number to the logbook.']];
const FAQ = [['Can I pay in instalments?', 'Ask us which payment plans are available for the car you like.'], ['How much is the down payment?', 'This site estimates 30%. The actual amount depends on the seller or lender.'], ['Can I bring my mechanic?', 'Ask when you book, and we will arrange a suitable time.'], ['What should I bring to a test drive?', 'Your driving permit and national ID.']];

const Cards = ({ items }) => <div className="tiles">{items.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>;
const Faq = () => <section className="section"><h2>Common questions</h2>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>;
const Banner = ({ title, text }) => <section className="banner"><h1>{title}</h1><p>{text}</p></section>;

// Takes the two strongest colours from your logo and uses them across the site
function useLogoColours() {
  useEffect(() => {
    const logo = new Image();
    logo.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = 60;
      const g = c.getContext('2d');
      g.drawImage(logo, 0, 0, 60, 60);
      const d = g.getImageData(0, 0, 60, 60).data, found = {};
      for (let i = 0; i < d.length; i += 4) {
        const [r, gr, b, a] = d.slice(i, i + 4);
        if (a < 200 || Math.max(r, gr, b) - Math.min(r, gr, b) < 60) continue;
        const key = [r, gr, b].map((v) => Math.round(v / 85) * 85).join();
        found[key] = (found[key] || 0) + 1;
      }
      const [a, b] = Object.entries(found).sort((x, y) => y[1] - x[1]).map(([k]) => `rgb(${k})`);
      const root = document.documentElement.style;
      if (a) root.setProperty('--brand', a);
      if (b) root.setProperty('--sun', `color-mix(in srgb, ${b} 70%, white)`);
    };
    logo.src = LOGO;
  }, []);
}

const PAGES = [['home', 'Home'], ['cars', 'Cars'], ['gallery', 'Gallery'], ['finance', 'Financing'], ['about', 'About'], ['contact', 'Contact'], ['book', 'Book a test drive']];
const readPage = () => PAGES.find(([id]) => window.location.hash === `#/${id}`)?.[0] || 'home';

// Loads each model's main photo link from Wikipedia
function usePhotos() {
  const [photos, setPhotos] = useState({});
  useEffect(() => {
    CARS.forEach((c) => {
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(c.name.replaceAll(' ', '_'))}`)
        .then((r) => r.json())
        .then((d) => d.thumbnail && setPhotos((p) => ({ ...p, [c.id]: d.thumbnail.source.replace(/\/\d+px-/, '/500px-') })))
        .catch(() => {});
    });
  }, []);
  return photos;
}

// Slides cards in from the left and right as you scroll to them
function useSlideIn() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watcher = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); watcher.unobserve(e.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll('.cars > *, .tiles > *, .banner h1, .banner.home > :last-child, details').forEach((el, i) => {
      if (el.classList.contains('in')) return;
      el.classList.add('slide', i % 2 ? 'from-right' : 'from-left');
      watcher.observe(el);
    });
    return () => watcher.disconnect();
  });
}

export default function App() {
  const [page, setPage] = useState(readPage);
  const [sel, setSel] = useState(CARS[0]);
  const [open, setOpen] = useState(null);
  const [deposit, setDeposit] = useState(CARS[0].down);
  const [months, setMonths] = useState(36);
  const [apr, setApr] = useState(18);
  const photos = usePhotos();
  useLogoColours();
  useSlideIn();
  const [type, setType] = useState('All');
  const [search, setSearch] = useState('');
  const [max, setMax] = useState(160);

  useEffect(() => {
    const change = () => { setPage(readPage()); setOpen(null); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);

  const pick = (id) => { const c = CARS.find((x) => x.id === id); setSel(c); setDeposit(c.down); };
  const monthly = (price, paid, n) => ((price - paid) * (apr / 1200)) / (1 - (1 + apr / 1200) ** -n);
  const photo = (c) => photos[c.id]
    ? <img src={photos[c.id]} alt={c.name} loading="lazy" />
    : <div className="ph">{c.name}</div>;
  const grid = (list) => (
    <div className="cars">
      {list.map((c) => (
        <button key={c.id} className="car" onClick={() => setOpen(c)}>
          {photo(c)}
          <b>{c.name} {c.year}</b>
          <span>{ugx(c.price)}</span>
        </button>
      ))}
    </div>
  );
  const results = CARS.filter((c) => (type === 'All' || c.type === type) && c.price <= max * 1000000 && c.name.toLowerCase().includes(search.toLowerCase())).sort((a, b) => a.price - b.price);
  const select = (
    <label>Car
      <select value={sel.id} onChange={(e) => pick(e.target.value)}>
        {CARS.map((c) => <option key={c.id} value={c.id}>{c.name} {c.year}</option>)}
      </select>
    </label>
  );
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(wa(`Test drive: ${sel.name} ${sel.year}\nName: ${f.get('name')}\nContact: ${f.get('contact')}\nDate: ${f.get('date')}\nTime: ${f.get('time')}`), '_blank');
  };

  return (
    <div id="top">
      <style>{CSS}</style>
      <header className="nav">
        <a href="#/home" className="brand"><img src={LOGO} alt="" />Kijana Motors</a>
        <nav>
          {PAGES.map(([id, label]) => (
            <a key={id} href={`#/${id}`} className={id === 'book' ? 'btn solid' : ''} aria-current={page === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
      </header>

      {page === 'home' && (
        <>
          <section className="banner home">
            <div>
              <h1>Your next car, at a fair price</h1>
              <p>{CARS.length} popular models for Ugandan roads, from small city cars to pickups.</p>
              <a className="btn solid" href="#/cars">Browse cars</a> <a className="btn" href="#/book">Book a test drive</a>
            </div>
            {photo(CARS.find((c) => c.name === 'Toyota Harrier'))}
          </section>
          <section className="section">
            <h2>Shop by body type</h2>
            <div className="tiles">
              {TYPES.map((t) => (
                <a key={t} href="#/cars" onClick={() => setType(t)}><h3>{t}</h3><p>{CARS.filter((c) => c.type === t).length} models</p></a>
              ))}
            </div>
          </section>
          <section className="section"><h2>Easy on the pocket</h2>{grid([...CARS].sort((a, b) => a.price - b.price).slice(0, 8))}</section>
          <section className="section band"><h2>How buying works</h2><Cards items={STEPS} /></section>
          <section className="section"><h2>Family favourites</h2>{grid(CARS.filter((c) => c.type === 'SUV').slice(0, 4))}</section>
          <Faq />
        </>
      )}

      {page === 'cars' && (
        <>
          <Banner title="Cars for sale" text="Search, filter, then tap a photo for the full details." />
          <section className="section">
            <div className="filters">
              <input placeholder="Search model" aria-label="Search model" value={search} onChange={(e) => setSearch(e.target.value)} />
              <select aria-label="Body type" value={type} onChange={(e) => setType(e.target.value)}>
                {['All', ...TYPES].map((t) => <option key={t}>{t}</option>)}
              </select>
              <label>Up to {ugx(max * 1000000)}<input type="range" min="20" max="160" step="5" value={max} onChange={(e) => setMax(+e.target.value)} /></label>
            </div>
            <p>{results.length} cars, cheapest first</p>
            {results.length ? grid(results) : <p>No cars match. Raise the price limit or clear the search.</p>}
          </section>
        </>
      )}

      {page === 'gallery' && (
        <>
          <Banner title="Gallery" text="Browse by body type. Tap any photo for details." />
          {TYPES.map((t) => <section className="section" key={t}><h2>{t}</h2>{grid(CARS.filter((c) => c.type === t))}</section>)}
        </>
      )}

      {page === 'finance' && (
        <>
        <Banner title="Financing" text="Work out what a car will cost you each month." />
        <section className="finance">
          <div>
            <h2>Plan your payments</h2>
            {select}
            <label>Down payment <b>{ugx(deposit)}</b>
              <input type="range" min="0" max={sel.price} step="500000" value={deposit} onChange={(e) => setDeposit(+e.target.value)} />
            </label>
            <label>Loan term <b>{months} months</b>
              <input type="range" min="12" max="60" step="12" value={months} onChange={(e) => setMonths(+e.target.value)} />
            </label>
            <label>Interest rate <b>{apr}% a year</b>
              <input type="range" min="5" max="30" step="0.5" value={apr} onChange={(e) => setApr(+e.target.value)} />
            </label>
          </div>
          <div><div className="figure">{ugx(monthly(sel.price, deposit, months))}</div><p>per month (estimate)</p>
            <p>Loan amount: {ugx(sel.price - deposit)}<br />Total interest: {ugx(monthly(sel.price, deposit, months) * months - (sel.price - deposit))}<br />Total you pay: {ugx(deposit + monthly(sel.price, deposit, months) * months)}</p></div>
        </section>
        <section className="section"><h2>What lenders may ask for</h2><Cards items={[['Identity', 'National ID and passport photos.'], ['Income', 'Payslips or business records.'], ['Bank history', 'Recent bank or mobile money statements.'], ['Residence', 'Proof of where you live or work.']]} /></section>
        </>
      )}

      {page === 'about' && (
        <>
          <Banner title="About Kijana Motors" text="Tell buyers who you are, when you started and why they can trust you." />
          <section className="section"><h2>What to check before you buy</h2><Cards items={CHECKS} /></section>
          <section className="section band"><h2>How buying works</h2><Cards items={STEPS} /></section>
        </>
      )}

      {page === 'contact' && (
        <>
        <Banner title="Contact us" text="Call, chat, email or visit." />
        <section className="section info">
          <div>
            <h2>Visit or call us</h2>
            <p>{ADDRESS}<br />{HOURS}</p>
            <p><a href={`tel:+${PHONE}`}>{PHONE_SHOWN}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <a className="btn solid" href={wa('Hello Kijana Motors')} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
          <iframe title="Showroom map" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS + ', Uganda')}&output=embed`} />
        </section>
        <section className="section booking">
          <h2>Send a message</h2>
          <form onSubmit={(e) => { e.preventDefault(); window.open(wa(new FormData(e.currentTarget).get('msg')), '_blank'); }}>
            <label>Your message<input name="msg" required /></label>
            <button className="btn solid">Send on WhatsApp</button>
          </form>
        </section>
        <Faq />
        </>
      )}

      {page === 'book' && (
        <>
        <Banner title="Book a test drive" text="Choose a car and a time. Bring your driving permit." />
        <section className="section booking">
          <h2>Book a test drive</h2>
          {select}
          <form onSubmit={send}>
            <label>Full name<input name="name" required /></label>
            <label>Email or phone<input name="contact" required /></label>
            <label>Preferred date<input name="date" type="date" required /></label>
            <label>Preferred time<input name="time" type="time" required /></label>
            <button className="btn solid">Send on WhatsApp</button>
          </form>
        </section>
        <section className="section"><h2>On the day, check</h2><Cards items={CHECKS} /></section>
        </>
      )}

      <footer className="nav"><span>© {new Date().getFullYear()} Kijana Motors</span></footer>

      {open && (
        <div className="backdrop" onClick={() => setOpen(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            {photo(open)}
            <h2>{open.name}</h2>
            <table><tbody>
              {[['Price', ugx(open.price)], ['Down payment', ugx(open.down)], ['Monthly, 36 months', ugx(monthly(open.price, open.down, 36))], ['Model year', open.year], ['Condition', open.condition], ['Mileage', open.mileage], ['Engine', open.engine], ['Gearbox', 'Automatic']].map(([k, v]) => (
                <tr key={k}><th>{k}</th><td>{v}</td></tr>
              ))}
            </tbody></table>
            <a className="btn solid" href="#/book" onClick={() => pick(open.id)}>Book a test drive</a>{' '}
            <button className="btn" onClick={() => setOpen(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
