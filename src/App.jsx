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

const thumb = (id) => `https://encrypted-tbn0.gstatic.com/images?q=tbn:${id}&s=10`;
const PHOTOS = [
  'ANd9GcT0ZfVQWPOiCwysvUvu5E2l7LLj6_8LRleHeeZEWGprfQ',
  'ANd9GcTzJfzgd5q_kieVZmW8hId28JE2CB4tAaAvh82BY9O6fw',
  'ANd9GcQ_6Vzv4ClPfKmdvSVtBesKmz-Z6Si4UgoGhOYL7BPCzA',
  'ANd9GcQJON6PGKuqMin1t6CJJlsgQ04NUhCgujroLKu_b_eVxA',
].map(thumb);

const PAINTS = [
  { name: 'Obsidian Black', hex: '#1e242c', extra: 0 },
  { name: 'Glacier Silver', hex: '#94a3b8', extra: 3000000 },
  { name: 'Kijana Cobalt', hex: '#1d4ed8', extra: 5500000 },
  { name: 'Crimson Track', hex: '#c81e1e', extra: 8000000 },
];

const car = (id, name, category, price, power, sprint, range, tag, shots, pins) => ({
  id, name, category, price, power, sprint, range, tag,
  angles: ['Front', 'Side', 'Cabin', 'Rear'].map((label, i) => ({ label, url: img(shots[i]) })),
  pins: pins.map(([x, y, title, desc]) => ({ x, y, title, desc })),
});

const CARS = [
  car('stratos', 'Kijana Stratos EV', 'Electric', 203000000, '480 hp', '3.6 s', '580 km', 'Zero emissions',
    ['1565043666747-69f6646db940', PROFILE, CABIN, REAR],
    [[26, 58, 'Matrix LEDs', 'Adaptive high beams with a signature daytime strip.'], [54, 36, 'Panoramic roof', 'UV-tinted acoustic glass from front to rear.'], [74, 68, 'Aero wheels', '20-inch forged alloys that cut drag by 6%.']]),
  car('atlas', 'Kijana Atlas X', 'SUV', 231000000, '420 hp', '4.7 s', '640 km', 'All-wheel drive',
    ['1771396095734-5c79bd6672d5', '1549399542-7e3f8b79c341', CABIN, '1519641471654-76ce0107ad1b'],
    [[24, 52, 'Trail optics', 'High-clearance LED fog lights for all weather.'], [52, 34, 'Roof rails', 'Built-in rails rated for touring cargo.'], [76, 66, 'Air suspension', 'Self-levelling dampers for rough tarmac.']]),
  car('gt', 'Kijana GT Coupe', 'Performance', 288000000, '610 hp', '3.1 s', '510 km', 'Track tuned',
    ['1570761511122-dd6342842496', '1544636331-e26879cd4d9b', CABIN, REAR],
    [[28, 60, 'Carbon splitter', 'Front downforce lip shaped in wind tunnels.'], [56, 40, 'Bucket cockpit', 'Alcantara seats with a head-up display.'], [75, 64, 'Ceramic brakes', '6-piston calipers that resist fade.']]),
  car('pulse', 'Kijana Pulse City', 'Electric', 135000000, '295 hp', '5.4 s', '460 km', 'City optimized',
    ['1709620435533-56483034bdd4', PROFILE, CABIN, REAR],
    [[28, 56, 'Tight turning', '9.8 m turning circle for town traffic.'], [54, 38, 'Fast charge', '10–80% in under 28 minutes.'], [72, 66, 'Regen braking', 'One-pedal driving stretches your range.']]),
];
CARS.forEach((c, i) => { c.angles[0].url = PHOTOS[i]; });

const DETAILS = [
  ['Cabin craft', 'Quiet, minimal interior with soft stitched trim.', CABIN],
  ['Charge and range', 'Thermal management built for warm climates.', '1593941707882-a5bba14938c7'],
  ['Aero silhouette', 'Flush handles and sculpted lines cut wind noise.', REAR],
];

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

const PAGES = [['home', 'Home'], ['cars', 'Cars'], ['gallery', 'Gallery'], ['finance', 'Financing'], ['about', 'About'], ['contact', 'Contact'], ['book', 'Book a test drive']];
const readPage = () => PAGES.find(([id]) => window.location.hash === `#/${id}`)?.[0] || 'home';

const GALLERY = ['Pw2NiCIkG_I', 'SKJeNB4yG7E', 'YYnQnJgwWG8', 'v-gu4tJkTJk', 'QPUugq0ZfmY']
  .map((id) => `https://unsplash.com/photos/${id}/download?w=1200`)
  .concat(PHOTOS, [PROFILE, CABIN, REAR, '1544636331-e26879cd4d9b', '1549399542-7e3f8b79c341', '1519641471654-76ce0107ad1b', '1593941707882-a5bba14938c7'].map(img));

