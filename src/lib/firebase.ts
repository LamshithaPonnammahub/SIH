
// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "studio-5665864399-4fe49",
  appId: "1:1042967351932:web:b3729603359412b0de6ff9",
  apiKey: "AIzaSyDCqWfbBeEFBZNVUlrsWXQfgQBBjUAcVYM",
  authDomain: "studio-5665864399-4fe49.firebaseapp.com",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
