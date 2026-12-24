'use strict';
const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const FRONTEND = path.join(__dirname, '..', 'frontend');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '10kb' }));
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  });
  next();
});

/* ---------- tiny JSON "database" ---------- */
let queue = Promise.resolve();
function locked(fn) {
  const run = queue.then(fn);
  queue = run.catch(() => {});
  return run;
}
async function readJson(name, fallback) {
  try {
    return JSON.parse(await fs.readFile(path.join(DATA_DIR, name), 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return fallback;
    throw err;
  }
}
async function writeJson(name, value) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, name);
  const tmp = file + '.tmp';
  await fs.writeFile(tmp, JSON.stringify(value, null, 2));
  await fs.rename(tmp, file);
}

/* ---------- helpers ---------- */
const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const isEmail = e => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

const hits = new Map();
function limit(req, res, next) {
  const now = Date.now();
  const recent = (hits.get(req.ip) || []).filter(t => now - t < 10 * 60 * 1000);
  if (recent.length >= 10) {
    return res.status(429).json({ error: 'Too many requests. Please try again in a few minutes.' });
  }
  recent.push(now);
  hits.set(req.ip, recent);
  next();
}
setInterval(() => hits.clear(), 60 * 60 * 1000).unref();

function admin(req, res, next) {
  if (!ADMIN_KEY || req.get('x-admin-key') !== ADMIN_KEY) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  next();
}

/* ---------- API ---------- */
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.get('/api/faq', async (req, res, next) => {
  try {
    res.json(await readJson('faq.json', []));
  } catch (err) { next(err); }
});

app.post('/api/newsletter', limit, async (req, res, next) => {
  try {
    const email = clean(req.body && req.body.email, 254).toLowerCase();
    if (!isEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
    const already = await locked(async () => {
      const list = await readJson('subscribers.json', []);
      if (list.some(s => s.email === email)) return true;
      list.push({ email, at: new Date().toISOString() });
      await writeJson('subscribers.json', list);
      return false;
    });
    res.json({ ok: true, message: already ? 'You are already subscribed. Thank you!' : 'You are in! Watch your inbox for Codllers news.' });
  } catch (err) { next(err); }
});

app.post('/api/contact', limit, async (req, res, next) => {
  try {
    const b = req.body || {};
    const name = clean(b.name, 80);
    const email = clean(b.email, 254).toLowerCase();
    const message = clean(b.message, 2000);
    if (!name) return res.status(400).json({ error: 'Please tell us your name.' });
    if (!isEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
    if (message.length < 5) return res.status(400).json({ error: 'Your message is a little short.' });
    await locked(async () => {
      const list = await readJson('messages.json', []);
      list.push({ name, email, message, at: new Date().toISOString() });
      await writeJson('messages.json', list);
    });
    res.json({ ok: true, message: 'Thanks! Your message has been sent. We will reply soon.' });
  } catch (err) { next(err); }
});

app.get('/api/admin/subscribers', admin, async (req, res, next) => {
  try { res.json(await readJson('subscribers.json', [])); } catch (err) { next(err); }
});
app.get('/api/admin/messages', admin, async (req, res, next) => {
  try { res.json(await readJson('messages.json', [])); } catch (err) { next(err); }
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

/* ---------- frontend ---------- */
app.use(express.static(FRONTEND));
app.use((req, res) => res.redirect('/'));

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid request.' });
  res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

app.listen(PORT, () => console.log(`Codllers running at http://localhost:${PORT}`));
