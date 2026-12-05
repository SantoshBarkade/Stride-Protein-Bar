'use strict';

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_HITS = 8;
const RATE_MAX_KEYS = 1000;
const MAX_BODY_BYTES = 8192;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"']+@[^\s@<>()[\]\\,;:"']+\.[a-zA-Z]{2,24}$/;
const ALLOWED_KINDS = new Set(['dibs', 'wholesale', 'newsletter']);
const ALLOWED_VOLS = new Set(['10-24 Boxes', '25-99 Boxes', '100+ Boxes']);

const ipHits = new Map();

function sanitize(value, maxLen) {
  let out = '';
  const raw = String(value ?? '');
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    if (code >= 32 && code !== 127) out += raw[i];
  }
  return out.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim().slice(0, 64);
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function isLocalHost(host) {
  return /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(String(host || ''));
}

function matchesOriginPattern(originUrl, pattern) {
  const clean = pattern.trim().replace(/\/+$/, '');
  if (!clean) return false;
  let parsedPat;
  try {
    const wildcardReady = clean.replace('*', '__WILD__');
    parsedPat = new URL(wildcardReady);
  } catch {
    return false;
  }
  if (parsedPat.protocol !== originUrl.protocol) return false;
  if ((parsedPat.port || '') !== (originUrl.port || '')) return false;
  const hostPat = parsedPat.hostname.toLowerCase();
  if (!hostPat.includes('__wild__')) {
    return originUrl.hostname.toLowerCase() === hostPat;
  }
  const esc = hostPat.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/__wild__/g, '[a-z0-9-]+');
  return new RegExp(`^${esc}$`, 'i').test(originUrl.hostname);
}

function isOriginAllowed(req) {
  const rawOrigin = req.headers.origin;
  if (typeof rawOrigin !== 'string' || !rawOrigin.trim()) return false;
  let originUrl;
  try {
    originUrl = new URL(rawOrigin.trim());
  } catch {
    return false;
  }
  if (originUrl.protocol !== 'https:' && originUrl.protocol !== 'http:') return false;
  if (originUrl.pathname !== '/' || originUrl.search || originUrl.hash) return false;

  const normalizedOrigin = originUrl.origin.toLowerCase();
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
  if (isLocalHost(rawHost) && originUrl.protocol === 'http:' && originUrl.host.toLowerCase() === rawHost) {
    return true;
  }

  for (const envKey of ['VERCEL_URL', 'VERCEL_BRANCH_URL', 'VERCEL_PROJECT_PRODUCTION_URL']) {
    const hostVal = String(process.env[envKey] || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    if (hostVal && normalizedOrigin === `https://${hostVal}`) return true;
  }

  const allowedList = String(process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (allowedList.length > 0) {
    return allowedList.some((pat) => matchesOriginPattern(originUrl, pat));
  }

  const rawProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
  const reqProto = rawProto === 'http' || rawProto === 'https' ? rawProto : (isLocalHost(rawHost) ? 'http' : 'https');
  return Boolean(rawHost) && normalizedOrigin === `${reqProto}://${rawHost}`;
}

function checkRateLimit(ip, now) {
  if (ipHits.size > RATE_MAX_KEYS) {
    for (const [key, tsList] of ipHits) {
      const fresh = tsList.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length) ipHits.set(key, fresh);
      else ipHits.delete(key);
    }
  }
  const prev = (ipHits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_HITS) {
    ipHits.set(ip, prev);
    const oldest = prev[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    return { limited: true, retryAfterSec };
  }
  prev.push(now);
  ipHits.set(ip, prev);
  return { limited: false, retryAfterSec: 0 };
}

function sendJson(res, status, payload, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return { ok: true, data: req.body };
  }
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) return { ok: false, status: 413, error: 'Payload too large.' };
    try { return { ok: true, data: JSON.parse(req.body) }; } catch { return { ok: false, status: 400, error: 'Invalid JSON payload.' }; }
  }
  return new Promise((resolve) => {
    const chunks = [];
    let total = 0;
    let done = false;
    req.on('data', (chunk) => {
      if (done) return;
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        done = true;
        resolve({ ok: false, status: 413, error: 'Payload too large.' });
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (done) return;
      done = true;
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        const parsed = text ? JSON.parse(text) : {};
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          resolve({ ok: false, status: 400, error: 'Invalid JSON object.' });
          return;
        }
        resolve({ ok: true, data: parsed });
      } catch {
        resolve({ ok: false, status: 400, error: 'Invalid JSON payload.' });
      }
    });
    req.on('error', () => {
      if (done) return;
      done = true;
      resolve({ ok: false, status: 400, error: 'Unable to read request body.' });
    });
  });
}

