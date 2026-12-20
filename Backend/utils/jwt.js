// Minimal HS256 JSON Web Token helper using only Node's built-in crypto.
// (Replaces the "jsonwebtoken" package, which crashes on Node 25/26.)
const crypto = require('crypto');

const b64url = (input) => Buffer.from(input).toString('base64url');
const hmac = (data, secret) => crypto.createHmac('sha256', secret).update(data).digest('base64url');

// expiresInSeconds: number of seconds until the token expires
exports.sign = (payload, secret, expiresInSeconds = 3600) => {
  if (!secret) throw new Error('JWT secret is missing');
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = b64url(JSON.stringify({ ...payload, iat: now, exp: now + expiresInSeconds }));
  return `${header}.${body}.${hmac(`${header}.${body}`, secret)}`;
};

// Returns the payload if the token is valid and not expired, otherwise throws.
exports.verify = (token, secret) => {
  const [header, body, signature] = String(token).split('.');
  if (!header || !body || !signature) throw new Error('Malformed token');
  const expected = Buffer.from(hmac(`${header}.${body}`, secret));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) throw new Error('Invalid signature');
  const payload = JSON.parse(Buffer.from(body, 'base64url').toString());
  if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) throw new Error('Token expired');
  return payload;
};
