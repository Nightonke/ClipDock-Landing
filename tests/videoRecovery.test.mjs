import test from 'node:test';
import assert from 'node:assert/strict';
import { canWarmNext, observeDemo } from '../src/lib/demoPlayback.mjs';
import { attachVideoRecovery } from '../src/lib/videoRecovery.mjs';

function fixture(initial = {}) {
  const tasks = new Map(); let id = 0;
  const timers = { setTimeout(fn) { tasks.set(++id, fn); return id; }, clearTimeout(id) { tasks.delete(id); } };
  const video = new EventTarget();
  Object.assign(video, { currentTime: 12, duration: 34.5, paused: false, error: null, loads: 0,
    getAttribute: () => '/demo.mp4', play() { this.paused = false; return Promise.resolve(); }, pause() { this.paused = true; },
    load() { this.loads++; this.currentTime = 0; this.error = null; },
    ...initial,
  });
  let state;
  const recovery = attachVideoRecovery(video, value => state = value, timers);
  const emit = name => video.dispatchEvent(new Event(name));
  const tick = () => { const entry = tasks.entries().next().value; assert.ok(entry); tasks.delete(entry[0]); entry[1](); };
  const error = () => { video.error = { code: 2 }; emit('error'); };
  return { video, recovery, emit, tick, error, tasks, state: () => state };
}

test('network failure reloads and restores the playhead; partial progress does not renew the retry budget', () => {
  const f = fixture(); f.emit('timeupdate');
  for (let n = 0; n < 3; n++) {
    const position = f.video.currentTime;
    f.error(); f.tick(); assert.equal(f.video.loads, n + 1);
    f.emit('loadedmetadata'); assert.equal(f.video.currentTime, position);
    f.video.currentTime += 1; f.emit('timeupdate'); assert.equal(f.state(), 'idle');
  }
  f.error(); assert.equal(f.state(), 'failed'); assert.equal(f.tasks.size, 0);
  f.recovery.retry(); assert.equal(f.video.loads, 4);
  f.emit('loadedmetadata'); assert.equal(f.video.currentTime, 15);
});

test('switching sources cancels queued retries and the previous playhead', () => {
  const f = fixture(); f.emit('timeupdate'); f.error(); f.recovery.reset();
  assert.equal(f.tasks.size, 0); assert.equal(f.state(), 'idle');
  f.video.currentTime = 0; f.error(); f.tick(); f.emit('loadedmetadata');
  assert.equal(f.video.currentTime, 0);
});

test('a request that never responds is bounded and exposes manual recovery', () => {
  const f = fixture(); f.emit('waiting');
  while (f.tasks.size) f.tick();
  assert.equal(f.video.loads, 3); assert.equal(f.state(), 'failed');
});

test('unsupported media and autoplay denial expose a button without an automatic request loop', async () => {
  const f = fixture(); f.video.error = { code: 4 }; f.emit('error');
  assert.equal(f.state(), 'failed'); assert.equal(f.tasks.size, 0);
  f.video.play = () => Promise.reject({ name: 'NotAllowedError' });
  f.recovery.retry(); await Promise.resolve();
  assert.equal(f.state(), 'failed'); assert.equal(f.tasks.size, 0);
});

test('only a continuous buffer to the end can warm the next clip on a fast connection', () => {
  const video = { duration: 12.4, currentTime: 1, buffered: { length: 1, start: () => 0, end: () => 12.4 } };
  assert.equal(canWarmNext(video), false);
  video.currentTime = 10;
  assert.equal(canWarmNext(video), true);
  assert.equal(canWarmNext(video, { saveData: true }), false);
  assert.equal(canWarmNext(video, { effectiveType: '3g' }), false);
  assert.equal(canWarmNext({ ...video, paused: true }), false);
  assert.equal(canWarmNext({ ...video, seeking: true }), false);
  video.buffered = { length: 2, start: i => [0, 12][i], end: i => [10.5, 12.4][i] };
  assert.equal(canWarmNext(video), false);
});

