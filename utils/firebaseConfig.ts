// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { collection, getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA4cvNFJ76Du5dAeMIdT3R2v35E6-jMIVo",
  authDomain: "ainextstar-14efe.firebaseapp.com",
  projectId: "ainextstar-14efe",
  storageBucket: "ainextstar-14efe.firebasestorage.app",
  messagingSenderId: "763386436320",
  appId: "1:763386436320:web:75ca146b2785a4ed5bce85",
  measurementId: "G-DDKSK626FK",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Reference to collections
export const demoCollection = collection(db, "demo");
export const contactCollection = collection(db, "contact");
