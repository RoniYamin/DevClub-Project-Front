import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase.jsx";

export async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const token = await userCredential.user.getIdToken();
    console.log("ID Token:", token);
  
    return token;
  } catch (error) {
    console.error("Login error:", error.message);
    throw error;
  }
}