import crypto from 'node:crypto';

const COOKIE_NAME = 'duy_admin_session';
const SESSION_SECONDS = 12 * 60 * 60;

function sessionSecret() {
  const value = process.env.ADMIN_SESSION_SECRET || '';
  return value.length >= 32 ? value : null;
}

export function hasAdminAuthConfiguration() {
  return Boolean(sessionSecret());
}

function sign(payload) {
  const secret = sessionSecret();
  if (!secret) return null;
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

function readCookie(req, key) {
  const header = String(req.headers?.cookie || '');
  const entry = header.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${key}=`));
  return entry ? entry.substring(key.length + 1) : '';
}

export function verifyAdminRequest(req) {
  const raw = readCookie(req, COOKIE_NAME);
  if (!raw || !hasAdminAuthConfiguration()) return false;
  const parts = raw.split('.');
  if (parts.length !== 2) return false;
  const expected = sign(parts[0]);
  if (!expected || parts[1].length !== expected.length) return false;
  if (!crypto.timingSafeEqual(Buffer.from(parts[1]), Buffer.from(expected))) return false;
  try {
    const session = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    const now = Date.now();
    return session.user === 'admin' && Number.isFinite(session.exp) && session.exp > now && session.exp <= now + SESSION_SECONDS * 1000;
  } catch {
    return false;
  }
}

function secureFlag(req) {
  const proto = String(req.headers?.['x-forwarded-proto'] || '').split(',')[0];
  return proto === 'https' || req.socket?.encrypted === true ? '; Secure' : '';
}

export function issueAdminSession(req, res) {
  if (!hasAdminAuthConfiguration()) return false;
  const payload = Buffer.from(JSON.stringify({ user: 'admin', exp: Date.now() + SESSION_SECONDS * 1000 })).toString('base64url');
  const token = `${payload}.${sign(payload)}`;
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_SECONDS}${secureFlag(req)}`);
  res.setHeader('Cache-Control', 'no-store');
  return true;
}

export function clearAdminSession(req, res) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secureFlag(req)}`);
  res.setHeader('Cache-Control', 'no-store');
}
