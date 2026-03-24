// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDXMQxQFJjN_vKTBU-GXaKWFJDHXV06oZo",
  authDomain: "cloud-computing-34127.firebaseapp.com",
  projectId: "cloud-computing-34127",
  storageBucket: "cloud-computing-34127.firebasestorage.app",
  messagingSenderId: "3307774718",
  appId: "1:3307774718:web:e54f219f6d9decb2883baf",
  measurementId: "G-MQ7D3W7Y7T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with cache settings for offline persistence
const fireDB = initializeFirestore(app, {
  cache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

const auth = getAuth(app);

export { fireDB, auth }
