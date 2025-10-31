import { initializeApp } from "firebase/app";
import {
  getAuth,
  browserLocalPersistence,
  browserSessionPersistence,
  GoogleAuthProvider,
  OAuthProvider,
} from "firebase/auth";
import { getDatabase } from "firebase/database";

// const firebaseConfig = {
//   apiKey: "AIzaSyA4ER2y3_El9WDp32okQNPmREFiwH1s8-w",
//   authDomain: "major-project-2026.firebaseapp.com",
//   projectId: "major-project-2026",
//   storageBucket: "major-project-2026.firebasestorage.app",
//   messagingSenderId: "372529551484",
//   appId: "1:372529551484:web:00b96ecfe560b07cb211f9",
//   measurementId: "G-X5RX75Y5WK",
// };


const firebaseConfig = {
  apiKey: "AIzaSyCEADSlFszmZx-dS_5oWQpEOJ5FwXpYuCI",
  authDomain: "child-behaviour.firebaseapp.com",
  databaseURL: "https://child-behaviour-default-rtdb.firebaseio.com",
  projectId: "child-behaviour",
  storageBucket: "child-behaviour.firebasestorage.app",
  messagingSenderId: "423279395716",
  appId: "1:423279395716:web:0c3592777033115aa7d3d1"
};




const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const appleProvider = new OAuthProvider("apple.com");
export const persistence = {
  browserLocalPersistence,
  browserSessionPersistence,
};
export const db = getDatabase(app);