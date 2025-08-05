import { createContext, useContext } from "react";
import useTodos from "../hooks/useTodos";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const todo = useTodos();

  return (
    <TodoContext.Provider value={todo}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodoContext = () => useContext(TodoContext);