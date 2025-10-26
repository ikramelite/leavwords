const DEFAULT_SECRET = 'dev-insecure-secret';
let cachedSecret;

function getJwtSecret() {
  if (cachedSecret) {
    return cachedSecret;
  }

  const envSecret = process.env.JWT_SECRET;
  if (envSecret && envSecret.trim()) {
    cachedSecret = envSecret;
  } else {
    cachedSecret = DEFAULT_SECRET;
    // eslint-disable-next-line no-console
    console.warn(
      'Warning: JWT_SECRET is not set. Using an insecure development fallback. Set JWT_SECRET in your environment for production.',
    );
  }

  return cachedSecret;
}

function assertJwtSecretOrCrash() {
  const isProd = (process.env.NODE_ENV || '').toLowerCase() === 'production';
  const envSecret = process.env.JWT_SECRET;
  if (isProd && (!envSecret || !envSecret.trim())) {
    throw new Error('JWT_SECRET must be set in production');
  }
}

module.exports = { getJwtSecret, DEFAULT_SECRET, assertJwtSecretOrCrash };

