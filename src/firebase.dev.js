// Firebase configuration for development
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBkkFF0XhNZeWuDmOfEhsgdfX1VBG7WTas",
  authDomain: "toytopia-demo.firebaseapp.com",
  projectId: "toytopia-demo",
  storageBucket: "toytopia-demo.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

console.log("Initializing Firebase...");

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

console.log("Firebase initialized");

export { auth };