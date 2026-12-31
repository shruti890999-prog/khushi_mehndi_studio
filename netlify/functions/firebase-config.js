// Netlify Function: GET /api/firebase-config (proxied via netlify.toml)
// Returns ONLY public Firebase Web App configuration from Netlify Environment Variables.
// NEVER put Firebase Admin SDK private keys, passwords, or service-role secrets here.

exports.handler = async function handler(event) {
  if (event.httpMethod && event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers: {
        'Allow': 'GET',
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      },
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  const config = {
    apiKey: (process.env.FIREBASE_API_KEY || '').trim(),
    authDomain: (process.env.FIREBASE_AUTH_DOMAIN || '').trim(),
    projectId: (process.env.FIREBASE_PROJECT_ID || '').trim(),
    storageBucket: (process.env.FIREBASE_STORAGE_BUCKET || '').trim(),
    messagingSenderId: (process.env.FIREBASE_MESSAGING_SENDER_ID || '').trim(),
    appId: (process.env.FIREBASE_APP_ID || '').trim()
  };

  const checks = [
    ['FIREBASE_API_KEY', !config.apiKey || config.apiKey === 'YOUR_API_KEY'],
    ['FIREBASE_AUTH_DOMAIN', !config.authDomain || config.authDomain.includes('YOUR_PROJECT_ID')],
    ['FIREBASE_PROJECT_ID', !config.projectId || config.projectId === 'YOUR_PROJECT_ID'],
    ['FIREBASE_STORAGE_BUCKET', !config.storageBucket || config.storageBucket.includes('YOUR_PROJECT_ID')],
    ['FIREBASE_MESSAGING_SENDER_ID', !config.messagingSenderId || config.messagingSenderId === 'YOUR_SENDER_ID'],
    ['FIREBASE_APP_ID', !config.appId || config.appId === 'YOUR_APP_ID']
  ];

  const missingKeys = checks.filter(([, isMissing]) => isMissing).map(([key]) => key);
  const configured = missingKeys.length === 0;

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    },
    body: JSON.stringify(
      configured
        ? { configured: true, config }
        : { configured: false, reason: 'missing_env_vars', missingKeys }
    )
  };
};
