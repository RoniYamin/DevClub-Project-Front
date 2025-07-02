import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase.jsx";

export const register = async (email, password) => {
  return await createUserWithEmailAndPassword(auth, email, password);
};
