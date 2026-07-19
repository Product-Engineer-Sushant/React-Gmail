// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from 'firebase/auth'
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBmTk769Zk7XvVlYyWQti4T8hOKIJNOG4s",
  authDomain: "clone-6d760.firebaseapp.com",
  projectId: "clone-6d760",
  storageBucket: "clone-6d760.firebasestorage.app",
  messagingSenderId: "197538267062",
  appId: "1:197538267062:web:6f39d14cbc37ffa7754b17",
  measurementId: "G-92M4BG31XY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth()
export const db = getFirestore(app)
export const provider = new GoogleAuthProvider()