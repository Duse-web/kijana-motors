import { useState } from 'react';
import './App.css';

const LOGO = '/Kijana%20Motors%20Sports%20Car%20Logo.png';
const img = (id) => `https://images.unsplash.com/photo-${id}?w=1200&auto=format&fit=crop&q=80`;
const FALLBACK = img('1585503418537-88331351ad99');
const onError = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; };
const PROFILE = '1552519507-da3b142c6e3d', CABIN = '1503376780353-7e6692767b70', REAR = '1542362567-b07e54358753';
const ugx = (n) => `UGX ${Math.round(n).toLocaleString('en-UG')}`;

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

const DETAILS = [
  ['Cabin craft', 'Quiet, minimal interior with soft stitched trim.', CABIN],
  ['Charge and range', 'Thermal management built for warm climates.', '1593941707882-a5bba14938c7'],
  ['Aero silhouette', 'Flush handles and sculpted lines cut wind noise.', REAR],
];

export default function App() {
  const [sel, setSel] = useState(CARS[0]);
  const [paint, setPaint] = useState(PAINTS[2]);
  const [angle, setAngle] = useState(0);
  const [pin, setPin] = useState(null);
  const [showPins, setShowPins] = useState(true);
  const [split, setSplit] = useState(50);
  const [cat, setCat] = useState('All');
  const [compare, setCompare] = useState([]);
  const [modal, setModal] = useState(null); // 'compare' | 'book' | 'booked'
  const [down, setDown] = useState(37000000);
  const [months, setMonths] = useState(60);

  const total = sel.price + paint.extra;
  const rate = 0.065 / 12;
  const monthly = ((total - down) * rate) / (1 - (1 + rate) ** -months);
  const shot = sel.angles[angle];
  const picked = CARS.filter((c) => compare.includes(c.id));

  const choose = (c) => {
    setSel(c); setAngle(0); setPin(null);
    document.getElementById('top').scrollIntoView({ behavior: 'smooth' });
  };
  const toggle = (id) => setCompare((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id].slice(-2));

  return (
    <div id="top" style={{ '--paint': paint.hex }}>
      <header className="nav">
        <a href="#top" className="brand"><img src={LOGO} alt="" />Kijana Motors</a>
        <nav>
          <a href="#lineup">Cars</a>
          <a href="#details">Design</a>
          <a href="#finance">Financing</a>
          <button className="btn solid" onClick={() => setModal('book')}>Book a test drive</button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-head">
          <h1>{sel.name}</h1>
          <p>{sel.tag}. From {ugx(sel.price)}.</p>
        </div>

        <div className="stage">
          <img src={shot.url} alt={`${sel.name}, ${shot.label} view`} onError={onError} />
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

      <section className="section" id="lineup">
        <h2>Choose your car</h2>
        <div className="chips">
          {['All', 'Electric', 'SUV', 'Performance'].map((c) => (
            <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        {CARS.filter((c) => cat === 'All' || c.category === cat).map((c) => (
          <article className="row" key={c.id}>
            <img src={c.angles[0].url} alt={c.name} loading="lazy" onError={onError} />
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

      <section className="section details" id="details">
        {DETAILS.map(([title, text, id]) => (
          <figure key={title}>
            <img src={img(id)} alt={title} loading="lazy" onError={onError} />
            <figcaption><h3>{title}</h3>{text}</figcaption>
          </figure>
        ))}
      </section>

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
        </div>
        <div>
          <div className="figure">{ugx(monthly)}</div>
          <p>per month, at an illustrative 6.5% APR</p>
        </div>
      </section>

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
            {modal === 'book' && (
              <form onSubmit={(e) => { e.preventDefault(); setModal('booked'); }}>
                <h2>Test drive the {sel.name}</h2>
                <label>Full name<input required /></label>
                <label>Email or phone<input required /></label>
                <button className="btn solid">Request test drive</button>
              </form>
            )}
            {modal === 'booked' && <p>Test drive requested for the {sel.name}. A Kijana Motors specialist will contact you.</p>}
            <button className="btn" onClick={() => setModal(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
