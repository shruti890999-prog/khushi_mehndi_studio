/**
 * Trusted Local Admin Script — Assign Firebase Custom Claim { admin: true }
 *
 * SECURITY:
 * - Run this ONLY on your trusted local computer or secure backend.
 * - NEVER commit serviceAccountKey.json to GitHub (already ignored in .gitignore).
 * - NEVER put Admin SDK credentials or passwords in frontend HTML/JS files.
 *
 * SETUP:
 * 1. Firebase Console > Project Settings > Service Accounts > Generate new private key
 * 2. Save the downloaded JSON as: scripts/serviceAccountKey.json (or set GOOGLE_APPLICATION_CREDENTIALS)
 * 3. Create the admin account first in Firebase Console > Authentication > Users
 *    (or register once in the app using the admin email).
 * 4. Run:
 *      npm install firebase-admin
 *      node scripts/set-admin-claim.js kiaradave666@gmail.com
 */

const fs = require('fs');
const path = require('path');

async function main() {
  const email = (process.argv[2] || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (!email) {
    console.error('Usage: node scripts/set-admin-claim.js <admin-email>');
    process.exit(1);
  }

  let admin;
  try {
    admin = require('firebase-admin');
  } catch (err) {
    console.error('Missing dependency. Run: npm install firebase-admin');
    process.exit(1);
  }

  const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS
    || path.join(__dirname, 'serviceAccountKey.json');

  if (!fs.existsSync(keyPath)) {
    console.error(`Service account key not found at: ${keyPath}`);
    console.error('Download it from Firebase Console > Project Settings > Service Accounts.');
    process.exit(1);
  }

  const serviceAccount = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });

  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, { admin: true });
  console.log(`SUCCESS: Granted { admin: true } custom claim to ${user.email} (UID: ${user.uid}).`);
  console.log('Next step: Verify the email link sent to that inbox, then log out and log back in on admin-login.html.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Error setting admin claim:', err.message);
  process.exit(1);
});