function parseWebhookUrl(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const u = new URL(trimmed);
    const isLocalHttp = u.protocol === 'http:' && (u.hostname === '127.0.0.1' || u.hostname === 'localhost');
    if (u.protocol !== 'https:' && !isLocalHttp) return null;
    return u.toString();
  } catch {
    return null;
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed.' }, { Allow: 'POST' });
  }

  if (!isOriginAllowed(req)) {
    return sendJson(res, 403, { ok: false, error: 'Origin not allowed.' });
  }

  const now = Date.now();
  const limit = checkRateLimit(getClientIp(req), now);
  if (limit.limited) {
    return sendJson(
      res,
      429,
      { ok: false, error: 'Too many requests. Please wait a minute and try again.' },
      { 'Retry-After': String(limit.retryAfterSec) }
    );
  }

  const bodyRes = await readJsonBody(req);
  if (!bodyRes.ok) {
    return sendJson(res, bodyRes.status, { ok: false, error: bodyRes.error });
  }
  const body = bodyRes.data;

  const hp = sanitize(body.hp_website, 100);
  if (hp) {
    return sendJson(res, 400, { ok: false, error: 'Unable to process submission.' });
  }

  const kind = sanitize(body.kind, 24);
  if (!ALLOWED_KINDS.has(kind)) {
    return sendJson(res, 400, { ok: false, error: 'Invalid submission type.' });
  }

  const email = sanitize(body.email, 120);
  if (email.length < 5 || !EMAIL_RE.test(email)) {
    return sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
  }

  const fields = {
    source: 'stride-storefront',
    kind,
    email,
    submittedAt: new Date(now).toISOString(),
  };

  if (kind === 'wholesale') {
    const biz = sanitize(body.biz, 80);
    const vol = sanitize(body.vol, 32);
    if (biz.length < 2) {
      return sendJson(res, 400, { ok: false, error: 'Please enter your business name.' });
    }
    if (!ALLOWED_VOLS.has(vol)) {
      return sendJson(res, 400, { ok: false, error: 'Please select a valid box volume.' });
    }
    fields.biz = biz;
    fields.vol = vol;
  }

  const webhookUrl = parseWebhookUrl(process.env.LEAD_WEBHOOK_URL);
  if (!webhookUrl) {
    return sendJson(res, 503, {
      ok: false,
      error: 'Signup is temporarily unavailable. Please try again later.',
    });
  }

  const summaryLabel = kind === 'wholesale' ? 'Wholesale' : kind === 'dibs' ? 'First Dibs' : 'Newsletter';
  const summaryText = kind === 'wholesale'
    ? `[STRIDE ${summaryLabel}] ${fields.biz} (${fields.vol}) — ${email}`
    : `[STRIDE ${summaryLabel}] ${email}`;
  const webhookPayload = {
    text: summaryText,
    content: summaryText,
    ...fields,
  };

  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': 'STRIDE-Lead-Relay/1.0' },
      body: JSON.stringify(webhookPayload),
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok) {
      return sendJson(res, 502, {
        ok: false,
        error: 'Signup is temporarily unavailable. Please try again later.',
      });
    }
    return sendJson(res, 200, { ok: true });
  } catch {
    return sendJson(res, 502, {
      ok: false,
      error: 'Signup is temporarily unavailable. Please try again later.',
    });
  }
};
