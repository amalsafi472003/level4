// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAdoi9rScYbk1_zYXWsRbYne2JA7PdVKIw",
  authDomain: "thireapp.firebaseapp.com",
  projectId: "thireapp",
  storageBucket: "thireapp.firebasestorage.app",
  messagingSenderId: "747586978744",
  appId: "1:747586978744:web:6462c3b6f6b18a1168c54d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);