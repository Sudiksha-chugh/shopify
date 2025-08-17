import { createContext, useReducer, useContext } from "react";

const UIContext = createContext(null);

function uiReducer(state, action){
  switch(action.type){
    case "TOGGLE_DRAWER": return { ...state, drawerOpen: !state.drawerOpen };
    case "SET_DRAWER": return { ...state, drawerOpen: !!action.payload };
    default: return state;
  }
}
export function UIProvider({ children }){
  const [state, dispatch] = useReducer(uiReducer, { drawerOpen: false });
  return <UIContext.Provider value={{ ...state, dispatch }}>{children}</UIContext.Provider>
}
export const useUI = () => useContext(UIContext);
