@import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;600&family=Barlow+Condensed:wght@600;800&display=swap');

:root { --ink: #101820; --bg: #e9edf0; --card: #fff; --muted: #52606d; --sun: #ffc400; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.5 Barlow, system-ui, sans-serif; }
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

@media (max-width: 760px) {
  .row { grid-template-columns: 1fr; padding: 0 0 16px; gap: 10px; }
  .row > :not(img) { padding: 0 16px; }
  .row img { height: 200px; }
  .details, .finance { grid-template-columns: 1fr; }
  .stage { aspect-ratio: 4 / 3; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .hero { transition: none; } }
