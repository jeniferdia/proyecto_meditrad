import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8G_ApIhVTiu-nRRJ_rCGJLqTjZ4VO4WU",
  authDomain: "meditrad-603de.firebaseapp.com",
  projectId: "meditrad-603de",
  storageBucket: "meditrad-603de.appspot.com",
  messagingSenderId: "886315931754",
  appId: "1:886315931754:web:c30dd54637217120285213"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);