/**
 * Trusted Local Admin Script — Securely Delete a Customer Account
 *
 * SECURITY:
 * - Only a trusted backend / local environment with Firebase Admin SDK may delete accounts.
 * - NEVER expose serviceAccountKey.json or Admin SDK credentials in frontend code.
 * - Refuses to delete an account with { admin: true } unless --allow-admin is passed explicitly.
 *
 * USAGE:
 *   node scripts/delete-user.js <user-email-or-uid> [--delete-profile] [--allow-admin]
 */

const fs = require('fs');
const path = require('path');

async function main() {
  const args = process.argv.slice(2);
  const target = (args.find(a => !a.startsWith('--')) || '').trim();
  const deleteProfile = args.includes('--delete-profile');
  const allowAdmin = args.includes('--allow-admin');

  if (!target) {
    console.error('Usage: node scripts/delete-user.js <user-email-or-uid> [--delete-profile] [--allow-admin]');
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

  const user = target.includes('@')
    ? await admin.auth().getUserByEmail(target.toLowerCase())
    : await admin.auth().getUser(target);

  if (user.customClaims && user.customClaims.admin === true && !allowAdmin) {
    console.error(`REFUSED: ${user.email} (UID: ${user.uid}) is an authorized admin. Pass --allow-admin if intentional.`);
    process.exit(1);
  }

  await admin.auth().deleteUser(user.uid);
  console.log(`SUCCESS: Deleted Auth user ${user.email} (UID: ${user.uid}).`);

  if (deleteProfile) {
    await admin.firestore().collection('users').doc(user.uid).delete();
    console.log(`SUCCESS: Deleted Firestore profile users/${user.uid}.`);
  }

  process.exit(0);
}

main().catch((err) => {
  console.error('Error deleting user:', err.message);
  process.exit(1);
});
