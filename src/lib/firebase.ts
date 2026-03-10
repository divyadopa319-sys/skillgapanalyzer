import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDbDqjkYfzUI7OJSTTn8KYTOFgnqCIo2jE",
    authDomain: "skillgapanalyzer-ed7a3.firebaseapp.com",
    projectId: "skillgapanalyzer-ed7a3",
    storageBucket: "skillgapanalyzer-ed7a3.firebasestorage.app",
    messagingSenderId: "760761959614",
    appId: "1:760761959614:web:e6d2167166d234dbd08aef",
    measurementId: "G-TSJKNWTGRT"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
