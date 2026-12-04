import { getFirestore } from "firebase/firestore/lite";
import { app } from "./app.js";

export const db = getFirestore(app);
