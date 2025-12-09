
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
export const firebaseConfig = {
  apiKey: "AIzaSyA7dZJiWCfZeCKY0xd24xDr-7dyONVzbGc",
  authDomain: "clinic-management-system-fb96c.firebaseapp.com",
  projectId: "clinic-management-system-fb96c",
  storageBucket: "clinic-management-system-fb96c.appspot.com",
  messagingSenderId: "415325289117",
  appId: "1:415325289117:web:7d36d925e8c141a0163274",
  
};  
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
