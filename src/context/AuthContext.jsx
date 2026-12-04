/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

//contexto
export const AuthContext = createContext();

//consumer
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }

  return context;
};

//provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const login = async (email, password) => {
    const [{ signInWithEmailAndPassword }, { auth }] = await Promise.all([
      import("firebase/auth"),
      import("../firestore/auth.js"),
    ]);
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (email, password) => {
    const [{ createUserWithEmailAndPassword }, { auth }] = await Promise.all([
      import("firebase/auth"),
      import("../firestore/auth.js"),
    ]);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    const [{ signOut }, { auth }] = await Promise.all([
      import("firebase/auth"),
      import("../firestore/auth.js"),
    ]);
    await signOut(auth);
    navigate("/");
  };

  useEffect(() => {
    let active = true;
    let unsubscribe;

    const listenForSession = async () => {
      try {
        const [{ onAuthStateChanged }, { auth }] = await Promise.all([
          import("firebase/auth"),
          import("../firestore/auth.js"),
        ]);
        if (!active) {
          return;
        }

        unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
          if (!active) {
            return;
          }
          if (!currentUser) {
            setUser(null);
            setLoading(false);
            return;
          }

          try {
            const [{ doc, getDoc }, { db }] = await Promise.all([
              import("firebase/firestore/lite"),
              import("../firestore/config.js"),
            ]);
            const userRef = doc(db, "usuarios", currentUser.uid);
            const userSnapshot = await getDoc(userRef);
            const rol = userSnapshot.exists()
              ? userSnapshot.data().rol
              : "user";

            if (active) {
              setUser({ ...currentUser, rol });
            }
          } catch (error) {
            console.error("Error al obtener el usuario:", error);
            if (active) {
              setUser(null);
            }
          } finally {
            if (active) {
              setLoading(false);
            }
          }
        });
      } catch (error) {
        console.error("Error al inicializar la autenticación:", error);
        if (active) {
          setUser(null);
          setLoading(false);
        }
      }
    };

    listenForSession();

    return () => {
      active = false;
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
