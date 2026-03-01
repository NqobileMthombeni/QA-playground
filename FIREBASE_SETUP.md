# 🔥 Firebase Setup Guide

## 5-Minute Firebase Setup

Your app is **ready for Firebase**! Here's how to enable it.

---

## Step 1: Create Firebase Project (2 minutes)

### Online
1. Go to **[firebase.google.com](https://firebase.google.com)**
2. Click **"Get Started"** (top right)
3. Click **"Create a project"**
4. Project name: `qa-playground`
5. Click through to finish (accept defaults)

### After Creation
- Click **"Create an app"** → Select **Web** (</> icon)
- App nickname: `qa-playground-web`
- Click **Register app**
- You'll see a code block with your config

---

## Step 2: Copy Your Credentials (1 minute)

Look for this section in your Firebase console:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

**Copy these 6 values** (one at a time or all together)

---

## Step 3: Add to Your Project (2 minutes)

### Option A: Environment File (RECOMMENDED)

Create a file named `.env.local` in your project root:

```bash
# .env.local
VITE_FIREBASE_API_KEY=YOUR_API_KEY_HERE
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID_HERE
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID_HERE
VITE_FIREBASE_APP_ID=YOUR_APP_ID_HERE
```

**Then restart your dev server**:
```bash
npm run dev
```

### Option B: Direct in Code

Edit `src/firebase.ts` and replace the placeholder values directly:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

---

## Step 4: Enable Firestore Database (1 minute)

In Firebase Console:

1. Go to **Build** → **Firestore Database**
2. Click **"Create Database"**
3. Start in **test mode** (for now)
4. Choose location closest to you
5. Click **Enable**

---

## Step 5: Switch to Firebase in Code (30 seconds)

Edit `src/services/bugService.ts`:

**Change this:**
```typescript
export const bugService = {
```

**To this:**
```typescript
export const bugService = bugServiceFirebase;
```

Then import the Firebase service:
```typescript
import { bugServiceFirebase } from './bugServiceFirebase';
```

---

## Step 6: Test It! (1 minute)

```bash
npm run dev
```

Then:
1. Open http://localhost:5175
2. Go to **Bugs** page
3. Create a new bug ✅
4. Refresh the page
5. Your bug should still be there! 🎉

---

## Troubleshooting

### Error: "Cannot read property '_getFirestore'"
→ Check your API key is correct in `.env.local` or `firebase.ts`

### Error: "Permission denied"
→ Make sure Firestore is in **test mode** (see Step 4)

### Data not persisting
→ Check browser console for errors (F12)
→ Make sure Firestore database is created

### Need to reset data?
→ Go to Firebase Console → Firestore → Delete all documents

---

## Understanding the Code

### Two Services

**`bugService.ts`** - Original mock data version
- Data stored in memory
- Lost on page refresh
- Good for testing

**`bugServiceFirebase.ts`** - Firebase real data version
- Data stored in cloud
- Persists forever
- Add this with: `export const bugService = bugServiceFirebase;`

### How It Works

1. **Create bug** → Sent to Firebase → Stored in cloud
2. **Get bugs** → Fetched from Firebase → Displayed in app
3. **Update bug** → Changed in Firebase → Real-time update
4. **Delete bug** → Removed from Firebase → Gone forever

---

## File Locations

```
project2/
├── src/
│   ├── firebase.ts              ← Your Firebase config
│   └── services/
│       ├── bugService.ts        ← Mock data (current)
│       └── bugServiceFirebase.ts ← Firebase version (new)
└── .env.local                   ← Your credentials (create this)
```

---

## Next Steps

### Immediately After Setup ✅
- [ ] Create Firebase project
- [ ] Copy credentials
- [ ] Add to `.env.local` or `firebase.ts`
- [ ] Enable Firestore database
- [ ] Test by creating a bug
- [ ] Refresh page to verify persistence

### Later (Optional)

1. **Add Authentication**
   - Currently: Anyone can create/edit bugs
   - With auth: Only logged-in users can

2. **Set Security Rules**
   - Currently: Test mode = anyone can read/write
   - With rules: Only your data, only you can access

3. **Backup Your Data**
   - Firebase allows exports
   - Perfect for portfolio backup

---

## Common Questions

**Q: Will this work without Firebase?**  
A: Yes! The app has fallback mock data. Firebase is optional.

**Q: Is my API key safe in `.env.local`?**  
A: Yes! `.env.local` is in `.gitignore` and won't be committed.

**Q: Can I see my data in Firebase?**  
A: Yes! Go to Console → Firestore → Click `bugs` collection

**Q: How much does this cost?**  
A: Free! Firebase has a generous free tier. Costs only if you exceed limits (unlikely for a portfolio project).

**Q: Can I use this for interviews?**  
A: Absolutely! Shows you understand Firebase integration.

---

## Interview Talking Points

When you show your app:

> "I built this with mock data initially, then integrated Firebase for persistent storage. The architecture is clean—I have two service implementations. The mock version demonstrates understanding of data structures, and the Firebase version shows cloud integration skills."

---

## Visual Walkthrough

### Before Firebase Setup
```
Your App ←→ Mock Data (Memory)
├─ Create bug
├─ Refresh page
└─ Bug is gone ❌
```

### After Firebase Setup
```
Your App ←→ Firebase ←→ Cloud Storage
├─ Create bug
├─ Refresh page
└─ Bug is still there ✅
```

---

## Support

If something doesn't work:
1. Check console errors (F12)
2. Verify credentials in `.env.local`
3. Confirm Firestore database is created
4. Make sure test mode is enabled
5. Try the mock data version first

---

## You're Ready! 🚀

Once set up:
- ✅ Real persistent data
- ✅ Cloud storage
- ✅ Portfolio-ready
- ✅ Interview-impressive

Questions? Everything should "just work" once credentials are added!

---

**Status**: ✅ Firebase ready to connect  
**Files created**: `src/firebase.ts`, `src/services/bugServiceFirebase.ts`  
**Next action**: Create `.env.local` and add your credentials
