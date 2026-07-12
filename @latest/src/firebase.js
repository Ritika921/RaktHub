import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyA2sJldUbAGkqyzaA1506xrGvCkIKRFZ3k",
  authDomain: "rakthub.firebaseapp.com",
  projectId: "rakthub",
  storageBucket: "rakthub.firebasestorage.app",
  messagingSenderId: "454585109202",
  appId: "1:454585109202:web:ddf8451c25c32664483b0b",
  measurementId: "G-KX8HKY5ZVE"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); 