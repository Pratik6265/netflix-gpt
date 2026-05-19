// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDWj5ePrHu_mZGuy8JB1Ag12atT5gq--p4",
  authDomain: "neflixgpt-86218.firebaseapp.com",
  projectId: "neflixgpt-86218",
  storageBucket: "neflixgpt-86218.firebasestorage.app",
  messagingSenderId: "907214018903",
  appId: "1:907214018903:web:17736fcd527350bec18612",
  measurementId: "G-95JHB9ZNZG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();