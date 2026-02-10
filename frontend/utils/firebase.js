// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import {getAuth , GoogleAuthProvider} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "playtubelogin-5aa3d.firebaseapp.com",
  projectId: "playtubelogin-5aa3d",
  storageBucket: "playtubelogin-5aa3d.firebasestorage.app",
  messagingSenderId: "836591205673",
  appId: "1:836591205673:web:e6a630421378cfd0c10b38",
  measurementId: "G-191B29P8XW"
};
console.log(import.meta.env.VITE_FIREBASE_API_KEY);


// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth,provider}