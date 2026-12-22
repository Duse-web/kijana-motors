import { useState } from 'react';

const LOGO_URL = '/Kijana%20Motors%20Sports%20Car%20Logo.png';

const PAINTS = [
  { name: 'Obsidian Black', hex: '#1e242c', tint: '#4b556355', extra: 0 },
  { name: 'Glacier Silver', hex: '#cbd5e1', tint: '#94a3b855', extra: 3000000 },
  { name: 'Kijana Cobalt', hex: '#2563eb', tint: '#2563eb66', extra: 5500000 },
  { name: 'Crimson Track', hex: '#dc2626', tint: '#dc262666', extra: 8000000 },
];

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1585503418537-88331351ad99?w=900&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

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

  // Payment estimator state
  const [downPayment, setDownPayment] = useState(37000000);
  const [termMonths, setTermMonths] = useState(60);

  // Test drive modal state
  const [showBooking, setShowBooking] = useState(false);
  const [booked, setBooked] = useState(false);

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

  const handleBooking = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <div className="app">
      <header className="nav">
        <div className="brand">
          <img
            src={LOGO_URL}
            alt="Kijana Motors logo"
            className="brand-logo"
          />
          <span>KIJANA MOTORS</span>
        </div>
        <nav className="nav-links">
          <a href="#showroom">Showroom</a>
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
          <span className="eyebrow">2027 Lineup Now Open</span>
          <h1>Built for the Future of Mobility.</h1>
          <p className="hero-sub">
            Customize your Kijana finish live, compare technical specs
            side-by-side, and estimate your monthly payment before visiting a
            showroom.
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
          style={{ '--car-tint': selectedPaint.tint }}
        >
          <span className="showcase-badge">{selectedCar.tag}</span>

          <div className="showcase-img-wrap">
            <img
              src={selectedCar.image}
              alt={selectedCar.name}
              className="showcase-img"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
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
              <article className="card" key={car.id}>
                <div>
                  <div className="card-img-wrap">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="card-img"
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
                      onClick={() => {
                        setSelectedCar(car);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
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
