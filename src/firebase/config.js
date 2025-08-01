// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore/lite";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyBFaC29wjJhFGznOOchEE5VPtLM2Fi4ptM",

  authDomain: "cobranza-82e94.firebaseapp.com",

  projectId: "cobranza-82e94",

  storageBucket: "cobranza-82e94.firebasestorage.app",

  messagingSenderId: "119241342965",

  appId: "1:119241342965:web:c20e107f0aa083a147aabc",

  measurementId: "G-Z0KB1JKQ6Y",
};

// Initialize Firebase
export const FirebaseApp = initializeApp(firebaseConfig);
export const FirebaseAuth = getAuth(FirebaseApp);
export const FirebaseDB = getFirestore(FirebaseApp);
