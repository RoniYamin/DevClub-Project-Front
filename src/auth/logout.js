import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase.jsx";

export const logout = async () => {
  return await signOut(auth);
};
