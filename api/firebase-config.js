// Vercel Serverless Function: GET /api/firebase-config
// CommonJS format for compatibility when no package.json "type": "module" is present.
// Returns ONLY public Firebase Web App configuration from Vercel Environment Variables.
// NEVER put Firebase Admin SDK private keys, passwords, or service-role secrets here.

module.exports = function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const config = {
    apiKey: (process.env.FIREBASE_API_KEY || '').trim(),
    authDomain: (process.env.FIREBASE_AUTH_DOMAIN || '').trim(),
    projectId: (process.env.FIREBASE_PROJECT_ID || '').trim(),
    storageBucket: (process.env.FIREBASE_STORAGE_BUCKET || '').trim(),
    messagingSenderId: (process.env.FIREBASE_MESSAGING_SENDER_ID || '').trim(),
    appId: (process.env.FIREBASE_APP_ID || '').trim()
  };

  const missingKeys = [];
  if (!config.apiKey || config.apiKey === 'YOUR_API_KEY') missingKeys.push('FIREBASE_API_KEY');
  if (!config.authDomain || config.authDomain.includes('YOUR_PROJECT_ID')) missingKeys.push('FIREBASE_AUTH_DOMAIN');
  if (!config.projectId || config.projectId === 'YOUR_PROJECT_ID') missingKeys.push('FIREBASE_PROJECT_ID');
  if (!config.appId || config.appId === 'YOUR_APP_ID') missingKeys.push('FIREBASE_APP_ID');

  const configured = missingKeys.length === 0;

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json(
    configured
      ? { configured: true, config }
      : { configured: false, reason: 'missing_env_vars', missingKeys }
  );
};
