import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAgsPzWE9_x66G9XvqjFYveUKTjN-TXCmU",
  authDomain: "askids-14002.firebaseapp.com",
  projectId: "askids-14002",
  storageBucket: "askids-14002.firebasestorage.app",
  messagingSenderId: "584417098626",
  appId: "1:584417098626:web:5f6bdacca0a0f0eaf66d9b",
  measurementId: "G-SWJ9F71PZR"
};

// Initialize Firebase
// Use existing app if already initialized (singleton pattern for hot reloading)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
