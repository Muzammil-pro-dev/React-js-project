import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD6KTFrpnYW20thoxzMQ0B52nKAw0XCwj8",
    authDomain: "hackathon2-989d7.firebaseapp.com",
    projectId: "hackathon2-989d7",
    storageBucket: "hackathon2-989d7.firebasestorage.app",
    messagingSenderId: "628642412512",
    appId: "1:628642412512:web:b3c1db3ed7d5533c0b9d85"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);