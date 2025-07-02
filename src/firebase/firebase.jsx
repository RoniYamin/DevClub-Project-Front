import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyBPW2G4gVGEF_FXFbwXm-v4wnSvAyFD05w",
  authDomain: "events-management-19d1d.firebaseapp.com",
  projectId: "events-management-19d1d",
  storageBucket: "events-management-19d1d.appspot.com", 
  messagingSenderId: "988929438399",
  appId: "1:988929438399:web:7dac2609a9c58641a7cc0a",
  measurementId: "G-M3QVJ4FGZR"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app); 

export { app, analytics, auth }; 
