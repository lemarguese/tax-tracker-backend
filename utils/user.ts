import bcrypt from 'bcrypt';

export const SALT_ROUNDS = 12;
export const SESSION_TTL_SECONDS = 60 * 60 * 24; // 1 days

 export const AUTH_COOKIE_NAME = 'amtul-tax-session';

// Use with res.cookie(AUTH_COOKIE_NAME, token, AUTH_COOKIE_OPTIONS)
export const AUTH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: SESSION_TTL_SECONDS * 1000, // express expects ms
};

// Used to keep login timing similar whether or not the email exists
export const DUMMY_HASH = bcrypt.hashSync('dummy-password', SALT_ROUNDS);

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
