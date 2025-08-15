// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Remove analytics for now as we don't need it for authentication

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDLQEZk2-KNFUIbdDNRWAE5M0BaogrtqA",
  authDomain: "soundxpand2.firebaseapp.com",
  projectId: "soundxpand2",
  storageBucket: "soundxpand2.firebasestorage.app",
  messagingSenderId: "948975389835",
  appId: "1:948975389835:web:841951b79ed05efbbb188e",
  measurementId: "G-8KSK4R4J7R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Export auth and db so other files can use them
export { auth, db };
export default app;
