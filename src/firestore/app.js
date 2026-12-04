import { getApp, getApps, initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyB0j1hTLQAevjVQ-fXOu3E9IToNRyOIsXM",
  authDomain: "mi-ecommerce-react-diego.firebaseapp.com",
  projectId: "mi-ecommerce-react-diego",
  storageBucket: "mi-ecommerce-react-diego.firebasestorage.app",
  messagingSenderId: "524971569529",
  appId: "1:524971569529:web:6d4b8094725fe5efbb3fa8",
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
