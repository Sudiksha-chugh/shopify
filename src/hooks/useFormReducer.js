import { useReducer } from "react";

function reducer(state, action){
  switch(action.type){
    case "CHANGE": return { ...state, [action.field]: action.value };
    case "RESET": return action.initial;
    default: return state;
  }
}
export function useFormReducer(initial){
  const [state, dispatch] = useReducer(reducer, initial);
  const onChange = (e) => dispatch({ type: "CHANGE", field: e.target.name, value: e.target.value });
  const reset = () => dispatch({ type: "RESET", initial });
  return [state, onChange, reset];
}