export default function App() {
  const [page, setPage] = useState(readPage);
  useEffect(() => {
    const change = () => { setPage(readPage()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  const [sel, setSel] = useState(CARS[0]);
  const [paint, setPaint] = useState(PAINTS[2]);
  const [angle, setAngle] = useState(0);
  const [pin, setPin] = useState(null);
  const [showPins, setShowPins] = useState(true);
  const [split, setSplit] = useState(50);
  const [cat, setCat] = useState('All');
  const [compare, setCompare] = useState([]);
  const [modal, setModal] = useState(null); // 'compare' | 'booked'
  const [down, setDown] = useState(37000000);
  const [months, setMonths] = useState(60);
  const [apr, setApr] = useState(18);

  const total = sel.price + paint.extra;
  const rate = apr / 100 / 12;
  const monthly = ((total - down) * rate) / (1 - (1 + rate) ** -months);
  const shot = sel.angles[angle];
  const picked = CARS.filter((c) => compare.includes(c.id));

  const choose = (c) => {
    setSel(c); setAngle(0); setPin(null);
    window.location.hash = '#/home';
  };
  const toggle = (id) => setCompare((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-2));

  return (
    <div id="top" style={{ '--paint': paint.hex }}>
      <style>{CSS}</style>
      <header className="nav">
        <a href="#/home" className="brand"><img src={LOGO} alt="" />Kijana Motors</a>
        <nav>
          {PAGES.slice(0, -1).map(([id, label]) => (
            <a key={id} href={`#/${id}`} aria-current={page === id ? 'page' : undefined}>{label}</a>
          ))}
          <a className="btn solid" href="#/book">Book a test drive</a>
        </nav>
      </header>

      {page === 'home' && (
      <section className="hero">
        <div className="hero-head">
          <h1>{sel.name}</h1>
          <p>{sel.tag}. From {ugx(sel.price)}.</p>
        </div>

        <div className="stage">
          <img src={shot.url} alt={`${sel.name}, ${shot.label} view`} referrerPolicy="no-referrer" onError={onError} />
          <div className="tint" style={{ clipPath: `inset(0 0 0 ${split}%)` }} />
          <div className="divider" style={{ left: `${split}%` }} />
          <input className="wipe" type="range" min="0" max="100" value={split}
            onChange={(e) => setSplit(+e.target.value)} aria-label="Compare stock and selected paint" />
          {showPins && angle === 0 && sel.pins.map((p) => (
            <button key={p.title} className="pin" style={{ left: `${p.x}%`, top: `${p.y}%` }}
              aria-label={p.title} onClick={() => setPin(pin === p ? null : p)}>+</button>
          ))}
          {showPins && angle === 0 && pin && <div className="callout"><b>{pin.title}</b>{pin.desc}</div>}
        </div>

        <div className="controls">
          <div className="chips">
            {sel.angles.map((a, i) => (
              <button key={a.label} className={i === angle ? 'on' : ''} onClick={() => { setAngle(i); setPin(null); }}>{a.label}</button>
            ))}
            <button onClick={() => setShowPins(!showPins)}>{showPins ? 'Hide pins' : 'Show pins'}</button>
          </div>
          <div className="swatches">
            {PAINTS.map((p) => (
              <button key={p.name} title={p.name} aria-label={p.name} className={p === paint ? 'on' : ''}
                style={{ background: p.hex }} onClick={() => setPaint(p)} />
            ))}
            <span>{paint.name}{paint.extra ? `, +${ugx(paint.extra)}` : ', included'}</span>
          </div>
        </div>

        <dl className="specs">
          {[['Power', sel.power], ['0–100 km/h', sel.sprint], ['Range', sel.range], ['Your price', ugx(total)]].map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>
      )}

      {page === 'cars' && (
      <section className="section" id="lineup">
        <h2>Choose your car</h2>
        <div className="chips">
          {['All', 'Electric', 'SUV', 'Performance'].map((c) => (
            <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        {CARS.filter((c) => cat === 'All' || c.category === cat).map((c) => (
          <article className="row" key={c.id}>
            <img src={c.angles[0].url} alt={c.name} loading="lazy" referrerPolicy="no-referrer" onError={onError} />
            <div>
              <h3>{c.name}</h3>
              <p>{c.category}, {c.power}, {c.range} range</p>
            </div>
            <strong>{ugx(c.price)}</strong>
            <div className="actions">
              <button className="btn solid" onClick={() => choose(c)}>Configure</button>
              <button className="btn" aria-pressed={compare.includes(c.id)} onClick={() => toggle(c.id)}>
                {compare.includes(c.id) ? 'Selected' : 'Compare'}
              </button>
            </div>
          </article>
        ))}
      </section>
      )}

      {page === 'home' && (
      <section className="section details" id="details">
        {DETAILS.map(([title, text, id]) => (
          <figure key={title}>
            <img src={img(id)} alt={title} loading="lazy" referrerPolicy="no-referrer" onError={onError} />
            <figcaption><h3>{title}</h3>{text}</figcaption>
          </figure>
        ))}
      </section>
      )}

      {page === 'home' && (
        <section className="finance">
          <div><h2>Find your next car</h2><p>Compare all four models, or work out your monthly payment.</p></div>
          <div className="actions">
            <a className="btn" href="#/cars">See all cars</a>
            <a className="btn" href="#/finance">Plan payments</a>
          </div>
        </section>
      )}

      {page === 'gallery' && (
        <section className="section">
          <h2>Gallery</h2>
          <div className="gallery">
            {GALLERY.map((src, i) => <img key={src} src={src} alt={`Car photo ${i + 1}`} loading="lazy" referrerPolicy="no-referrer" onError={(e) => e.currentTarget.remove()} />)}
          </div>
        </section>
      )}

      {page === 'book' && (
        <section className="section booking">
          <label>Car
            <select value={sel.id} onChange={(e) => { setSel(CARS.find((c) => c.id === e.target.value)); setAngle(0); setPin(null); }}>
              {CARS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <form onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                window.open(wa(`Test drive request: ${sel.name}\nName: ${f.get('name')}\nContact: ${f.get('contact')}\nDate: ${f.get('date')}\nTime: ${f.get('time')}`), '_blank');
                setModal('booked');
              }}>
                <h2>Test drive the {sel.name}</h2>
                <label>Full name<input name="name" required /></label>
                <label>Email or phone<input name="contact" required /></label>
                <label>Preferred date<input name="date" type="date" required /></label>
                <label>Preferred time<input name="time" type="time" required /></label>
                <button className="btn solid">Send on WhatsApp</button>
              </form>
        </section>
      )}

      {page === 'finance' && (
      <section className="finance" id="finance">
        <div>
          <h2>Plan your payments</h2>
          <p>{sel.name} in {paint.name}</p>
          <label>Down payment <b>{ugx(down)}</b>
            <input type="range" min="0" max="135000000" step="1000000" value={down} onChange={(e) => setDown(+e.target.value)} />
          </label>
          <label>Loan term <b>{months} months</b>
            <input type="range" min="24" max="84" step="12" value={months} onChange={(e) => setMonths(+e.target.value)} />
          </label>
          <label>Interest rate <b>{apr}% a year</b>
            <input type="range" min="5" max="30" step="0.5" value={apr} onChange={(e) => setApr(+e.target.value)} />
          </label>
        </div>
        <div>
          <div className="figure">{ugx(monthly)}</div>
          <p>per month. This is an estimate, so confirm the rate with your lender.</p>
        </div>
      </section>
      )}

      {page === 'about' && (
      <section className="section info" id="about">
        <div>
          <h2>About Kijana Motors</h2>
          <p>Tell buyers who you are, when you started and why they can trust you.</p>
        </div>
        <div>
          <h2>Before you buy</h2>
          {['Cars in stock and delivery time', 'Warranty', 'Servicing and spare parts', 'Electric car charging'].map((q) => (
            <p key={q}><a href={wa(`Hello, I have a question about: ${q}`)} target="_blank" rel="noreferrer">Ask us about: {q.toLowerCase()}</a></p>
          ))}
        </div>
      </section>
      )}

      {page === 'contact' && (
      <section className="section info" id="contact">
        <div>
          <h2>Visit or call us</h2>
          <p>{ADDRESS}<br />{HOURS}</p>
          <p><a href={`tel:+${PHONE}`}>{PHONE_SHOWN}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <a className="btn solid" href={wa('Hello Kijana Motors')} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
        <iframe title="Showroom map" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS + ', Uganda')}&output=embed`} />
      </section>
      )}

      <footer className="nav">
        <span className="brand"><img src={LOGO} alt="" />Kijana Motors</span>
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>

      {compare.length > 0 && !modal && (
        <div className="tray">
          {compare.length} of 2 selected
          {compare.length === 2 && <button className="btn solid" onClick={() => setModal('compare')}>View comparison</button>}
          <button className="btn" onClick={() => setCompare([])}>Clear</button>
        </div>
      )}

      {modal && (
        <div className="backdrop" onClick={() => setModal(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            {modal === 'compare' && (
              <>
                <h2>Comparison</h2>
                <table><tbody>
                  {[['Model', 'name'], ['Price', 'price'], ['Power', 'power'], ['0–100 km/h', 'sprint'], ['Range', 'range']].map(([label, key]) => (
                    <tr key={key}><th>{label}</th>{picked.map((c) => <td key={c.id}>{key === 'price' ? ugx(c.price) : c[key]}</td>)}</tr>
                  ))}
                </tbody></table>
              </>
            )}
            {modal === 'booked' && <p>WhatsApp should now be open with your request for the {sel.name}. Press send there to finish.</p>}
            <button className="btn" onClick={() => setModal(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
