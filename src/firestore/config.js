// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB0j1hTLQAevjVQ-fXOu3E9IToNRyOIsXM",
  authDomain: "mi-ecommerce-react-diego.firebaseapp.com",
  projectId: "mi-ecommerce-react-diego",
  storageBucket: "mi-ecommerce-react-diego.firebasestorage.app",
  messagingSenderId: "524971569529",
  appId: "1:524971569529:web:6d4b8094725fe5efbb3fa8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);