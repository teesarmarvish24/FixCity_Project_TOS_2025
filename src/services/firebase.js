import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ⚠️ PASTE YOUR REAL KEYS HERE
const firebaseConfig = {
  apiKey: "AIzaSyAMk3n0HHQVnxsjGZscqsPwZqxqUnD9p5M",
  authDomain: "fixicity-hackathon.firebaseapp.com",
  projectId: "fixicity-hackathon",
  storageBucket: "fixicity-hackathon.firebasestorage.app",
  messagingSenderId: "648851771664",
  appId: "1:648851771664:web:db21c83791192e76695595",
  measurementId: "G-6XHZ8BTH0Z"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);