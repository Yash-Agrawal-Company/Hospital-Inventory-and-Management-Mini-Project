import {
  doc, setDoc, getDoc, addDoc, collection,
  serverTimestamp, getDocs, updateDoc, query, orderBy
} from "firebase/firestore";

import { db } from "../firebase-config";

export async function getAllPatients(){
  const q = query(collection(db,'patients'), orderBy('createdAt','desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({id:d.id, ...d.data()}));
}
