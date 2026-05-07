// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCBbljBGGIsHbFJRfL1P5Lw2TqbufHcLU0",
  authDomain: "halo-b6ffe.firebaseapp.com",
  projectId: "halo-b6ffe",
  storageBucket: "halo-b6ffe.firebasestorage.app",
  messagingSenderId: "626570599419",
  appId: "1:626570599419:web:3f3809f269a5f2d414895e",
  measurementId: "G-H90ELMVKQ6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);