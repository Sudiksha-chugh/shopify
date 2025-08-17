import { createContext, useReducer, useContext, useEffect } from "react";
import { appwrite } from "../services/appwrite";

const AuthContext = createContext(null);

const initial = { user: null, status: "idle", error: null };

function reducer(state, action){
  switch(action.type){
    case "INIT": return { ...state, status: "loading" };
    case "SET_USER": return { user: action.payload, status: action.payload ? "authenticated" : "idle", error: null };
    case "ERROR": return { ...state, status: "error", error: action.payload };
    case "LOGOUT": return { user: null, status: "idle", error: null };
    default: return state;
  }
}

export function AuthProvider({ children }){
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    (async () => {
      dispatch({ type: "INIT" });
      try {
        const u = await appwrite.getCurrentUser();
        dispatch({ type: "SET_USER", payload: u });
      } catch (e) {
        dispatch({ type: "ERROR", payload: e.message });
      }
    })();
  }, []);

  const login = async (email, password) => {
    dispatch({ type: "INIT" });
    try {
      const u = await appwrite.login(email, password);
      dispatch({ type: "SET_USER", payload: u });
    } catch (e) { dispatch({ type: "ERROR", payload: e.message }); }
  };

  const signup = async (email, password) => {
    dispatch({ type: "INIT" });
    try {
      const u = await appwrite.signup(email, password);
      dispatch({ type: "SET_USER", payload: u });
    } catch (e) { dispatch({ type: "ERROR", payload: e.message }); }
  };

  const logout = async () => {
    await appwrite.logout();
    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);