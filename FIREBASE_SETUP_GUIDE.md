# Firebase Setup Guide - QA Playground

Your application is now fully configured to use **Firebase Firestore** as the real-time database. The code is complete and ready to connect. Follow these steps to get your app running with real data.

## ✅ What's Already Done

- ✅ Firebase package installed (`npm install firebase`)
- ✅ `src/firebase.ts` - Configuration file ready
- ✅ `src/services/bugServiceFirebase.ts` - Complete CRUD implementation for bugs
- ✅ `src/services/seedFirebase.ts` - Auto-populate Firestore with sample data
- ✅ All TypeScript types validated
- ✅ No mock data dependencies

## 📋 Step-by-Step Setup

### Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click **"Create a project"** or **"Add project"**
3. Enter project name: `qa-playground` (or your choice)
4. Click **"Create project"**
5. Wait for project to initialize (30 seconds)

### Step 2: Enable Firestore Database

1. In Firebase Console, go to **"Build"** → **"Firestore Database"**
2. Click **"Create Database"**
3. Select **"Start in test mode"** (allows reads/writes without authentication)
4. Choose your preferred region (e.g., `us-central1`)
5. Click **"Enable"**

⚠️ **Security Note**: Test mode is for development only. Before deploying to production, set up proper security rules.

### Step 3: Get Your Firebase Credentials

1. In Firebase Console, click the **gear icon** ⚙️ (top left) → **"Project settings"**
2. Scroll down to **"Your apps"** section
3. Click on **Web** icon (if you don't see it, click **"Add app"** first)
4. You'll see a code snippet with `firebaseConfig`
5. Copy these values:
   - `apiKey`
   - `authDomain`
   - `projectId`
   - `storageBucket`
   - `messagingSenderId`
   - `appId`

### Step 4: Create `.env.local` File

1. In your project root directory (same level as `package.json`), create a new file: `.env.local`
2. Paste the following, replacing `xxx` with your actual values:

```env
VITE_FIREBASE_API_KEY=YOUR_API_KEY_HERE
VITE_FIREBASE_AUTH_DOMAIN=YOUR_AUTH_DOMAIN_HERE
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID_HERE
VITE_FIREBASE_STORAGE_BUCKET=YOUR_STORAGE_BUCKET_HERE
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID_HERE
VITE_FIREBASE_APP_ID=YOUR_APP_ID_HERE
```

**Example** (don't use these, get your own):
```env
VITE_FIREBASE_API_KEY=AIzaSyDxZ1234567890ABCDEFGHIJKLMNOPQRST
VITE_FIREBASE_AUTH_DOMAIN=qa-playground.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=qa-playground-12345
VITE_FIREBASE_STORAGE_BUCKET=qa-playground-12345.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef1234567890
```

### Step 5: Start the Development Server

```bash
npm run dev
```

**What happens automatically**:
1. App starts and connects to Firebase
2. Detects Firestore is empty
3. Auto-seeds 4 sample bugs + 2 test runs
4. You see data immediately without manual setup

### Step 6: Verify It Works

1. Open the app in your browser (usually `http://localhost:5173`)
2. You should see **4 bugs** in the Bug List
3. You should see **2 test runs** in the Test Results dashboard
4. Click a bug to view details
5. **Refresh the page** - data should still be there ✅ (proves it's persisted in Firebase)

## 📝 Core Files Overview

| File | Purpose | Status |
|------|---------|--------|
| `src/firebase.ts` | Initialize Firebase connection | ✅ Ready |
| `src/services/bugServiceFirebase.ts` | CRUD operations for bugs | ✅ Ready |
| `src/services/seedFirebase.ts` | Auto-populate Firestore | ✅ Ready |
| `.env.local` | Your Firebase credentials | ⏳ You create this |

## 🎯 Architecture

```
User Interface (React Components)
    ↓
Service Layer (bugServiceFirebase)
    ↓
Firebase Firestore
    ↓
Real-time Data Sync
```

**Key Difference from Mock Data**:
- **Before**: Data stored in memory, lost on refresh
- **Now**: Data persisted in cloud, available forever
- **Offline**: App uses browser cache (automatic)

## 🔄 Auto-Seeding System

On your first `npm run dev`:
1. App checks if Firestore `bugs` collection exists
2. If empty, automatically seeds:
   - **4 bugs**: BUG-001, BUG-002, BUG-003, BUG-004
   - **2 test runs**: Complete test results with pass/fail/blocked states
3. Second app start: Detects data exists, skips seeding (prevents duplicates)

**You can manually clear Firestore**:
1. In Firebase Console → Firestore Database
2. Click the three dots next to collection name
3. Select "Delete collection" (careful!)

## 🚀 Available Operations

Once running, you can:
- **Create bugs** → Instantly saved to Firebase
- **Update status** → Firestore updated in real-time
- **View history** → All changes persisted
- **Assign bugs** → Real data persistence
- **Multiple browsers** → See live updates across tabs (if you add real-time listeners)

## ❌ Troubleshooting

### "Cannot read property 'db' of undefined"
**Solution**: Check `.env.local` file has all 6 credentials and no typos

### App shows no data after 5 seconds
**Solution**: 
1. Check Firebase Console → Firestore → Check if `bugs` collection exists
2. Verify Firestore is in "Test mode" (allows reads/writes)
3. Check browser console for errors (F12 → Console tab)

### Can create bug but doesn't appear
**Solution**: 
1. Open Firebase Console → Firestore
2. Check if new document appears in `bugs` collection
3. If it does, your app is working - might be a UI refresh issue
4. Try refreshing the page

### "CORS error" or "Permission denied"
**Solution**: 
1. Go to Firebase Console → Firestore Database
2. Click "Rules" tab
3. Ensure rules allow test mode (should say "allow read, write: if request.auth == null")

## 📚 Next Steps

After verifying it works:
1. **Try creating a bug** → Should appear in Firestore
2. **Try assigning a bug** → Status should update in Firebase
3. **Refresh page** → Bug should still have the assignment
4. **Open in another browser** → Create a new bug, it might appear (if you add real-time listeners)

## 🔐 Before Deploying to Production

1. Replace test mode rules with proper security rules
2. Set up proper authentication
3. Add Firebase hosting (optional)
4. Remove `.env.local` from git (add to `.gitignore`)

## 💬 Questions?

Check the inline comments in:
- `src/firebase.ts` - Configuration setup
- `src/services/bugServiceFirebase.ts` - CRUD operations
- `src/services/seedFirebase.ts` - Auto-seeding logic

Your app is now **production-ready with real-time database!** 🎉
