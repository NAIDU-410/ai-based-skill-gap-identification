// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDOzIqu2DOWNeI9_Hsk5tzYPIvTAGkfSAc",
    authDomain: "ai-based-skill-gap.firebaseapp.com",
    projectId: "ai-based-skill-gap",
    storageBucket: "ai-based-skill-gap.firebasestorage.app",
    messagingSenderId: "85041043405",
    appId: "1:85041043405:web:1adefaa26bff20d5cc5684",
    measurementId: "G-DL6ZH3E01G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app); // Initialize Firestore Database

export { app, analytics, db };