test('feature videos only request a poster nearby and a clip when visible, and pause in background', () => {
  const f = fixture();
  const observe = {};
  class Observer {
    constructor(callback, options) { observe[options?.rootMargin ? 'near' : 'visible'] = value => callback([{ isIntersecting: value }]); }
    observe() {}
    disconnect() {}
  }
  const doc = Object.assign(new EventTarget(), { defaultView: { IntersectionObserver: Observer }, hidden: false });
  Object.assign(f.video, {
    dataset: { src: '/demos/share-link.mp4', poster: '/assets/demos/share-link.jpg' },
    ownerDocument: doc, paused: true, hasAttribute(name) { return !!this[name]; }, getAttribute(name) { return this[name]; },
  });
  observeDemo(f.video, f.recovery);
  observe.visible(false);
  assert.equal(f.video.src, undefined);
  assert.equal(f.video.poster, undefined);
  observe.near(true);
  assert.equal(f.video.poster, f.video.dataset.poster);
  assert.equal(f.video.src, undefined);
  observe.visible(true);
  assert.equal(f.video.src, f.video.dataset.src);
  assert.equal(f.video.paused, false);
  f.emit('waiting');
  doc.hidden = true;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(f.video.paused, true);
  assert.equal(f.tasks.size, 0);
  doc.hidden = false;
  doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(f.video.paused, false);
  observe.visible(false);
  assert.equal(f.video.paused, true);
  assert.equal(f.video.loads, 0);
});

test('offscreen failures defer retries and scrolling does not exhaust the retry budget', () => {
  const f = fixture();
  f.recovery.suspend();
  f.error();
  assert.equal(f.tasks.size, 0);
  for (let i = 0; i < 4; i++) {
    f.recovery.resume();
    assert.equal(f.tasks.size, 1);
    f.recovery.suspend();
    assert.equal(f.tasks.size, 0);
  }
  f.recovery.resume();
  f.tick();
  assert.equal(f.video.loads, 1);
  assert.equal(f.video.paused, false);
});

test('a demo can switch to the local file once when the CDN fails before metadata', () => {
  const f = fixture();
  const local = '/demos/share-link.mp4';
  Object.assign(f.video, {
    src: 'https://assets.clipdock.video/releases/test/assets' + local,
    getAttribute(name) { return name === 'data-fallback-src' ? local : this.src; },
  });
  f.emit('timeupdate');
  f.video.error = { code: 4 };
  f.emit('error');
  f.tick();
  assert.equal(f.video.src, local);
  f.emit('loadedmetadata');
  assert.equal(f.video.currentTime, 12);
  f.video.error = { code: 4 };
  f.emit('error');
  assert.equal(f.state(), 'failed');
  assert.equal(f.tasks.size, 0);
});

test('a failed parser request is recovered even when the error predates initialization', () => {
  const f = fixture({
    error: { code: 4 }, paused: true, src: 'https://assets.clipdock.video/releases/test/assets/demos/share-link.mp4',
    getAttribute(name) { return name === 'data-fallback-src' ? '/demos/share-link.mp4' : this.src; },
  });
  f.tick();
  assert.equal(f.video.src, '/demos/share-link.mp4');
  assert.equal(f.video.paused, false);
  assert.equal(f.video.loads, 1);
});

test('the first demo switches from the site to the CDN on network failure without looping', () => {
  const cdn = 'https://assets.clipdock.video/releases/test/assets/demos/share-link.mp4';
  const f = fixture({
    src: '/demos/share-link.mp4',
    getAttribute(name) { return name === 'data-fallback-src' ? cdn : this.src; },
  });
  f.error();
  f.tick();
  assert.equal(f.video.src, cdn);
  assert.equal(f.video.paused, false);
  f.video.error = { code: 4 };
  f.emit('error');
  assert.equal(f.state(), 'failed');
  assert.equal(f.tasks.size, 0);
});
