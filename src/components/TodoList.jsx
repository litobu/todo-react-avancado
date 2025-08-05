import { useTodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";
import { useMemo } from "react";

const TodoList = () => {
  const { filteredTodos } = useTodoContext();

  const todoList = useMemo(() => {
    return filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />);
  }, [filteredTodos]);

  return <ul>{todoList}</ul>;
};

export default TodoList;