import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../firebase.js";

// Returns undefined while Firebase checks for a saved session, then the user or null.
export function useUser() {
    const [user, setUser] = useState(undefined);

    useEffect(() => onAuthStateChanged(auth, setUser), []);

    return user;
}
