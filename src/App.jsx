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

:root { --ink: #101820; --bg: #e9edf0; --card: #fff; --muted: #52606d; --sun: #ffc400; }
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

@media (max-width: 760px) {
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
const car = (id, wiki, name, year, price, condition, mileage, engine) => ({ id, wiki, name, year, price, condition, mileage, engine, down: price * 0.3 });
const CARS = [
  car('vitz', 'Toyota_Vitz', 'Toyota Vitz', 2014, 22000000, 'Foreign used', '78,000 km', '1000 cc petrol'),
  car('wish', 'Toyota_Wish', 'Toyota Wish', 2012, 32000000, 'Foreign used', '96,000 km', '1800 cc petrol'),
  car('axio', 'Toyota_Corolla_Axio', 'Toyota Axio', 2016, 35000000, 'Foreign used', '82,000 km', '1500 cc petrol'),
  car('premio', 'Toyota_Premio', 'Toyota Premio', 2012, 38000000, 'Foreign used', '90,000 km', '1500 cc petrol'),
  car('noah', 'Toyota_Noah', 'Toyota Noah', 2014, 39000000, 'Locally used', '120,000 km', '2000 cc petrol'),
  car('forester', 'Subaru_Forester', 'Subaru Forester', 2013, 52000000, 'Foreign used', '88,000 km', '2000 cc petrol'),
  car('rav4', 'Toyota_RAV4', 'Toyota RAV4', 2013, 62000000, 'Foreign used', '92,000 km', '2000 cc petrol'),
  car('harrier', 'Toyota_Harrier', 'Toyota Harrier', 2014, 75000000, 'Foreign used', '85,000 km', '2000 cc petrol'),
];

const PAGES = [['home', 'Home'], ['cars', 'Cars'], ['gallery', 'Gallery'], ['finance', 'Financing'], ['about', 'About'], ['contact', 'Contact'], ['book', 'Book a test drive']];
const readPage = () => PAGES.find(([id]) => window.location.hash === `#/${id}`)?.[0] || 'home';

// Loads each model's main photo link from Wikipedia
function usePhotos() {
  const [photos, setPhotos] = useState({});
  useEffect(() => {
    CARS.forEach((c) => {
      fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${c.wiki}`)
        .then((r) => r.json())
        .then((d) => d.thumbnail && setPhotos((p) => ({ ...p, [c.id]: d.originalimage?.source || d.thumbnail.source })))
        .catch(() => {});
    });
  }, []);
  return photos;
}

export default function App() {
  const [page, setPage] = useState(readPage);
  const [sel, setSel] = useState(CARS[0]);
  const [open, setOpen] = useState(null);
  const [deposit, setDeposit] = useState(CARS[0].down);
  const [months, setMonths] = useState(36);
  const [apr, setApr] = useState(18);
  const photos = usePhotos();

  useEffect(() => {
    const change = () => { setPage(readPage()); setOpen(null); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);

  const pick = (id) => { const c = CARS.find((x) => x.id === id); setSel(c); setDeposit(c.down); };
  const monthly = (price, paid, n) => ((price - paid) * (apr / 1200)) / (1 - (1 + apr / 1200) ** -n);
  const photo = (c) => photos[c.id]
    ? <img src={photos[c.id]} alt={c.name} />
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
          <section className="banner">
            <h1>Your next car, at a fair price</h1>
            <p>Popular used cars for Ugandan roads.</p>
            <a className="btn solid" href="#/cars">See all cars</a>
          </section>
          <section className="section"><h2>Most affordable</h2>{grid(CARS.slice(0, 4))}</section>
        </>
      )}

      {page === 'cars' && (
        <section className="section"><h2>Cars for sale</h2><p>Tap a car to see its details.</p>{grid(CARS)}</section>
      )}

      {page === 'gallery' && (
        <section className="section"><h2>Gallery</h2><div className="gallery">{CARS.map((c) => <div key={c.id}>{photo(c)}</div>)}</div></section>
      )}

      {page === 'finance' && (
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
          <div><div className="figure">{ugx(monthly(sel.price, deposit, months))}</div><p>per month (estimate)</p></div>
        </section>
      )}

      {page === 'about' && (
        <section className="section"><h2>About Kijana Motors</h2><p>Tell buyers who you are, when you started and why they can trust you.</p></section>
      )}

      {page === 'contact' && (
        <section className="section info">
          <div>
            <h2>Visit or call us</h2>
            <p>{ADDRESS}<br />{HOURS}</p>
            <p><a href={`tel:+${PHONE}`}>{PHONE_SHOWN}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <a className="btn solid" href={wa('Hello Kijana Motors')} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
          <iframe title="Showroom map" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS + ', Uganda')}&output=embed`} />
        </section>
      )}

      {page === 'book' && (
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
