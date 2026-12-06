// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0NEYXqQgcuRWntmXQ0YRg7ePYABXefUo",
  authDomain: "cemdoe-f8d56.firebaseapp.com",
  projectId: "cemdoe-f8d56",
  storageBucket: "cemdoe-f8d56.firebasestorage.app",
  messagingSenderId: "697818343929",
  appId: "1:697818343929:web:9c97e0a6eed627dc8b7528",
  measurementId: "G-6W56FL98M1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);