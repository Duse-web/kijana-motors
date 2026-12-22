import { useState, useEffect } from 'react';

const LOGO_URL = '/Kijana%20Motors%20Sports%20Car%20Logo.png';

const PAINTS = [
  { name: 'Obsidian Black', hex: '#1e242c', tint: 'rgba(30, 36, 44, 0.35)', extra: 0 },
  { name: 'Glacier Silver', hex: '#cbd5e1', tint: 'rgba(148, 163, 184, 0.35)', extra: 3000000 },
  { name: 'Kijana Cobalt', hex: '#2563eb', tint: 'rgba(37, 99, 235, 0.42)', extra: 5500000 },
  { name: 'Crimson Track', hex: '#dc2626', tint: 'rgba(220, 38, 38, 0.42)', extra: 8000000 },
];

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1585503418537-88331351ad99?w=900&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

const CABIN_FALLBACK =
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&auto=format&fit=crop&q=80';

const VEHICLES = [
  {
    id: 'stratos-ev',
    name: 'Kijana Stratos EV',
    category: 'Electric',
    price: 203000000,
    power: '480 hp',
    zeroToHundred: '3.6 s',
    range: '580 km',
    tag: 'Zero Emissions',
    image:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=900&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    altImage: CABIN_FALLBACK,
    angles: [
      { label: 'Front 3/4', url: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=900&auto=format&fit=crop&q=80' },
      { label: 'Profile', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&auto=format&fit=crop&q=80' },
      { label: 'Cabin', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=80' },
      { label: 'Rear', url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&auto=format&fit=crop&q=80' },
    ],
    hotspots: [
      { id: 1, x: 26, y: 58, title: 'Matrix LEDs', desc: 'Adaptive high-beam optics with signature DRL strip.' },
      { id: 2, x: 54, y: 36, title: 'Panoramic Roof', desc: 'UV-tinted acoustic glass spanning front to rear.' },
      { id: 3, x: 74, y: 68, title: 'Aero Wheels', desc: '20-inch forged alloys tuned to cut drag by 6%.' },
    ],
  },
  {
    id: 'atlas-x',
    name: 'Kijana Atlas X',
    category: 'SUV',
    price: 231000000,
    power: '420 hp',
    zeroToHundred: '4.7 s',
    range: '640 km',
    tag: 'All-Wheel Drive',
    image:
      'https://images.unsplash.com/photo-1771396095734-5c79bd6672d5?w=900&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    altImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&auto=format&fit=crop&q=80',
    angles: [
      { label: 'Front 3/4', url: 'https://images.unsplash.com/photo-1771396095734-5c79bd6672d5?w=900&auto=format&fit=crop&q=80' },
      { label: 'Profile', url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=900&auto=format&fit=crop&q=80' },
      { label: 'Cabin', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=80' },
      { label: 'Rear', url: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900&auto=format&fit=crop&q=80' },
    ],
    hotspots: [
      { id: 1, x: 24, y: 52, title: 'Trail Optics', desc: 'High-clearance LED fog array for all-weather runs.' },
      { id: 2, x: 52, y: 34, title: 'Roof Rack Ready', desc: 'Integrated rails rated for touring cargo.' },
      { id: 3, x: 76, y: 66, title: 'Air Suspension', desc: 'Self-leveling dampers across rough tarmac.' },
    ],
  },
  {
    id: 'gt-viper',
    name: 'Kijana GT Coupe',
    category: 'Performance',
    price: 288000000,
    power: '610 hp',
    zeroToHundred: '3.1 s',
    range: '510 km',
    tag: 'Track Tuned',
    image:
      'https://images.unsplash.com/photo-1570761511122-dd6342842496?w=900&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    altImage: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&auto=format&fit=crop&q=80',
    angles: [
      { label: 'Front 3/4', url: 'https://images.unsplash.com/photo-1570761511122-dd6342842496?w=900&auto=format&fit=crop&q=80' },
      { label: 'Profile', url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&auto=format&fit=crop&q=80' },
      { label: 'Cabin', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=80' },
      { label: 'Rear', url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&auto=format&fit=crop&q=80' },
    ],
    hotspots: [
      { id: 1, x: 28, y: 60, title: 'Carbon Splitter', desc: 'Front downforce lip sculpted in wind tunnels.' },
      { id: 2, x: 56, y: 40, title: 'Bucket Cockpit', desc: 'Alcantara bolstered seats with head-up display.' },
      { id: 3, x: 75, y: 64, title: 'Ceramic Brakes', desc: '6-piston calipers with fade-free stopping.' },
    ],
  },
  {
    id: 'pulse-compact',
    name: 'Kijana Pulse City',
    category: 'Electric',
    price: 135000000,
    power: '295 hp',
    zeroToHundred: '5.4 s',
    range: '460 km',
    tag: 'City Optimized',
    image:
      'https://images.unsplash.com/photo-1709620435533-56483034bdd4?w=900&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    altImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&auto=format&fit=crop&q=80',
    angles: [
      { label: 'Front 3/4', url: 'https://images.unsplash.com/photo-1709620435533-56483034bdd4?w=900&auto=format&fit=crop&q=80' },
      { label: 'Profile', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=900&auto=format&fit=crop&q=80' },
      { label: 'Cabin', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=80' },
      { label: 'Rear', url: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=900&auto=format&fit=crop&q=80' },
    ],
    hotspots: [
      { id: 1, x: 28, y: 56, title: 'Compact Turning', desc: 'Tight 9.8 m turning circle built for town traffic.' },
      { id: 2, x: 54, y: 38, title: 'Fast Charge Port', desc: '10–80% replenishment in under 28 minutes.' },
      { id: 3, x: 72, y: 66, title: 'Regen Braking', desc: 'One-pedal urban driving maximizes range.' },
    ],
  },
];

const BENTO_TILES = [
  {
    title: 'Cabin Craft',
    sub: 'Minimalist acoustic interior with soft-touch stitched trim.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&auto=format&fit=crop&q=80',
    span: 'bento-wide',
  },
  {
    title: 'Charge & Range',
    sub: 'High-efficiency thermal management built for warm climates.',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&auto=format&fit=crop&q=80',
    span: '',
  },
  {
    title: 'Aero Silhouette',
    sub: 'Flush door handles and sculpted body lines reduce wind noise.',
    image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&auto=format&fit=crop&q=80',
    span: '',
  },
];

const CATEGORIES = ['All', 'Electric', 'SUV', 'Performance'];

const formatUgx = (amount) =>
  `UGX ${Math.round(amount).toLocaleString('en-UG')}`;

export default function App() {
  const [selectedCar, setSelectedCar] = useState(VEHICLES[0]);
  const [selectedPaint, setSelectedPaint] = useState(PAINTS[2]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  // Visual feature states
  const [angleIndex, setAngleIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [splitPos, setSplitPos] = useState(52);
  const [showHotspots, setShowHotspots] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);

  // Payment estimator state
  const [downPayment, setDownPayment] = useState(37000000);
  const [termMonths, setTermMonths] = useState(60);

  // Test drive modal state
  const [showBooking, setShowBooking] = useState(false);
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectVehicle = (car) => {
    setSelectedCar(car);
    setAngleIndex(0);
    setActiveHotspot(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredVehicles =
    activeCategory === 'All'
      ? VEHICLES
      : VEHICLES.filter((v) => v.category === activeCategory);

  const totalPrice = selectedCar.price + selectedPaint.extra;
  const principal = Math.max(0, totalPrice - downPayment);
  const monthlyRate = 0.065 / 12;
  const monthlyPayment =
    principal === 0
      ? 0
      : (principal * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -termMonths));

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const comparedCars = VEHICLES.filter((v) => compareIds.includes(v.id));
  const currentAngle = selectedCar.angles[angleIndex] || selectedCar.angles[0];

  const handleBooking = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    e.currentTarget.style.setProperty('--px', `${x}px`);
    e.currentTarget.style.setProperty('--py', `${y}px`);
  };

  const resetCardMove = (e) => {
    e.currentTarget.style.setProperty('--px', '0px');
    e.currentTarget.style.setProperty('--py', '0px');
  };

  return (
    <div className="app" id="top">
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

      <header className="nav">
        <a href="#top" className="brand brand-hero-link" aria-label="Kijana Motors Home">
          <span className="brand-logo-frame">
            <img
              src={LOGO_URL}
              alt="Kijana Motors sports car logo"
              className="brand-logo"
            />
          </span>
          <span className="brand-copy">
            <strong>KIJANA MOTORS</strong>
            <small>Jinja Showroom</small>
          </span>
        </a>
        <nav className="nav-links">
          <a href="#showroom">Showroom</a>
          <a href="#gallery">Craft</a>
          <a href="#finance">Financing</a>
          <button
            className="btn btn-primary"
            onClick={() => {
              setBooked(false);
              setShowBooking(true);
            }}
          >
            Book Test Drive
          </button>
        </nav>
      </header>

      {/* Hero / Live Finish Customizer */}
      <section className="hero">
        <div>
          <div className="hero-logo-banner">
            <div className="hero-logo-frame">
              <img
                src={LOGO_URL}
                alt="Kijana Motors official crest"
                className="hero-logo-img"
              />
            </div>
            <div>
              <div className="hero-logo-title">Kijana Motors Official Crest</div>
              <div className="hero-logo-sub">Hover to inspect emblem · UGX Lineup</div>
            </div>
          </div>

          <span className="eyebrow">2027 Lineup Now Open</span>
          <h1>Built for the Future of Mobility.</h1>
          <p className="hero-sub">
            Scrub across studio angles, compare stock vs. custom finishes with
            the live wipe slider, and inspect key specs right on the vehicle.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a
              href="#showroom"
              className="btn btn-primary"
              style={{ textDecoration: 'none' }}
            >
              Explore Lineup
            </a>
            <button
              className="btn"
              onClick={() => {
                setBooked(false);
                setShowBooking(true);
              }}
            >
              Reserve {selectedCar.name}
            </button>
          </div>
        </div>

        <div
          className="showcase-card"
          style={{
            '--car-tint': selectedPaint.tint,
            '--ambient': selectedPaint.hex,
          }}
        >
          <div className="showcase-top">
            <span className="showcase-badge">{selectedCar.tag}</span>
            <button
              className="mini-toggle"
              onClick={() => {
                setShowHotspots((prev) => !prev);
                setActiveHotspot(null);
              }}
            >
              {showHotspots ? 'Hide Pins' : 'Show Pins'}
            </button>
          </div>

          <div className="showcase-img-wrap">
            <img
              src={currentAngle.url}
              alt={`${selectedCar.name} ${currentAngle.label}`}
              className="showcase-img"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
            />

            <div
              className="wipe-overlay"
              style={{
                clipPath: `inset(0 0 0 ${splitPos}%)`,
              }}
            >
              <img
                src={currentAngle.url}
                alt=""
                className="showcase-img"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
              <div className="wipe-tint" />
            </div>

            <span className="wipe-label left">Stock</span>
            <span className="wipe-label right">{selectedPaint.name}</span>

            <div
              className="wipe-divider"
              style={{ left: `${splitPos}%` }}
            >
              <span className="wipe-knob">↔</span>
            </div>

            <input
              type="range"
              min="5"
              max="95"
              value={splitPos}
              onChange={(e) => setSplitPos(Number(e.target.value))}
              className="wipe-range"
              aria-label="Compare stock finish and selected paint"
            />

            {showHotspots &&
              angleIndex === 0 &&
              selectedCar.hotspots.map((spot) => (
                <div
                  key={spot.id}
                  className="hotspot-wrap"
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                >
                  <button
                    className={`hotspot-pin ${
                      activeHotspot?.id === spot.id ? 'active' : ''
                    }`}
                    onClick={() =>
                      setActiveHotspot(
                        activeHotspot?.id === spot.id ? null : spot
                      )
                    }
                    aria-label={spot.title}
                  >
                    {spot.id}
                  </button>
                </div>
              ))}

            {showHotspots && activeHotspot && (
              <div className="hotspot-callout">
                <strong>{activeHotspot.title}</strong>
                <span>{activeHotspot.desc}</span>
              </div>
            )}
          </div>

          <div className="turntable-bar">
            <div className="angle-pills">
              {selectedCar.angles.map((ang, idx) => (
                <button
                  key={ang.label}
                  className={`angle-pill ${angleIndex === idx ? 'active' : ''}`}
                  onClick={() => {
                    setAngleIndex(idx);
                    if (idx !== 0) setActiveHotspot(null);
                  }}
                >
                  {ang.label}
                </button>
              ))}
            </div>
            <input
              type="range"
              min="0"
              max={selectedCar.angles.length - 1}
              step="1"
              value={angleIndex}
              onChange={(e) => {
                const next = Number(e.target.value);
                setAngleIndex(next);
                if (next !== 0) setActiveHotspot(null);
              }}
              className="turntable-slider"
              aria-label="Scrub camera angle"
            />
          </div>

          <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>
            {selectedCar.name}
          </div>
          <div
            style={{
              fontSize: '0.82rem',
              color: 'var(--muted)',
              marginBottom: 14,
            }}
          >
            {selectedPaint.name} (
            {selectedPaint.extra === 0
              ? 'Included'
              : `+${formatUgx(selectedPaint.extra)}`}
            )
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
            Select Exterior Finish
          </div>
          <div className="swatches">
            {PAINTS.map((paint) => (
              <button
                key={paint.name}
                className={`swatch ${
                  selectedPaint.name === paint.name ? 'active' : ''
                }`}
                style={{ backgroundColor: paint.hex }}
                title={paint.name}
                onClick={() => setSelectedPaint(paint)}
              />
            ))}
          </div>

          <div className="stat-row">
            <div className="stat">
              <strong>{selectedCar.power}</strong>
              <span>Output</span>
            </div>
            <div className="stat">
              <strong>{selectedCar.zeroToHundred}</strong>
              <span>0–100 km/h</span>
            </div>
            <div className="stat">
              <strong>{formatUgx(totalPrice)}</strong>
              <span>Configured</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Showroom */}
      <section className="section" id="showroom">
        <div className="section-header">
          <div>
            <span className="eyebrow">Kijana Fleet</span>
            <h2 style={{ margin: '6px 0 0' }}>Explore the Lineup</h2>
          </div>
          <div className="filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid">
          {filteredVehicles.map((car) => {
            const isComparing = compareIds.includes(car.id);
            return (
              <article
                className="card"
                key={car.id}
                onMouseMove={handleCardMove}
                onMouseLeave={resetCardMove}
              >
                <div>
                  <div className="card-img-wrap">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="card-img primary"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <img
                      src={car.altImage}
                      alt=""
                      className="card-img secondary"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                  </div>
                  <span className="eyebrow">{car.category}</span>
                  <h3>{car.name}</h3>
                  <div className="card-meta">
                    {car.power} · {car.zeroToHundred} · {car.range}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      marginBottom: 10,
                    }}
                  >
                    {formatUgx(car.price)}
                  </div>
                  <div className="card-actions">
                    <button
                      className="btn"
                      onClick={() => selectVehicle(car)}
                    >
                      Configure
                    </button>
                    <button
                      className={`btn ${isComparing ? 'btn-primary' : ''}`}
                      onClick={() => toggleCompare(car.id)}
                    >
                      {isComparing ? 'Selected' : 'Compare'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Editorial Bento Strip */}
      <section className="section" id="gallery">
        <div className="section-header">
          <div>
            <span className="eyebrow">Design & Craft</span>
            <h2 style={{ margin: '6px 0 0' }}>Inside the Showroom</h2>
          </div>
        </div>

        <div className="bento-grid">
          {BENTO_TILES.map((tile) => (
            <figure className={`bento-card ${tile.span}`} key={tile.title}>
              <img src={tile.image} alt={tile.title} loading="lazy" />
              <figcaption>
                <strong>{tile.title}</strong>
                <span>{tile.sub}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Payment Estimator */}
      <section className="section" id="finance">
        <div className="section-header">
          <div>
            <span className="eyebrow">Finance Tool</span>
            <h2 style={{ margin: '6px 0 0' }}>Estimate Your Monthly Payment</h2>
          </div>
        </div>

        <div className="estimator">
          <div>
            <p style={{ marginTop: 0, color: 'var(--muted)' }}>
              Currently estimating for <strong>{selectedCar.name}</strong> in{' '}
              <strong>{selectedPaint.name}</strong>.
            </p>
            <div className="slider-group">
              <label>
                <span>Down Payment</span>
                <strong>{formatUgx(downPayment)}</strong>
              </label>
              <input
                type="range"
                min="0"
                max={Math.min(150000000, totalPrice)}
                step="1000000"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <label>
                <span>Loan Term</span>
                <strong>{termMonths} months</strong>
              </label>
              <input
                type="range"
                min="24"
                max="84"
                step="12"
                value={termMonths}
                onChange={(e) => setTermMonths(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="payment-box">
            <span className="eyebrow">Estimated Monthly</span>
            <div className="payment-figure">
              {formatUgx(monthlyPayment)}/mo
            </div>
            <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
              Based on an illustrative 6.5% APR after {formatUgx(downPayment)}{' '}
              down.
            </span>
          </div>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Kijana Motors. All rights reserved.
      </footer>

      {/* Floating Compare Bar */}
      {compareIds.length > 0 && (
        <div className="compare-bar">
          <span>{compareIds.length}/2 selected to compare</span>
          {compareIds.length === 2 && (
            <button
              className="btn btn-primary"
              onClick={() => setShowCompare(true)}
            >
              View Comparison
            </button>
          )}
          <button className="btn" onClick={() => setCompareIds([])}>
            Clear
          </button>
        </div>
      )}

      {/* Comparison Modal */}
      {showCompare && comparedCars.length === 2 && (
        <div className="modal-backdrop" onClick={() => setShowCompare(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginTop: 0 }}>Side-by-Side Comparison</h2>
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Spec</th>
                  <th>{comparedCars[0].name}</th>
                  <th>{comparedCars[1].name}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Starting Price</td>
                  <td>{formatUgx(comparedCars[0].price)}</td>
                  <td>{formatUgx(comparedCars[1].price)}</td>
                </tr>
                <tr>
                  <td>Power Output</td>
                  <td>{comparedCars[0].power}</td>
                  <td>{comparedCars[1].power}</td>
                </tr>
                <tr>
                  <td>0–100 km/h</td>
                  <td>{comparedCars[0].zeroToHundred}</td>
                  <td>{comparedCars[1].zeroToHundred}</td>
                </tr>
                <tr>
                  <td>Range / Tank</td>
                  <td>{comparedCars[0].range}</td>
                  <td>{comparedCars[1].range}</td>
                </tr>
              </tbody>
            </table>
            <button
              className="btn btn-primary"
              onClick={() => setShowCompare(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Test Drive Modal */}
      {showBooking && (
        <div className="modal-backdrop" onClick={() => setShowBooking(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginTop: 0 }}>Book a Test Drive</h2>
            {booked ? (
              <div>
                <p>
                  Your test drive request for the{' '}
                  <strong>{selectedCar.name}</strong> has been received. A
                  Kijana Motors specialist will reach out shortly.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => setShowBooking(false)}
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking}>
                <div className="form-field">
                  <label>Vehicle</label>
                  <input value={selectedCar.name} readOnly />
                </div>
                <div className="form-field">
                  <label>Full Name</label>
                  <input required placeholder="Enter your name" />
                </div>
                <div className="form-field">
                  <label>Email or Phone</label>
                  <input required placeholder="name@example.com" />
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                  <button type="submit" className="btn btn-primary">
                    Confirm Request
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setShowBooking(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
