import React, { createContext, useContext, useReducer } from "react";
const StudyContext = createContext(null);
function reducer(state, action) {
  if (action.type === "complete") return { ...state, completed: state.completed + 1 };
  if (action.type === "reset") return { ...state, completed: 0 };
  throw new Error(`Unknown action: ${action.type}`);
}
function Summary() {
  const study = useContext(StudyContext);
  if (!study) throw new Error("Study provider required");
  return <button onClick={() => study.dispatch({ type: "complete" })}>{study.state.completed} completed</button>;
}
export default function App() {
  const [state, dispatch] = useReducer(reducer, { completed: 0 });
  return <StudyContext.Provider value={{ state, dispatch }}><Summary /></StudyContext.Provider>;
}
