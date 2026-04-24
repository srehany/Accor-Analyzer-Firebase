// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCa9KC0pElxkjgjTkPFW3I9_gQ4_fks9lc",
  authDomain: "accor-analyzer.firebaseapp.com",
  projectId: "accor-analyzer",
  storageBucket: "accor-analyzer.firebasestorage.app",
  messagingSenderId: "367809903942",
  appId: "1:367809903742:web:f9e35bc33109d6bc16f947",
  measurementId: "G-E2T4RPXLKL"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export const saveToFirebase = async (userId, data) => {
  try {
    await setDoc(doc(db, 'userConfigurations', userId), {
      ...data,
      lastUpdated: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Firebase save error:', error);
    return { success: false, error: error.message };
  }
};

export const loadFromFirebase = async (userId) => {
  try {
    const docSnap = await getDoc(doc(db, 'userConfigurations', userId));
    if (docSnap.exists()) {
      return { success: true, data: docSnap.data() };
    } else {
      return { success: false, error: 'No configuration found' };
    }
  } catch (error) {
    console.error('Firebase load error:', error);
    return { success: false, error: error.message };
  }
};

export { app, analytics, db };