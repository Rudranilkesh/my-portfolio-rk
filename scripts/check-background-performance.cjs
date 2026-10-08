// Deterministic rendering-budget and lifecycle checks. Run: node scripts/check-background-performance.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const root = path.resolve(__dirname, '..');
const esbuild = createRequire(path.join(root, 'artifacts/api-server/package.json'))('esbuild');
const source = fs.readFileSync(path.join(root, 'artifacts/portfolio/src/components/LetterGlitch.tsx'), 'utf8');
const code = esbuild.transformSync(source, { loader: 'tsx', format: 'cjs', jsx: 'automatic' }).code;

function run({ reduced = false, coarse = false, dpr = 3 } = {}) {
  let time = 0, nextId = 0, draws = 0, refCount = 0;
  const frames = new Map(), timers = new Map(), events = new Map(), effects = [];
  const media = new Map();
  const add = (type, callback) => events.set(type, callback);
  const remove = type => events.delete(type);
  const context = { clearRect() {}, fillText() { draws++; }, setTransform() {} };
  const bounds = { width: 1920, height: 1080 };
  const canvas = { style: {}, parentElement: { getBoundingClientRect: () => bounds }, getContext: () => context };
  const document = { hidden: false, addEventListener: add, removeEventListener: remove };
  const window = {
    devicePixelRatio: dpr, addEventListener: add, removeEventListener: remove,
    matchMedia(query) {
      const value = { matches: query.includes('reduced') ? reduced : coarse, addEventListener: (_, fn) => media.set(query, fn), removeEventListener: () => media.delete(query) };
      return value;
    },
  };
  const react = { useRef: value => ({ current: refCount++ === 0 ? canvas : value }), useEffect: fn => effects.push(fn) };
  const sandbox = {
    module: { exports: {} },
    exports: {}, require: name => name === 'react' ? react : { jsx: () => null, jsxs: () => null },
    window, document, performance: { now: () => time },
    requestAnimationFrame: fn => { frames.set(++nextId, fn); return nextId; },
    cancelAnimationFrame: id => frames.delete(id),
    setTimeout: (fn, delay) => { timers.set(++nextId, { fn, at: time + delay }); return nextId; },
    clearTimeout: id => timers.delete(id),
    ResizeObserver: class { observe() {} disconnect() {} },
  };
  vm.runInNewContext(code, sandbox);
  sandbox.module.exports.default({ glitchSpeed: 15, smooth: true });
  const cleanup = effects[0]();
  const step = () => {
    time += 1000 / 60;
    for (const [id, timer] of [...timers]) if (timer.at <= time) { timers.delete(id); timer.fn(); }
    const pending = [...frames]; frames.clear();
    for (const [, fn] of pending) fn(time);
  };
  const initialDraws = draws;
  for (let i = 0; i < 120; i++) step();
  const animatedDraws = draws - initialDraws;
  assert.ok(canvas.width <= bounds.width * (coarse ? 1 : 1.25), 'Canvas resolution must stay capped');
  if (reduced) assert.equal(animatedDraws, 0, 'Reduced-motion background must remain static');
  else {
    assert.ok(animatedDraws < initialDraws * 5, 'Two-second animation must stay below the tile repaint budget');
    events.get('scroll')();
    const beforeScroll = draws;
    for (let i = 0; i < 6; i++) step();
    assert.equal(draws, beforeScroll, 'Scrolling must suspend decorative repainting');
    for (let i = 0; i < 20; i++) step();
    assert.ok(draws > beforeScroll, 'Background must resume after scrolling');
    document.hidden = true;
    events.get('visibilitychange')();
    const beforeHidden = draws;
    for (let i = 0; i < 120; i++) step();
    assert.equal(draws, beforeHidden, 'Hidden tabs must not repaint');
    document.hidden = false;
    events.get('visibilitychange')();
    for (let i = 0; i < 30; i++) step();
    assert.ok(draws > beforeHidden, 'Visible tabs must resume');
  }
  cleanup();
  assert.equal(frames.size, 0, 'Unmount must cancel animation frames');
  assert.equal(timers.size, 0, 'Unmount must cancel pending timers');
  assert.equal(events.size, 0, 'Unmount must detach listeners');
  console.log(JSON.stringify({ reduced, coarse, initialDraws, animatedDraws, backingWidth: canvas.width }));
}
run(); run({ coarse: true }); run({ reduced: true });
