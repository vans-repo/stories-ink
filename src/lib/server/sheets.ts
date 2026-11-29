import { createSign } from 'node:crypto';
import { env } from './env';

/** Appends one row to a tab of the enquiry-log Google Sheet via a service account. */
export async function appendRow(tab: string, row: (string | number)[]): Promise<boolean> {
  const { sheetId, googleEmail, googleKey } = env;
  if (!sheetId || !googleEmail || !googleKey) {
    console.warn('[sheets] Google Sheet not configured: row not logged');
    return false;
  }
  try {
    const token = await accessToken(googleEmail, googleKey);
    const range = encodeURIComponent(`${tab}!A1`);
    const res = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ values: [row] }),
      },
    );
    if (!res.ok) console.error('[sheets] append failed', res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error('[sheets] request failed', err);
    return false;
  }
}

const b64url = (s: string | Buffer) => Buffer.from(s).toString('base64url');

async function accessToken(email: string, key: string): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = b64url(
    JSON.stringify({
      iss: email,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  );
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${claims}`);
  const jwt = `${header}.${claims}.${b64url(signer.sign(key))}`;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  });
  const data = (await res.json()) as { access_token?: string; error?: string };
  if (!data.access_token) throw new Error(`token exchange failed: ${data.error ?? res.status}`);
  return data.access_token;
}
