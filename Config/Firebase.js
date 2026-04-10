// Config/Firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBe29blVAFs6hwBEJuuCIzXFYcFX4bDZ7U",
  authDomain: "plant-disease-8116e.firebaseapp.com",
  projectId: "plant-disease-8116e",
  storageBucket: "plant-disease-8116e.firebasestorage.app",
  messagingSenderId: "319293681059",
  appId: "1:319293681059:web:918ff6d775e6fd06abbe16",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
