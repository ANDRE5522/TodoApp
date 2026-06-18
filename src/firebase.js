import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA2gWeRrE-_eAN-VHdr1XsizJQ820QLqmY",
  authDomain: "labfirever.firebaseapp.com",
  projectId: "labfirever",
  storageBucket: "labfirever.firebasestorage.app",
  messagingSenderId: "378962064243",
  appId: "1:378962064243:web:c6650225e88ee30d4ecb06"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);