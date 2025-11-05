// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDy4F9TVBDTvw3OWleccrFwARtFgXyO2Mo",
  authDomain: "smart-deals-bc978.firebaseapp.com",
  projectId: "smart-deals-bc978",
  storageBucket: "smart-deals-bc978.firebasestorage.app",
  messagingSenderId: "269009663671",
  appId: "1:269009663671:web:c5dbb0a2c4389aaeaeff32",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
export default auth;
