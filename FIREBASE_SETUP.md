# Khushi Mehndi Studio — Firebase Auth, Email Verification & Admin Setup Guide

This website uses **Firebase Authentication** (Email/Password + Email Verification), **Cloud Firestore**, and **server-enforced Firestore Security Rules** (`firestore.rules`). It is designed for **Vercel** deployment via the CommonJS serverless endpoint `/api/firebase-config` (`api/firebase-config.js`).

> **Security Rules:**
> - Never store passwords in `localStorage` or Firestore.
> - Never hardcode admin passwords in HTML/JS files or commit them to GitHub.
> - Never commit `serviceAccountKey.json`, `.env`, or `.env.local` (all are protected by `.gitignore`).
> - Admin access requires **BOTH** `email_verified == true` **AND** the Firebase Auth custom claim `{ admin: true }` assigned via a trusted Admin SDK script.

---

## Step 1: Create a Firebase Project & Web App
1. Go to https://console.firebase.google.com/ and create/open your project.
2. Under **Project Settings → Your apps**, click **Web (`</>`)**, register the app, and copy the `firebaseConfig` values:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

## Step 2: Enable Authentication & Authorized Domains
1. Go to **Build → Authentication → Get started**.
2. Open **Sign-in method → Email/Password → Enable → Save**.
3. Open **Settings → Authorized domains** and add:
   - Your Vercel domain (e.g., `your-project.vercel.app`)
   - Your custom domain (if any)
   - `localhost` (enabled by default)
4. *(Optional)* Customize the **Email verification** template under **Authentication → Templates → Email address verification**.

## Step 3: Create Cloud Firestore & Publish `firestore.rules`
1. Go to **Build → Firestore Database → Create database** (recommended region: `asia-south1 (Mumbai)`).
2. Start in **Production mode**.
3. Go to **Firestore → Rules**, paste the entire contents of **`firestore.rules`** from this repo, and click **Publish**.

## Step 4: Connect Firebase Config (Resolves "Firebase Setup Required")

### Option A — Recommended for Vercel Deployment
1. Vercel Dashboard → Project → **Settings → Environment Variables**.
2. Add the 6 variables from `.env.example`:
   - `FIREBASE_API_KEY`
   - `FIREBASE_AUTH_DOMAIN`
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_STORAGE_BUCKET`
   - `FIREBASE_MESSAGING_SENDER_ID`
   - `FIREBASE_APP_ID`
3. Trigger a **Redeploy** on Vercel. `api/firebase-config.js` (now CommonJS) will automatically serve those public web identifiers to `js/firebase-db.js`.

### Option B — Local Testing Only
Paste the 6 public Web App config fields into **both** `firebase-db.js` and `js/firebase-db.js` (`inlineFirebaseConfig`). Keep both files identical.

## Step 5: Set Up the Authorized Admin Account (`kiaradave666@gmail.com`)
1. In **Firebase Console → Authentication → Users → Add user**:
   - Email: `kiaradave666@gmail.com`
   - Password: enter your private admin password directly in Firebase Console (never in code).
2. Download a private service account key from **Project Settings → Service Accounts → Generate new private key** and save it locally as:
   `scripts/serviceAccountKey.json` *(gitignored automatically!)*.
3. Run locally:
   ```bash
   npm install firebase-admin
   node scripts/set-admin-claim.js khushimehndistudio@gmail.com
   ```
4. Delete `scripts/serviceAccountKey.json` after confirming if you no longer need it locally.
5. Open **`/admin-login.html`**, enter the admin email and password:
   - Because email verification is pending, Firebase sends a verification email to `kiaradave666@gmail.com`.
   - Click the verification link inside that email.
   - Return to `/admin-login.html` and click **"I've Verified — Check Status & Continue"** (or log in again).
   - Once both `email_verified === true` and `{ admin: true }` claim are verified, **`/admin.html`** opens!

## Step 6: Verify Everything Works
- **Guest**: Open `/login.html` → click **Continue as Guest (Skip Login)** → browse & order on WhatsApp without login.
- **Customer**: Register → receive verification email → log in → view/edit profile & only own orders in `/account.html`.
- **Admin**: Log in at `/admin-login.html` → verify email → open `/admin.html` → refresh stays logged in → view **Products**, **Orders** (all users), **Registered Users**, **Blog Posts**, and **Website Info**.
- **Security**: Normal customer accounts visiting `/admin.html` see **Admin Authorization Required** and are blocked server-side by `firestore.rules`.

## Firestore Collections
- `users/{uid}`: `{ uid, fullName, email, phone, createdAt, updatedAt }`
- `orders/{orderId}`: `{ id, userId, userEmail, customer, items, subtotal, shipping, total, paymentMethod, status, createdAt, serverTimestamp }`
- `settings/website`: `{ studioName, tagline, phone, whatsapp, email, address, hours, instagram, announcement, updatedAt, updatedBy }`
- `inquiries/{docId}`: `{ name, phone, email, subject, message, userId, createdAt, serverTimestamp, status }`
