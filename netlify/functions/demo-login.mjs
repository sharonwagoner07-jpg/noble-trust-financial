
import { createHash, timingSafeEqual } from 'node:crypto';

export const handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
  };

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ valid: false }),
    };
  }

  let body;

  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({ valid: false }),
    };
  }

  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');

  const expectedEmail = String(process.env.DEMO_EMAIL || '')
    .trim()
    .toLowerCase();

  const expectedPassword = String(process.env.DEMO_PASSWORD || '');
  const expectedHash = String(process.env.DEMO_PASSWORD_SHA256 || '');

  let passwordMatches = false;

  if (expectedPassword) {
    const supplied = Buffer.from(password);
    const expected = Buffer.from(expectedPassword);

    passwordMatches =
      supplied.length === expected.length &&
      timingSafeEqual(supplied, expected);

  } else if (expectedHash) {
    const suppliedHash = createHash('sha256')
      .update(password)
      .digest('hex');

    const supplied = Buffer.from(suppliedHash);
    const expected = Buffer.from(expectedHash);

    passwordMatches =
      supplied.length === expected.length &&
      timingSafeEqual(supplied, expected);
  }

  const valid =
    Boolean(expectedEmail) &&
    email === expectedEmail &&
    passwordMatches;

  // Safe diagnostics: never log passwords, email addresses, or hashes.
  console.log('Demo login diagnostics:', {
    hasDemoEmail: Boolean(expectedEmail),
    hasLegacyDemoPassword: Boolean(expectedPassword),
    hasPasswordHash: Boolean(expectedHash),
    emailMatches: Boolean(expectedEmail) && email === expectedEmail,
    passwordMatches,
    valid,
  });

  const userAgent = String(
    event.headers?.['user-agent'] ||
    event.headers?.['User-Agent'] ||
    ''
  );

  let device = 'Unknown device';

  if (/iPad/i.test(userAgent)) device = 'iPad';
  else if (/iPhone|iPod/i.test(userAgent)) device = 'iPhone';
  else if (/Android/i.test(userAgent)) {
    device = /Mobile/i.test(userAgent)
      ? 'Android phone'
      : 'Android tablet';
  }
  else if (/Windows/i.test(userAgent)) device = 'Windows computer';
  else if (/Macintosh|Mac OS/i.test(userAgent)) device = 'Mac computer';
  else if (/Linux/i.test(userAgent)) device = 'Linux computer';

  let browser = 'Unknown browser';

  if (/Edg\//i.test(userAgent)) browser = 'Microsoft Edge';
  else if (/Firefox\//i.test(userAgent)) browser = 'Firefox';
  else if (/Chrome\//i.test(userAgent)) browser = 'Google Chrome';
  else if (/Safari\//i.test(userAgent) && !/Chrome\//i.test(userAgent)) {
    browser = 'Safari';
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({
      valid,
      device: valid ? device : undefined,
      browser: valid ? browser : undefined,
    }),
  };
};
