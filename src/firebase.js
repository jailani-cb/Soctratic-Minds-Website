// Firebase v9 modular SDK
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC-2HqUbUir4yNFhPMD_iVQas5oqjsoFuw",
  authDomain: "lovable-form.firebaseapp.com",
  projectId: "lovable-form",
  storageBucket: "lovable-form.firebasestorage.app",
  messagingSenderId: "1083828048334",
  appId: "1:1083828048334:web:c4f250765f30f9a7cd1b9f",
  measurementId: "G-L9MBLZMFQ6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth providers
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
