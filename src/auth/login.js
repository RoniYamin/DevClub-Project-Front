
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase.jsx";

export const login = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
};
