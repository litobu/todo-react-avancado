import { useEffect, useState } from "react";
import useLocalStorage from "./useLocalStorage";

const useTodos = () => {
  const [storedTodos, setStoredTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("all");

  const addTodo = (text) => {
    const newTodo = { id: crypto.randomUUID(), text, completed: false };
    setStoredTodos([...storedTodos, newTodo]);
  };

  const toggleTodo = (id) => {
    setStoredTodos(
      storedTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const removeTodo = (id) => {
    setStoredTodos(storedTodos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = storedTodos.filter((todo) => {
    if (filter === "all") return true;
    if (filter === "completed") return todo.completed;
    return !todo.completed;
  });

  return {
    todos: storedTodos,
    filteredTodos,
    addTodo,
    toggleTodo,
    removeTodo,
    filter,
    setFilter,
  };
};

export default useTodos;