import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

/**
 * Firebase Configuration
 * 
 * ⚠️ IMPORTANT: Replace these values with your actual Firebase credentials
 * 
 * To get your credentials:
 * 1. Go to https://firebase.google.com
 * 2. Click "Get Started"
 * 3. Create a new project (name it: "qa-playground")
 * 4. Choose free plan
 * 5. Go to Project Settings (gear icon)
 * 6. Copy your web app credentials
 * 7. Replace the values below
 * 
 * Or create a .env file with:
 * VITE_FIREBASE_API_KEY=YOUR_API_KEY
 * VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
 * VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
 * VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
 * VITE_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
 * VITE_FIREBASE_APP_ID=YOUR_APP_ID
 */

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "YOUR_API_KEY_HERE",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "YOUR_PROJECT.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID_HERE",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "YOUR_PROJECT.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID_HERE",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "YOUR_APP_ID_HERE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
